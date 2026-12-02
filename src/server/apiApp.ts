import express, { Express } from 'express';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { answerAnyQuestion } from '../services/universalKnowledge';

dotenv.config();

const GEMINI_MODEL = 'gemini-4-hydrogen';
const FALLBACK_GEMINI_MODEL = 'gemini-3.1-flash-lite';

const PLACEHOLDER_KEYS = new Set([
  'MY_GEMINI_API_KEY',
  'YOUR_API_KEY',
  'YOUR_GEMINI_API_KEY',
  'GEMINI_API_KEY',
  'REPLACE_ME',
  'null',
  'undefined',
]);

let lastUpstreamKeyError: { code: string; message: string; timestamp: string } | null = null;

function sanitizeKey(raw?: string): string | null {
  if (!raw) return null;
  let cleaned = raw.trim().replace(/^["']|["']$/g, '').trim();
  cleaned = cleaned
    .replace(/^(?:GEMINI_API_KEY|gemini_api|GEMINI_API|API_KEY|GOOGLE_API_KEY)\s*=\s*/i, '')
    .trim()
    .replace(/^["']|["']$/g, '')
    .trim();
  if (!cleaned || PLACEHOLDER_KEYS.has(cleaned) || PLACEHOLDER_KEYS.has(cleaned.toUpperCase())) {
    return null;
  }
  return cleaned;
}

function getRawGeminiApiKey(): string | null {
  const keyNames = [
    'GEMINI_API_KEY',
    'gemini_api',
    'GEMINI_API',
    'gemini_api_key',
    'API_KEY',
    'GOOGLE_API_KEY',
  ];

  for (const name of keyNames) {
    const cleaned = sanitizeKey(process.env[name]);
    if (cleaned) return cleaned;
  }

  // Fallback: read local .env directly in case host pre-populated empty env vars
  try {
    const envPath = path.join(process.cwd(), '.env');
    if (fs.existsSync(envPath)) {
      const parsed = dotenv.parse(fs.readFileSync(envPath, 'utf8'));
      for (const name of keyNames) {
        const cleaned = sanitizeKey(parsed[name]);
        if (cleaned) return cleaned;
      }
    }
  } catch {
    // Ignore .env read errors
  }
  return null;
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = getRawGeminiApiKey();
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

interface ClassifiedGeminiError {
  httpStatus: number;
  errorCode: string;
  message: string;
  keyIssue: boolean;
}

function classifyGeminiError(err: any): ClassifiedGeminiError {
  const status = Number(err?.status || err?.code || 0);
  const rawMsg = typeof err?.message === 'string' ? err.message : String(err || 'Gemini API error');
  let parsedMessage = rawMsg;
  let apiStatus = '';
  let reason = '';

  try {
    const parsed = JSON.parse(rawMsg);
    if (parsed?.error) {
      parsedMessage = parsed.error.message || rawMsg;
      apiStatus = parsed.error.status || '';
      const details = Array.isArray(parsed.error.details) ? parsed.error.details : [];
      const errInfo = details.find((d: any) => d?.reason);
      if (errInfo?.reason) reason = errInfo.reason;
    }
  } catch {
    // rawMsg is plain text
  }

  const combined = `${status} ${apiStatus} ${reason} ${parsedMessage}`.toUpperCase();

  if (
    combined.includes('API_KEY_INVALID') ||
    combined.includes('API KEY NOT VALID') ||
    (combined.includes('INVALID_ARGUMENT') && combined.includes('API KEY'))
  ) {
    return {
      httpStatus: 400,
      errorCode: 'API_KEY_INVALID',
      message: 'Your Gemini API key is invalid. Please check or update GEMINI_API_KEY in Environment Variables / Secrets.',
      keyIssue: true,
    };
  }

  if (status === 403 || combined.includes('PERMISSION_DENIED') || combined.includes('API_KEY_SERVICE_BLOCKED')) {
    return {
      httpStatus: 403,
      errorCode: 'PERMISSION_DENIED',
      message: 'Gemini API permission denied (403). Please verify your GEMINI_API_KEY permissions in Environment Variables / Secrets.',
      keyIssue: true,
    };
  }

  if (status === 401 || combined.includes('UNAUTHENTICATED')) {
    return {
      httpStatus: 401,
      errorCode: 'UNAUTHENTICATED',
      message: 'Gemini API authentication failed (401). Please check GEMINI_API_KEY in Environment Variables / Secrets.',
      keyIssue: true,
    };
  }

  if (status === 429 || combined.includes('RESOURCE_EXHAUSTED') || combined.includes('QUOTA')) {
    return {
      httpStatus: 429,
      errorCode: 'RESOURCE_EXHAUSTED',
      message: 'Gemini API quota exceeded (429). Wait a moment or use a billing-enabled API key in Environment Variables / Secrets.',
      keyIssue: true,
    };
  }

  if (status === 404 || combined.includes('NOT_FOUND')) {
    return {
      httpStatus: 404,
      errorCode: 'NOT_FOUND',
      message: `Requested Gemini model (${GEMINI_MODEL}) was not found or is unsupported for your key.`,
      keyIssue: false,
    };
  }

  return {
    httpStatus: status >= 400 && status < 600 ? status : 502,
    errorCode: 'UPSTREAM_ERROR',
    message: parsedMessage || 'Gemini API request failed.',
    keyIssue: false,
  };
}

async function generateContentWithRetry(
  ai: GoogleGenAI,
  params: Parameters<GoogleGenAI['models']['generateContent']>[0],
  maxRetries = 2
) {
  let lastErr: any;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const response = await ai.models.generateContent(params);
      lastUpstreamKeyError = null;
      return response;
    } catch (err: any) {
      lastErr = err;
      const classified = classifyGeminiError(err);

      // If primary model hits free-tier per-model quota (429) or transient 503 overload, try gemini-3.1-flash-lite
      if ((classified.httpStatus === 429 || (classified.httpStatus === 503 && attempt === maxRetries)) && params.model === GEMINI_MODEL) {
        try {
          const fallbackResponse = await ai.models.generateContent({
            ...params,
            model: FALLBACK_GEMINI_MODEL,
          });
          lastUpstreamKeyError = null;
          return fallbackResponse;
        } catch (fallbackErr: any) {
          lastErr = fallbackErr;
          const fallbackClassified = classifyGeminiError(fallbackErr);
          if (fallbackClassified.keyIssue) {
            lastUpstreamKeyError = {
              code: fallbackClassified.errorCode,
              message: fallbackClassified.message,
              timestamp: new Date().toISOString(),
            };
          }
          throw fallbackErr;
        }
      }

      if (classified.keyIssue) {
        lastUpstreamKeyError = {
          code: classified.errorCode,
          message: classified.message,
          timestamp: new Date().toISOString(),
        };
      }

      if ([400, 401, 403, 404, 429].includes(classified.httpStatus) || attempt === maxRetries) {
        throw err;
      }

      const delayMs = 500 * Math.pow(2, attempt);
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
  throw lastErr;
}

function extractAndParseJSON(text: string | undefined): any {
  if (!text) return null;
  let raw = text.trim();

  if (raw.startsWith('```')) {
    raw = raw.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim();
  }

  try {
    return JSON.parse(raw);
  } catch {
    const firstBrace = raw.indexOf('{');
    const lastBrace = raw.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      const candidate = raw.slice(firstBrace, lastBrace + 1);
      try {
        return JSON.parse(candidate);
      } catch (e2) {
        console.warn('Fallback JSON extraction failed:', e2);
      }
    }
    return null;
  }
}

function generateSmartOfflineMentorResponse(
  message: string,
  projectContext?: any,
  blueprintContext?: any
): { reply: string; suggestedFollowUps: string[] } {
  const lower = message.toLowerCase();
  const title = projectContext?.title || 'Your Capstone Project';

  const isErrorQuery =
    lower.includes('error') ||
    lower.includes('exception') ||
    lower.includes('traceback') ||
    lower.includes('failed') ||
    lower.includes('cannot read propert') ||
    lower.includes('undefined') ||
    lower.includes('null') ||
    lower.includes('typeerror') ||
    lower.includes('referenceerror') ||
    lower.includes('syntaxerror') ||
    lower.includes('modulenotfound') ||
    lower.includes('importerror') ||
    lower.includes('cors') ||
    lower.includes('eaddrinuse') ||
    lower.includes('econnrefused') ||
    lower.includes('out of memory') ||
    lower.includes('bug') ||
    lower.includes('crash') ||
    lower.includes('issue') ||
    lower.includes('fix');

  if (isErrorQuery) {
    if (lower.includes('cannot read propert') || lower.includes('typeerror') || lower.includes('undefined')) {
      return {
        reply: `### 🐛 Debugging Diagnosis: \`TypeError: Cannot read properties of undefined\`
\n**1. Root Cause Analysis**:
This error occurs when your code attempts to access a property or call a method (such as \`.map()\`, \`.length\`, or \`.title\`) on a variable that evaluated to \`undefined\` or \`null\` prior to initialization (very common in asynchronous data fetching, state hooks, or nested API payloads).

**2. Exact Code Fix**:
Use **Optional Chaining (\`?.\`)** and **Nullish Coalescing (\`??\`)** or default fallback values:

\`\`\`typescript
// ❌ Problematic Code:
const items = response.data.items.map(item => item.name); // Crashes if items is undefined!

// ✅ Corrected Code with Defensive Fallbacks:
const items = response?.data?.items?.map((item: any) => item.name) ?? [];

// In React JSX rendering:
{data?.length > 0 ? (
  data.map((item) => <ItemCard key={item.id} {...item} />)
) : (
  <LoadingSpinner />
)}
\`\`\`

**3. Troubleshooting Steps**:
1. Check the network response in DevTools (\`F12\` > Network tab) to ensure the API response matches your expected JSON schema.
2. Initialize React state with safe defaults (e.g. \`useState<Item[]>([])\` instead of \`useState()\`).
3. Add a temporary \`console.log('Inspecting data:', data)\` immediately preceding the crash point.

**4. Viva & Defense Tip**:
Explain to examiners: *"We implemented TypeScript strict null checks and defensive optional chaining across all stateful components to prevent runtime unhandled exceptions."*`,
        suggestedFollowUps: [
          'How do I set up TypeScript strict null checks?',
          'How do I handle loading and error states in React?',
          'How should I structure my API response schemas?'
        ]
      };
    }

    if (lower.includes('cors') || lower.includes('cross-origin')) {
      return {
        reply: `### 🐛 Debugging Diagnosis: CORS Policy Violation
\n**1. Root Cause Analysis**:
The browser's Same-Origin Policy blocks client-side JavaScript from accessing resources on a different domain, port, or protocol unless the server explicitly attaches the \`Access-Control-Allow-Origin\` header in the response.

**2. Exact Code Fix for Express / Backend**:
Install and configure the standard CORS middleware:

\`\`\`bash
npm install cors
npm install -D @types/cors
\`\`\`

\`\`\`typescript
import express from 'express';
import cors from 'cors';

const app = express();

// Allow all origins during development:
app.use(cors());

// OR configure strict origin permissions:
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));
\`\`\`

**For FastAPI / Python**:
\`\`\`python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
\`\`\`

**3. Troubleshooting Checklist**:
- Ensure the \`app.use(cors())\` statement appears **before** your route definitions in \`server.ts\` / \`main.py\`.
- For production, replace \`*\` with your deployed frontend URL.`,
        suggestedFollowUps: [
          'How do I configure secure CORS for production cookies?',
          'How do I proxy API requests through Vite during dev?',
          'What is a CORS preflight OPTIONS request?'
        ]
      };
    }

    if (lower.includes('eaddrinuse') || lower.includes('address already in use') || lower.includes('port 3000')) {
      return {
        reply: `### 🐛 Debugging Diagnosis: \`EADDRINUSE: Port Already In Use\`
\n**1. Root Cause Analysis**:
Another lingering background process or previous dev server instance is already running and holding a lock on port 3000 (or whichever port your server is binding to).

**2. Exact Command-Line Fix**:

**On macOS / Linux**:
\`\`\`bash
# 1. Find the Process ID (PID) occupying the port:
lsof -i :3000

# 2. Terminate the process (replace <PID> with the process number, e.g. 12345):
kill -9 <PID>

# Or single-command kill:
npx kill-port 3000
\`\`\`

**On Windows (PowerShell / CMD)**:
\`\`\`powershell
# 1. Find the PID:
netstat -ano | findstr :3000

# 2. Terminate the process (replace <PID>):
taskkill /PID <PID> /F
\`\`\`

**3. Prevention**:
Use \`Ctrl + C\` to gracefully shut down dev servers rather than closing terminal tabs abruptly.`,
        suggestedFollowUps: [
          'How do I make my server pick an alternative dynamic port?',
          'How do I configure Vite reverse proxy?',
          'How do I manage background tasks in Node.js?'
        ]
      };
    }

    if (lower.includes('modulenotfound') || lower.includes('importerror') || lower.includes('cannot find module')) {
      return {
        reply: `### 🐛 Debugging Diagnosis: Missing Module or Dependency
\n**1. Root Cause Analysis**:
The runtime or package manager cannot locate the specified package or file path. This occurs when a package wasn't installed, the path has a typo or incorrect casing, or virtual environments are out of sync.

**2. Exact Resolution Steps**:

**For Node.js / TypeScript**:
\`\`\`bash
# 1. Install missing package (example for lodash):
npm install <package-name>

# 2. If TypeScript types are missing:
npm install -D @types/<package-name>

# 3. Clean and reinstall if node_modules is corrupted:
rm -rf node_modules package-lock.json
npm install
\`\`\`

**For Python**:
\`\`\`bash
# Ensure you are inside your virtual environment:
source venv/bin/activate # (macOS/Linux) or venv\\Scripts\\activate (Windows)

# Install the package:
pip install <package-name>

# Update requirements.txt:
pip freeze > requirements.txt
\`\`\`

**3. Verification**: Check your import statement syntax. For ES modules, ensure relative paths match directory casing exactly (e.g. \`./components/Card\` vs \`./Components/card\`).`,
        suggestedFollowUps: [
          'How do I create a virtual environment in Python?',
          'How do I resolve npm peer dependency conflicts?',
          'How do I configure tsconfig paths alias?'
        ]
      };
    }

    return {
      reply: `### 🛠️ Systematic Debugging Protocol for Your Issue

Regarding the error: **"${message}"**

**1. Root Cause Breakdown**:
Errors of this nature typically stem from one of three common areas in ${title}:
- **Data Payload / Type Mismatch**: The receiving function expected an array, object, or string of a specific shape, but received \`null\`, \`undefined\`, or unexpected format.
- **Asynchronous Execution Order**: Attempting to utilize a variable, database client, or model weight before the \`await\` promise resolved.
- **Environment or Configuration Gap**: Missing secret, missing package in \`package.json\`, or incorrect endpoint URL.

**2. General 4-Step Fix Process**:
\`\`\`typescript
// Step A: Wrap the failing block in structured try/catch with detailed logging:
try {
  console.log('[DEBUG] Input parameters:', input);
  const result = await executeOperation(input);
  console.log('[DEBUG] Success output:', result);
  return result;
} catch (error: any) {
  console.error('[ERROR TRACE]', {
    message: error.message,
    stack: error.stack,
    name: error.name,
    code: error.code
  });
  throw new Error(\`Failed during operation: \${error.message}\`);
}
\`\`\`

**3. Recommended Next Actions**:
1. Copy and paste the full terminal output or browser console stack trace into this chat.
2. Share the 5-10 lines of code directly surrounding where the error was thrown.
3. I will provide the exact corrected code snippet and explain why it failed!`,
      suggestedFollowUps: [
        'Here is my exact code snippet (paste code below)',
        'How do I set up centralized error handling middleware?',
        'How do I write unit tests to catch this bug automatically?'
      ]
    };
  }

  if (lower.includes('team') || lower.includes('divide') || lower.includes('3 person') || lower.includes('role')) {
    return {
      reply: `### 👥 3-Person Team Sprint Allocation for **${title}**

To complete this capstone successfully without blocking each other, divide the system into 3 decoupled functional streams:

1. **Member 1 — Backend & Core Algorithms Lead**:
   - **Focus**: Data ingestion pipeline, AI/ML inference or algorithmic processing, and schema validation.
   - **Key Deliverables**: Tested processing worker, API routes with OpenAPI documentation, and latency benchmarks.

2. **Member 2 — Frontend & Interactive UX Lead**:
   - **Focus**: React 19 UI, responsive Tailwind CSS layouts, real-time data visualizers (Canvas/SVG), and user flows.
   - **Key Deliverables**: Usable interactive dashboard, error boundary states, and exportable PDF audit reports.

3. **Member 3 — DevOps, Security & Integration Lead**:
   - **Focus**: Database migrations, JWT/RBAC security, Docker containerization, automated testing (Jest/PyTest), and viva presentation deck.
   - **Key Deliverables**: Automated test suite, presentation slide deck, and live rehearsal coordination.

*Faculty Evaluator Tip*: Presenting this clear division demonstrates industry-grade Agile methodologies and team leadership during your evaluation.`,
      suggestedFollowUps: [
        'Create an 8-week sprint roadmap for this team division',
        'What Git branching strategy should our 3-person team use?',
        'How do we handle integration between frontend and backend?'
      ]
    };
  }

  if (lower.includes('viva') || lower.includes('presentation') || lower.includes('examiner') || lower.includes('judge')) {
    return {
      reply: `### 🎓 Top Viva Defense Questions & Winning Model Answers for **${title}**

Here are the most critical questions external examiners and professors ask during final-year reviews:

**Q1: Why did you choose your specific tech stack instead of alternative frameworks?**
> *Model Answer*: "We selected our architecture based on measurable engineering trade-offs: asynchronous event loops for sub-100ms processing throughput, coupled with a modular React frontend to isolate state re-renders and deliver 60 FPS live telemetry."

**Q2: What is the single biggest technical limitation of your system today?**
> *Model Answer*: "Our system currently assumes low-noise input streams. When extreme noise or packet drops occur, inference confidence degrades by ~8%. To mitigate this, our roadmap includes an adaptive Butterworth bandpass filter and synthetic data augmentation."

**Q3: How did you validate that your AI/model isn't overfitting or leaking data?**
> *Model Answer*: "We used stratified K-fold cross-validation partitioned strictly by entity/patient ID—ensuring zero data points from the test set appeared in the training distribution—and evaluated against balanced F1-score rather than simple raw accuracy."

**Q4: How would this project scale to 100,000 concurrent users?**
> *Model Answer*: "We decoupled stateless API workers behind a load balancer, offloaded heavy inference to asynchronous worker queues (Celery/RabbitMQ), and implemented Redis caching for hot reads."`,
      suggestedFollowUps: [
        'What are 4 more tough viva questions examiners might ask?',
        'How should we structure our 7-minute presentation slide deck?',
        'How do we demonstrate the live demo without risk of crashes?'
      ]
    };
  }

  const universal = answerAnyQuestion(message, projectContext, blueprintContext);
  return {
    reply: universal.reply,
    suggestedFollowUps: universal.suggestedFollowUps,
  };
}

export function createApiApp(): Express {
  const app = express();

  // Prevent express.json from hanging on Vercel when runtime pre-parses req.body
  app.use((req, _res, next) => {
    if (typeof req.body === 'string') {
      try {
        req.body = JSON.parse(req.body);
      } catch {
        // Leave as string for downstream validation
      }
      (req as any)._body = true;
    } else if (
      req.body !== undefined &&
      req.body !== null &&
      typeof req.body === 'object' &&
      !Buffer.isBuffer(req.body)
    ) {
      (req as any)._body = true;
    }
    next();
  });
  app.use(express.json({ limit: '10mb' }));

  // Health check and Gemini API Status
  app.get('/api/health', (_req, res) => {
    const hasKey = !!getRawGeminiApiKey();
    res.json({
      status: 'ok',
      hasGeminiKey: hasKey,
      keyError: hasKey ? lastUpstreamKeyError : null,
      model: GEMINI_MODEL,
      provider: 'Google Gemini API (@google/genai)',
      timestamp: new Date().toISOString(),
    });
  });

  // Dedicated Gemini Status Endpoint (supports ?verify=true to actively validate key against Gemini API)
  app.get('/api/gemini/status', async (req, res) => {
    const ai = getGeminiClient();
    const hasKey = !!ai;

    if (!ai) {
      return res.json({
        status: 'ok',
        isConfigured: false,
        isValid: false,
        model: GEMINI_MODEL,
        sdk: '@google/genai',
        message: 'Gemini API key not found. Set GEMINI_API_KEY in Environment Variables / Settings > Secrets for live generation.',
      });
    }

    if (req.query.verify === 'true') {
      try {
        await ai.models.get({ model: GEMINI_MODEL });
        lastUpstreamKeyError = null;
        return res.json({
          status: 'ok',
          isConfigured: true,
          isValid: true,
          model: GEMINI_MODEL,
          sdk: '@google/genai',
          message: `Google Gemini API (${GEMINI_MODEL}) is configured and verified.`,
        });
      } catch (err: any) {
        const classified = classifyGeminiError(err);
        // If primary model check hits 404/429/500/503, verify against fallback flash-lite model before failing
        if ([404, 429, 500, 502, 503].includes(classified.httpStatus)) {
          try {
            await ai.models.get({ model: FALLBACK_GEMINI_MODEL });
            lastUpstreamKeyError = null;
            return res.json({
              status: 'ok',
              isConfigured: true,
              isValid: true,
              model: FALLBACK_GEMINI_MODEL,
              sdk: '@google/genai',
              message: `Google Gemini API (${FALLBACK_GEMINI_MODEL}) is configured and verified.`,
            });
          } catch {
            // Fall through to classified primary error
          }
        }
        if (classified.keyIssue) {
          lastUpstreamKeyError = {
            code: classified.errorCode,
            message: classified.message,
            timestamp: new Date().toISOString(),
          };
        }
        return res.status(classified.httpStatus).json({
          status: 'error',
          isConfigured: true,
          isValid: false,
          errorCode: classified.errorCode,
          model: GEMINI_MODEL,
          sdk: '@google/genai',
          message: classified.message,
        });
      }
    }

    res.json({
      status: lastUpstreamKeyError ? 'error' : 'ok',
      isConfigured: hasKey,
      isValid: !lastUpstreamKeyError,
      errorCode: lastUpstreamKeyError?.code,
      model: GEMINI_MODEL,
      sdk: '@google/genai',
      message: lastUpstreamKeyError
        ? lastUpstreamKeyError.message
        : `Google Gemini API (${GEMINI_MODEL}) is configured and operational.`,
    });
  });

  // General Gemini Text Generation Route (Proxy to keep key on server)
  app.post('/api/gemini/generate', async (req, res) => {
    try {
      const { prompt, systemInstruction } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: 'Missing prompt' });
      }

      const ai = getGeminiClient();
      if (!ai) {
        return res.status(400).json({
          error: 'Gemini API key is not configured. Please set GEMINI_API_KEY in Environment Variables / Settings > Secrets.',
          errorCode: 'API_KEY_MISSING',
          keyIssue: true,
          isFallback: true,
        });
      }

      const response = await generateContentWithRetry(ai, {
        model: GEMINI_MODEL,
        contents: prompt,
        config: systemInstruction ? { systemInstruction } : undefined,
      });

      return res.json({
        text: response.text || '',
        model: GEMINI_MODEL,
        isFallback: false,
      });
    } catch (err: any) {
      console.error('Error in /api/gemini/generate:', err);
      const classified = classifyGeminiError(err);
      return res.status(classified.httpStatus).json({
        error: classified.message,
        errorCode: classified.errorCode,
        keyIssue: classified.keyIssue,
      });
    }
  });

  // Endpoint: Generate Project Ideas
  app.post('/api/generate-ideas', async (req, res) => {
    try {
      const { input } = req.body;
      if (!input || !input.skills || input.skills.length === 0) {
        return res.status(400).json({ error: 'Missing skills in input' });
      }

      const ai = getGeminiClient();

      if (!ai) {
        console.log('No Gemini API key provided, returning intelligent fallback ideas.');
        return res.json({ ideas: null, isFallback: true, message: 'Gemini API key not configured. Using high-quality curated ideas.' });
      }

      const prompt = `You are an elite academic project mentor and university capstone director.
A student is looking for diverse, practical, and highly impressive final-year project ideas.
Student Profile:
- Student Name: ${input.name || 'Student'}
- Core Skills: ${input.skills.join(', ')}
- Interests: ${input.interests ? input.interests.join(', ') : 'Not specified'}
- Preferred Domain: ${input.domain}
- Preferred Technologies: ${input.preferredTech ? input.preferredTech.join(', ') : 'Not specified'}
- Difficulty Level: ${input.difficulty}
- Target Project Type: ${input.projectType}
- Team Size: ${input.teamSize}
- Timeframe/Duration: ${input.duration}
- Specific Notes/Goal: ${input.notes || 'None'}

CRITICAL DIVERSITY REQUIREMENT:
Generate exactly 6 COMPLETELY DISTINCT, non-repetitive, and production-grade final-year project ideas.
Every single idea must address a different sub-problem in ${input.domain} at the ${input.difficulty} level, covering different architectural patterns:
1. Edge / Real-time or Low-Latency System
2. Computer Vision / Multimodal Perception or NLP Engine
3. Full-Stack Data & Automation Platform
4. Security, Privacy-Preserving or Verification System
5. Interactive Simulation, Digital Twin, or Human-in-the-Loop Tool
6. Cloud-Native Analytics, IoT, or Predictive Telemetry Pipeline

DO NOT create similar ideas. Each must have a distinct name, distinct problem, distinct solution, and distinct technical approach.

For each idea provide:
1. title: Compelling, memorable project name with descriptive subtitle (e.g., "FraudShield AI — Real-Time Graph Neural Network Transaction Guardian")
2. tagline: One sentence clear summary
3. problem: Realistic, specific industry/practical problem (60-90 words)
4. solution: Specific architectural and algorithmic solution (60-90 words)
5. targetUsers: Who uses this (specific practitioners or industry role)
6. difficulty: "${input.difficulty}"
7. estimatedDuration: "${input.duration}"
8. recommendedTechnologies: Array of 5-8 concrete technologies (including student skills: ${input.skills.join(', ')})
9. aiUsage: Specific machine learning, AI, or algorithmic technique used
10. mainFeatures: Array of 4-6 specific functional features
11. whyMatchesSkills: Detailed explanation of how this specifically utilizes their declared skills (${input.skills.join(', ')})
12. innovationScore: Number between 82 and 98
13. practicalityScore: Number between 82 and 98
14. domain: "${input.domain}"`;

      const response = await generateContentWithRetry(ai, {
        model: GEMINI_MODEL,
        contents: prompt,
        config: {
          systemInstruction: 'You are ProjectPilot AI. Generate 6 completely distinct, non-repetitive capstone engineering project ideas in valid JSON with an "ideas" array.',
          responseMimeType: 'application/json',
        },
      });

      const parsed = extractAndParseJSON(response.text);
      if (parsed && parsed.ideas && Array.isArray(parsed.ideas) && parsed.ideas.length > 0) {
        const formattedIdeas = parsed.ideas.map((idea: any, index: number) => ({
          ...idea,
          id: `gen-${Date.now()}-${index}`,
          domain: idea.domain || input.domain,
          difficulty: idea.difficulty || input.difficulty,
          createdAt: new Date().toISOString(),
        }));
        return res.json({ ideas: formattedIdeas, isFallback: false });
      }

      console.warn('Could not parse Gemini ideas as JSON array, falling back.');
      return res.json({ ideas: null, isFallback: true });
    } catch (error: any) {
      console.error('Error generating ideas via Gemini:', error);
      const classified = classifyGeminiError(error);
      return res.status(classified.httpStatus).json({
        ideas: null,
        isFallback: false,
        error: classified.message,
        errorCode: classified.errorCode,
        keyIssue: classified.keyIssue,
      });
    }
  });

  // Endpoint: Generate Project Blueprint
  app.post('/api/generate-blueprint', async (req, res) => {
    try {
      const { idea, input } = req.body;
      if (!idea || !idea.title) {
        return res.status(400).json({ error: 'Missing idea payload' });
      }

      const ai = getGeminiClient();

      if (!ai) {
        console.log('No Gemini API key, returning fallback blueprint flag.');
        return res.json({ blueprint: null, isFallback: true });
      }

      const duration = idea.estimatedDuration || input?.duration || '8 weeks';
      const teamSize = input?.teamSize || '3 members';

      const prompt = `You are an expert system architect and university capstone advisor.
Generate a complete, exhaustive, 26-point Project Blueprint for this chosen final-year project:

PROJECT INFO:
- Title: ${idea.title}
- Tagline: ${idea.tagline || ''}
- Problem: ${idea.problem || ''}
- Solution: ${idea.solution || ''}
- Target Users: ${idea.targetUsers || ''}
- Difficulty: ${idea.difficulty || 'Advanced'}
- Duration: ${duration}
- Team Size: ${teamSize}
- Student Skills: ${input?.skills ? input.skills.join(', ') : 'Not specified'}
- Recommended Tech: ${idea.recommendedTechnologies ? idea.recommendedTechnologies.join(', ') : ''}

Respond with valid JSON containing the following properties:
1. projectTitle: string
2. executiveSummary: string (120-180 words comprehensive summary)
3. problemStatement: string (100-150 words)
4. proposedSolution: string (100-150 words)
5. projectObjectives: array of 5 concrete, measurable strings
6. targetAudience: array of 4 user groups
7. userPersonas: array of 2 objects ({ name, role, painPoint, goal })
8. coreFeatures: array of 5 essential MVP features
9. advancedFeatures: array of 4 stretch features
10. systemArchitecture: string (clean ASCII block diagram showing client, gateway, ML engine, database)
11. systemArchitectureExplanation: string (explanation of data flow and decoupled tiers)
12. recommendedTechStack: array of objects ({ category, technologies: string[], justification })
13. frontendTechnologies: array of 3-4 specific frontend details
14. backendTechnologies: array of 3 specific backend details
15. databaseRecommendation: string explaining selection and tradeoffs
16. hardwareRequirements: array of 3 specific hardware requirements
17. softwarePrerequisites: array of 4 software dependencies
18. databaseSchema: array of 3 schema tables ({ tableName, columns: array of { name, type, isPrimaryKey: boolean, isForeignKey: boolean, description: string } })
19. apiEndpoints: array of 4-6 endpoint specs ({ method, path, description, requestBody, responseBody })
20. aiComponent: object ({ modelArchitecture, datasetSource, preprocessingPipeline, trainingStrategy, evaluationMetrics: string[], inferenceDeployment })
21. roadmap: object ({ duration: "${duration}", milestones: array of { week: string, phase: string, tasks: string[], deliverable: string, teamAssignment: string } })
22. testingStrategy: array of 3 objects ({ type: string, description: string, tools: string[] })
23. risksAndMitigations: array of 3 objects ({ risk: string, severity: "High" | "Medium" | "Low", mitigation: string })
24. vivaQuestions: array of 4 examiner questions ({ question: string, modelAnswer: string, category: string })
25. teamWorkDivision: array of 3 roles ({ role: string, member: string, responsibilities: string[] })
26. estimatedBudget: array of 4 items ({ item: string, cost: string, freeAlternative: string })
27. githubRepoStructure: string (clean ASCII directory tree)
28. resumeDescription: object ({ shortSummary: string, bulletPoints: string[] })`;

      const response = await generateContentWithRetry(ai, {
        model: GEMINI_MODEL,
        contents: prompt,
        config: {
          systemInstruction: 'You are ProjectPilot AI. Generate an exhaustive, production-grade 26-point engineering project blueprint in strictly valid JSON.',
          responseMimeType: 'application/json',
        },
      });

      const parsed = extractAndParseJSON(response.text);
      if (parsed && (parsed.projectTitle || parsed.title)) {
        parsed.id = parsed.id || `bp-${Date.now()}`;
        return res.json({ blueprint: parsed, isFallback: false });
      }

      console.warn('Gemini response could not be parsed as valid blueprint JSON, returning error.');
      return res.status(502).json({
        blueprint: null,
        isFallback: false,
        error: 'Received malformed JSON from Gemini model. Please retry.',
        errorCode: 'MALFORMED_RESPONSE',
      });
    } catch (error: any) {
      console.error('Error generating blueprint via Gemini:', error);
      const classified = classifyGeminiError(error);
      return res.status(classified.httpStatus).json({
        blueprint: null,
        isFallback: false,
        error: classified.message,
        errorCode: classified.errorCode,
        keyIssue: classified.keyIssue,
      });
    }
  });

  // Endpoint: AI Mentor Chat
  app.post('/api/mentor-chat', async (req, res) => {
    try {
      const { message, projectContext, blueprintContext, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: 'Missing message' });
      }

      const ai = getGeminiClient();

      if (!ai) {
        const fallback = generateSmartOfflineMentorResponse(message, projectContext, blueprintContext);
        return res.json({
          reply: fallback.reply,
          suggestedFollowUps: fallback.suggestedFollowUps,
          isFallback: true,
        });
      }

      const systemPrompt = `You are ProjectPilot AI Senior Mentor, powered by Google Gemini and equipped with the universal intelligence of Google Gemini and ChatGPT.

YOUR CORE DIRECTIVE:
You must answer ANY question the user asks — without arbitrary boundaries. You possess master-level knowledge across:
1. All programming languages (TypeScript, JavaScript, Python, C++, Java, Rust, Go, SQL, C#, Shell, etc.).
2. Data structures, algorithms, computational complexity (Big-O), optimization, and math.
3. System design, modern web (React, Next.js, Vite), mobile, backend (Express, FastAPI, Django), databases (SQL & NoSQL), WebSockets, microservices, Docker, Kubernetes, and cloud DevOps.
4. Machine learning, deep learning, NLP, computer vision, PyTorch, TensorFlow, LLMs, and AI ethics.
5. Error diagnosis: When a student shares an error, stack trace, or bug, analyze the root cause, provide the exact corrected code, terminal fix commands, and defensive prevention tips.
6. Capstone projects & Viva: High-scoring talking points, defense strategies, 8-week team roadmaps, and presentation advice.
7. Any general science, technological, or conceptual inquiry.

PROJECT CONTEXT (Optional contextual anchor):
${projectContext ? `- Active Project: ${projectContext.title}\n- Domain: ${projectContext.domain}\n- Technologies: ${projectContext.recommendedTechnologies?.join(', ') || 'Full-Stack'}` : 'Universal AI Engineering Mentor & Assistant'}

STYLE & FORMATTING:
- Answer directly and authoritatively with high clarity, like ChatGPT and Gemini.
- Use structured Markdown: precise headings (###), bullet points, bold key terms, and syntax-highlighted code blocks.
- Never refuse a general question by saying it is outside the project. You are an all-knowing, friendly engineering mentor.`;

      const contents: any[] = [];
      if (history && Array.isArray(history)) {
        for (const h of history.slice(-6)) {
          contents.push({
            role: h.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: h.content }],
          });
        }
      }
      contents.push({
        role: 'user',
        parts: [{ text: message }],
      });

      const response = await generateContentWithRetry(ai, {
        model: GEMINI_MODEL,
        contents: contents,
        config: {
          systemInstruction: systemPrompt,
        },
      });

      let text = response.text || '';

      if (!text) {
        const universalFallback = answerAnyQuestion(message, projectContext, blueprintContext);
        text = universalFallback.reply;
      }

      let followUps = [
        'How do I test this component with unit tests?',
        'What are the most common viva defense questions on this topic?',
        'How should I document this in my final project report?'
      ];

      const lowerText = message.toLowerCase();
      if (lowerText.includes('error') || lowerText.includes('bug') || lowerText.includes('failed')) {
        followUps = [
          'How can I write automated tests to prevent this regression?',
          'How should I log and monitor this error in production?',
          'What edge cases could cause this to fail again?'
        ];
      } else if (lowerText.includes('viva') || lowerText.includes('presentation')) {
        followUps = [
          'What counter-questions might professors ask on this answer?',
          'How do I explain our architectural trade-offs in 60 seconds?',
          'What metrics should we display on our presentation slide?'
        ];
      } else if (lowerText.includes('database') || lowerText.includes('sql') || lowerText.includes('data')) {
        followUps = [
          'How should I index this database table for fast querying?',
          'How do we handle database migrations and schema changes?',
          'How can we prevent SQL injection and secure sensitive data?'
        ];
      }

      return res.json({
        reply: text,
        suggestedFollowUps: followUps,
        isFallback: false,
      });
    } catch (error: any) {
      console.error('Error in mentor chat:', error);
      const classified = classifyGeminiError(error);
      return res.status(classified.httpStatus).json({
        error: classified.message,
        errorCode: classified.errorCode,
        keyIssue: classified.keyIssue,
      });
    }
  });

  // Endpoint: Smart AI Actions
  app.post('/api/smart-action', async (req, res) => {
    try {
      const { actionType, projectContext, blueprintContext } = req.body;
      if (!actionType || !projectContext) {
        return res.status(400).json({ error: 'Missing actionType or projectContext' });
      }

      const ai = getGeminiClient();

      if (!ai) {
        return res.json({
          actionType,
          result: `### ${actionType} for ${projectContext.title}\n\n1. **Focus on Core Value**: Concentrate on the single most impressive feature before expanding secondary panels.\n2. **Defensible Tech Choices**: Be ready to explain *why* ${projectContext.recommendedTechnologies?.[0] || 'your stack'} was chosen over alternatives.\n3. **Evaluation Metric**: Provide numerical proof (e.g., latency < 100ms, accuracy > 92%) rather than subjective claims.`,
          isFallback: true,
        });
      }

      const prompt = `You are ProjectPilot AI Senior Mentor. Perform this specific smart action:
ACTION: "${actionType}"

PROJECT CONTEXT:
- Project: ${projectContext.title}
- Problem: ${projectContext.problem}
- Solution: ${projectContext.solution}
- Tech Stack: ${projectContext.recommendedTechnologies?.join(', ')}
- Difficulty: ${projectContext.difficulty}
- AI Component: ${projectContext.aiUsage}
${blueprintContext ? `- Current Roadmap: ${blueprintContext.developmentRoadmap?.length} weeks\n- Architecture: ${blueprintContext.systemArchitectureExplanation}` : ''}

TASK SPECIFICATIONS:
- If action is "Improve This Idea": Provide 3 high-impact feature enhancements, a refined value proposition, and a defensible competitive edge.
- If action is "Make It More Innovative": Introduce cutting-edge modern paradigms (e.g., edge AI, multi-agent orchestration, zero-knowledge proofs, multimodal grounding) that make judges take notice.
- If action is "Reduce Project Complexity": Strip out fragile components to guarantee a 100% working demo within tight timelines without losing the core wow factor.
- If action is "Make It More Suitable for a 3-Person Team": Break down exact role assignments for 3 engineers (Dev 1: Backend/DSP/Model, Dev 2: Frontend/UX/Realtime, Dev 3: DevOps/Data Pipeline/Testing) with clear sprint handoffs.
- If action is "Create 8-Week Roadmap": Detail an 8-week sprint plan with bi-weekly deliverables, testing milestones, and presentation rehearsals.
- If action is "Generate Presentation Questions": List 6 probing questions professors and external judges will ask, with ideal bullet-point answers.
- If action is "Generate Viva Questions": List 8 tough technical defense questions (algorithm complexity, data leakage, edge cases) and model answers.
- If action is "Generate Resume Description": Write an impactful summary and 4 bullet points formatted with Google X-Y-Z formula ("Accomplished [X] as measured by [Y], by doing [Z]").
- If action is "Suggest Future Scope": Outline 4 compelling production/commercial expansion avenues.

Format with clear markdown headings, concise bullet points, and high technical rigor.`;

      const response = await generateContentWithRetry(ai, {
        model: GEMINI_MODEL,
        contents: prompt,
        config: {
          systemInstruction: 'You are ProjectPilot AI. Deliver high-impact, university capstone-ready guidance in clean Markdown.',
        },
      });

      return res.json({
        actionType,
        result: response.text || 'Analysis completed.',
        isFallback: false,
      });
    } catch (error: any) {
      console.error('Error in smart-action:', error);
      const classified = classifyGeminiError(error);
      return res.status(classified.httpStatus).json({
        actionType: req.body?.actionType,
        error: classified.message,
        errorCode: classified.errorCode,
        keyIssue: classified.keyIssue,
      });
    }
  });

  // Global JSON error handler so Express never leaks raw HTML 500 responses
  app.use((err: any, _req: any, res: any, _next: any) => {
    console.error('Unhandled API middleware error:', err);
    if (res.headersSent) return;
    res.status(err?.status || 500).json({
      error: err?.message || 'Internal API server error',
      errorCode: 'INTERNAL_SERVER_ERROR',
    });
  });

  return app;
}
