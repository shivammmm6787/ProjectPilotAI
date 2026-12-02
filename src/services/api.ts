import { ProjectGeneratorInput, ProjectIdea, ProjectBlueprint } from '../types';
import { DEMO_PROJECT_IDEAS, DEMO_PROJECT_BLUEPRINT } from '../data/demoData';
import { normalizeBlueprint } from '../utils/normalizeBlueprint';
import { getCuratedProjectsForInput, DOMAIN_PROJECT_CATALOG } from '../data/curatedProjects';
import { answerAnyQuestion } from './universalKnowledge';

function getApiUrl(path: string): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return path;
  }
  // In Node.js / test environments where fetch expects an absolute URL:
  return `http://localhost:3000${path}`;
}

export async function checkServerHealth(): Promise<{
  status: string;
  hasGeminiKey: boolean;
  keyError?: { code: string; message: string; timestamp: string } | null;
  model?: string;
  provider?: string;
}> {
  try {
    const res = await fetch(getApiUrl('/api/health'));
    if (!res.ok) throw new Error('Health check failed');
    return await res.json();
  } catch {
    return { status: 'offline', hasGeminiKey: false, keyError: null };
  }
}

export async function getGeminiStatus(verify = false): Promise<{
  status: string;
  isConfigured: boolean;
  isValid?: boolean;
  errorCode?: string;
  model: string;
  sdk: string;
  message: string;
}> {
  try {
    const res = await fetch(getApiUrl(`/api/gemini/status${verify ? '?verify=true' : ''}`));
    const data = await res.json().catch(() => null);
    if (data) return data;
    throw new Error(`Status check returned ${res.status}`);
  } catch {
    return {
      status: 'offline',
      isConfigured: false,
      isValid: false,
      model: 'gemini-4-hydrogen',
      sdk: '@google/genai',
      message: 'Running in offline fallback mode.',
    };
  }
}

export async function generateWithGemini(
  prompt: string,
  systemInstruction?: string
): Promise<{ text: string; model: string; error?: string }> {
  const res = await fetch(getApiUrl('/api/gemini/generate'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt, systemInstruction }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: `Server error ${res.status}` }));
    throw new Error(err.error || `HTTP ${res.status}`);
  }

  return await res.json();
}

export async function generateProjectIdeas(
  input: ProjectGeneratorInput
): Promise<{ ideas: ProjectIdea[]; isFallback: boolean; message?: string }> {
  let serverError: Error | null = null;
  try {
    const res = await fetch(getApiUrl('/api/generate-ideas'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ input }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      serverError = new Error(data?.error || `Server returned ${res.status}`);
    } else if (data.ideas && Array.isArray(data.ideas) && data.ideas.length > 0) {
      return { ideas: data.ideas, isFallback: data.isFallback || false };
    }
  } catch (err) {
    console.warn('Backend idea generation unreachable, falling back to curated ideas:', err);
  }

  if (serverError) {
    throw serverError;
  }

  // Fallback generation when no API key is configured or server is offline
  const tailoredIdeas = createTailoredFallbackIdeas(input);
  return {
    ideas: tailoredIdeas,
    isFallback: true,
    message: 'Curated ideas generated matching your skills and domain preferences.',
  };
}

export async function generateProjectBlueprint(
  idea: ProjectIdea,
  input: ProjectGeneratorInput
): Promise<{ blueprint: ProjectBlueprint; isFallback: boolean }> {
  let serverError: Error | null = null;
  try {
    const res = await fetch(getApiUrl('/api/generate-blueprint'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idea, input }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      serverError = new Error(data?.error || `Server returned ${res.status}`);
    } else if (data.blueprint && (data.blueprint.projectTitle || data.blueprint.title)) {
      const normalized = normalizeBlueprint(data.blueprint, idea, input);
      return { blueprint: normalized, isFallback: Boolean(data.isFallback) };
    }
  } catch (err) {
    console.warn('Backend blueprint generation unreachable, creating tailored blueprint fallback:', err);
  }

  if (serverError) {
    throw serverError;
  }

  // Fallback blueprint when no API key is configured or server is offline
  if (idea.id.includes('vitalpulse') || idea.title.includes('PulseSense')) {
    return { blueprint: normalizeBlueprint(DEMO_PROJECT_BLUEPRINT, idea, input), isFallback: true };
  }

  const generatedFallbackBlueprint = createTailoredBlueprintFallback(idea, input);
  return { blueprint: normalizeBlueprint(generatedFallbackBlueprint, idea, input), isFallback: true };
}

export async function sendMentorMessage(
  message: string,
  projectContext: ProjectIdea,
  blueprintContext?: ProjectBlueprint,
  history?: Array<{ role: string; content: string }>
): Promise<{ reply: string; suggestedFollowUps: string[]; isFallback: boolean }> {
  let serverError: Error | null = null;
  try {
    const res = await fetch(getApiUrl('/api/mentor-chat'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message,
        projectContext,
        blueprintContext,
        history,
      }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      serverError = new Error(data?.error || `Server returned ${res.status}`);
    } else if (data.reply) {
      return {
        reply: data.reply,
        suggestedFollowUps: data.suggestedFollowUps || [
          'How should I implement authentication?',
          'What database should I use?',
          'How can I prepare for the viva presentation?',
        ],
        isFallback: data.isFallback || false,
      };
    }
  } catch (err) {
    console.warn('Backend mentor chat unreachable, using local mentor engine:', err);
  }

  if (serverError) {
    throw serverError;
  }

  // Smart local mentor response when no API key is configured or server is offline
  const localReply = generateLocalMentorResponse(message, projectContext, blueprintContext);
  return {
    reply: localReply,
    suggestedFollowUps: [
      'How should I divide tasks for a 3-member team?',
      'What are the best test datasets to validate our model?',
      'How do we handle real-time streaming latency?',
    ],
    isFallback: true,
  };
}

export async function executeSmartAction(
  actionType: string,
  projectContext: ProjectIdea,
  blueprintContext?: ProjectBlueprint
): Promise<{ result: string; isFallback: boolean }> {
  let serverError: Error | null = null;
  try {
    const res = await fetch(getApiUrl('/api/smart-action'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        actionType,
        projectContext,
        blueprintContext,
      }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      serverError = new Error(data?.error || `Server returned ${res.status}`);
    } else if (data.result) {
      return { result: data.result, isFallback: data.isFallback || false };
    }
  } catch (err) {
    console.warn('Backend smart action unreachable, using local smart action synthesis:', err);
  }

  if (serverError) {
    throw serverError;
  }

  const localResult = generateLocalSmartActionResult(actionType, projectContext, blueprintContext);
  return { result: localResult, isFallback: true };
}

// Helper: generate fallback ideas tailored to arbitrary inputs
function createTailoredFallbackIdeas(input: ProjectGeneratorInput): ProjectIdea[] {
  // Check if we have a rich curated catalog for this domain
  const matchedDomain = Object.keys(DOMAIN_PROJECT_CATALOG).find(
    (d) => d.toLowerCase() === (input.domain || '').toLowerCase()
  );

  if (matchedDomain) {
    return getCuratedProjectsForInput(input);
  }

  // If a custom or uncached domain is requested, dynamically construct 6 completely distinct archetypes
  const domain = input.domain || 'Technology';
  const skillsStr = input.skills.join(', ');
  const primarySkill = input.skills[0] || 'Python';
  const secondarySkill = input.skills[1] || 'React';

  return [
    {
      id: `idea-edge-${Date.now()}-1`,
      title: `${domain} EdgeSentinel — Low-Latency Telemetry & Autonomous Hazard Interceptor`,
      tagline: `Edge compute node executing real-time digital filtering and local predictive safety triggers with sub-50ms latency`,
      problem: `Critical operations in ${domain} face catastrophic downtime or safety incidents when cloud network latencies exceed 200ms or drop out completely.`,
      solution: `An edge architecture leveraging ${primarySkill} for circular buffer data ingestion and local neural model inference, communicating with a ${secondarySkill} command console.`,
      targetUsers: `${domain} field engineers, site supervisors, and automated operations teams.`,
      difficulty: input.difficulty,
      estimatedDuration: input.duration,
      recommendedTechnologies: [...input.skills, 'FastAPI', 'WebSockets', 'SQLite', 'Tailwind CSS'],
      aiUsage: `Quantized 1D-CNN running on edge CPU for real-time sensor waveform anomaly detection.`,
      mainFeatures: [
        'Sub-50ms local stream ingestion with baseline wander and noise suppression',
        'Offline store-and-forward SQLite caching during network disconnection',
        'Real-time emergency override dispatch with audio and visual alarms',
        'Interactive telemetry playback canvas with zoomable parameter inspect',
        'Automated preventative maintenance diagnostic export'
      ],
      whyMatchesSkills: `Applies your skills in ${skillsStr} to high-speed local processing and real-time visualization.`,
      innovationScore: 94,
      practicalityScore: 96,
      domain: input.domain,
      createdAt: new Date().toISOString()
    },
    {
      id: `idea-vision-${Date.now()}-2`,
      title: `Vision${domain.replace(/\s+/g, '')} AI — Multimodal Optical Inspection & Defect Segmenter`,
      tagline: `Computer vision inspection pipeline combining instance segmentation with explainable saliency overlays`,
      problem: `Manual visual quality assurance and safety inspections in ${domain} miss subtle micro-flaws due to inspector fatigue and speed pressures.`,
      solution: `A high-throughput computer vision pipeline executing YOLOv8 or Vision Transformer inference to segment anomalies and quantify severity indices.`,
      targetUsers: `Quality assurance managers, safety inspectors, and operational leads in ${domain}.`,
      difficulty: input.difficulty,
      estimatedDuration: input.duration,
      recommendedTechnologies: [...input.skills, 'OpenCV', 'PyTorch', 'FastAPI', 'Tailwind CSS'],
      aiUsage: `Fine-tuned Vision Transformer (ViT) with Grad-CAM heatmaps highlighting defect regions.`,
      mainFeatures: [
        'Single-frame and video stream ingestion with perspective correction',
        'Pixel-accurate defect segmentation and surface area measurement',
        'Confidence-thresholded triage queue (Pass / Inspect / Reject)',
        'Explainable Grad-CAM visual attention overlays explaining model decisions',
        'Automated compliance audit report generation in PDF format'
      ],
      whyMatchesSkills: `Utilizes your background in ${skillsStr} for deep learning image processing and client verification.`,
      innovationScore: 93,
      practicalityScore: 95,
      domain: input.domain,
      createdAt: new Date().toISOString()
    },
    {
      id: `idea-platform-${Date.now()}-3`,
      title: `${domain} Intelligent Orchestrator & Autonomous Workflow Hub`,
      tagline: `Full-stack asynchronous event orchestration platform with automated compliance reconciliation`,
      problem: `Organizations in ${domain} suffer severe operational bottlenecks coordinating cross-departmental data exchanges, leading to delays and compliance audit failures.`,
      solution: `An event-driven microservices hub coordinating operational pipelines with automated anomaly validation, role-based reviews, and real-time audit trails.`,
      targetUsers: `${domain} domain professionals, operations directors, and compliance officers.`,
      difficulty: input.difficulty,
      estimatedDuration: input.duration,
      recommendedTechnologies: [...input.skills, 'FastAPI', 'PostgreSQL', 'Docker', 'Tailwind CSS'],
      aiUsage: `Gradient boosted trees scoring process delay risks and predicting workflow bottlenecks 48 hours in advance.`,
      mainFeatures: [
        'Asynchronous event queue processing multi-source operational records',
        'Automated schema sanitization and anomaly risk scoring',
        'Interactive team review portal with role-based sign-off stages',
        'Comprehensive audit timeline with tamper-evident cryptographic checksums',
        'One-click regulatory compliance report compiler'
      ],
      whyMatchesSkills: `Takes direct advantage of your declared skills in ${skillsStr} across backend logic and interactive UI.`,
      innovationScore: 90,
      practicalityScore: 97,
      domain: input.domain,
      createdAt: new Date().toISOString()
    },
    {
      id: `idea-sec-${Date.now()}-4`,
      title: `${domain} VeriChain — Cryptographic Audit Trail & Decentralized Verification`,
      tagline: `Tamper-evident operational logging framework with Merkle tree verification and anomaly detection`,
      problem: `Data tampering, conflicting paper records, and lack of transparency lead to costly legal disputes and regulatory penalties in ${domain}.`,
      solution: `A tamper-evident logging framework using cryptographic hashing and Merkle tree proofs, paired with a modern search and verification UI.`,
      targetUsers: `Auditors, compliance officers, and institutional oversight bodies in ${domain}.`,
      difficulty: input.difficulty,
      estimatedDuration: input.duration,
      recommendedTechnologies: [...input.skills, 'Cryptography', 'PostgreSQL', 'React', 'TypeScript'],
      aiUsage: `Unsupervised isolation forest detecting unauthorized record modifications or anomalous timing patterns.`,
      mainFeatures: [
        'Cryptographic Merkle tree verification of all operational state transitions',
        'Role-based multi-signature approval and identity validation',
        'Automated discrepancy scanner highlighting conflicting state updates',
        'Exportable cryptographic proof certificates for legal and regulatory audit',
        'High-density historical timeline explorer with visual diff-inspector'
      ],
      whyMatchesSkills: `Combines robust backend security logic in ${primarySkill} with an intuitive React verification dashboard.`,
      innovationScore: 89,
      practicalityScore: 93,
      domain: input.domain,
      createdAt: new Date().toISOString()
    },
    {
      id: `idea-sim-${Date.now()}-5`,
      title: `Simu${domain.replace(/\s+/g, '')} — Interactive Digital Twin & Scenario Simulator`,
      tagline: `Behavior-driven virtual sandbox for predictive stress testing and policy optimization`,
      problem: `Testing real-world operational changes or emergency procedures in ${domain} is expensive, risky, and disruptive to active operations.`,
      solution: `A browser-based digital twin simulator that models system parameters, executes parallel Monte Carlo runs, and visualizes outcome trajectories.`,
      targetUsers: `Planners, emergency coordinators, and engineering teams in ${domain}.`,
      difficulty: input.difficulty,
      estimatedDuration: input.duration,
      recommendedTechnologies: [...input.skills, 'Canvas API', 'Web Workers', 'FastAPI', 'Tailwind CSS'],
      aiUsage: 'Monte Carlo simulation with reinforcement learning agent identifying optimal policy interventions.',
      mainFeatures: [
        'Configurable parameter sliders for instant scenario re-simulation',
        'Interactive real-time visual canvas topology representation',
        'Worst-case bottleneck analysis and automated warning highlights',
        'Side-by-side policy comparison with sensitivity plots',
        'One-click scenario bundle export for team sharing'
      ],
      whyMatchesSkills: `Utilizes your background in ${skillsStr} for rapid numerical calculations and responsive frontend interactions.`,
      innovationScore: 95,
      practicalityScore: 89,
      domain: input.domain,
      createdAt: new Date().toISOString()
    },
    {
      id: `idea-rag-${Date.now()}-6`,
      title: `Omni${domain.replace(/\s+/g, '')} — Multimodal Knowledge Graph & Search Engine`,
      tagline: `Vector-indexed domain retrieval augmented generation (RAG) assistant for complex decision support`,
      problem: `Finding contextual answers across siloed regulations, case records, and technical specs in ${domain} takes days of manual cross-referencing.`,
      solution: `A high-performance semantic retrieval system indexing heterogeneous records into a vector space with citation-grounded query synthesis.`,
      targetUsers: `Specialists, regulatory reviewers, and student researchers in ${domain}.`,
      difficulty: input.difficulty,
      estimatedDuration: input.duration,
      recommendedTechnologies: [...input.skills, 'ChromaDB', 'FastAPI', 'React', 'Docker'],
      aiUsage: `Dense vector embeddings with hybrid BM25 lexical reranking and context-grounded LLM synthesis.`,
      mainFeatures: [
        'Multi-source document and data ingest pipeline',
        'Hybrid dense-sparse vector search with latency under 100ms',
        'Grounded response generation with paragraph-level source attribution',
        'Interactive citation graph explorer',
        'Exportable research syntheses and audit notes'
      ],
      whyMatchesSkills: `Leverages ${primarySkill} for embeddings and retrieval pipeline while utilizing frontend skills for visualization.`,
      innovationScore: 92,
      practicalityScore: 94,
      domain: input.domain,
      createdAt: new Date().toISOString()
    }
  ];
}

// Helper: generate fallback blueprint tailored to an idea
function createTailoredBlueprintFallback(idea: ProjectIdea, input: ProjectGeneratorInput): ProjectBlueprint {
  const durationNum = parseInt(idea.estimatedDuration || input.duration || '8', 10) || 8;
  const roadmap: any[] = [];
  
  const stageTitles = [
    'Requirements Analysis & System Specification',
    'Core Architecture & Data Modeling',
    'Algorithm Design & Model Training',
    'Backend API & Pipeline Integration',
    'Frontend UI & Interactive Components',
    'System Integration & Feature Polish',
    'Security Hardening & Comprehensive Testing',
    'Benchmarking, Documentation & Final Presentation'
  ];

  for (let i = 1; i <= durationNum; i++) {
    const title = stageTitles[(i - 1) % stageTitles.length];
    roadmap.push({
      week: i,
      title: `Week ${i}: ${title}`,
      tasks: [
        `Deliver milestone ${i} components according to project specifications`,
        `Run verification checks and update project documentation`,
        `Conduct team sync and code review session`
      ],
      deliverable: `Working increment for Week ${i} with test coverage.`
    });
  }

  return {
    id: `bp-${idea.id}-${Date.now()}`,
    projectTitle: idea.title,
    problemStatement: idea.problem + ' This creates an acute technical bottleneck that impairs operational quality and delays critical decisions in the field.',
    proposedSolution: idea.solution + ' The system is architected as an end-to-end production solution prioritizing low latency, reliable data persistence, and clear human-in-the-loop oversight.',
    projectObjectives: [
      `Build and deploy a functional MVP of ${idea.title} within ${idea.estimatedDuration}.`,
      `Implement automated data pipeline with latency under 200ms using ${idea.recommendedTechnologies[0] || 'Python'}.`,
      `Achieve verifiable model accuracy and reliability metrics exceeding 90%.`,
      `Create an intuitive, responsive web user interface in React and Tailwind CSS.`,
      `Provide exportable audit reports and structured outputs for presentation defense.`
    ],
    targetUsers: [
      idea.targetUsers,
      'Domain specialists requiring automated triage',
      'System administrators managing deployment & telemetry',
      'Academic project evaluators and faculty review panels'
    ],
    userPersonas: [
      {
        name: 'Alex Rivera',
        role: 'Primary End User / Practitioner',
        painPoint: 'Overloaded with manual tasks and fragmented tools that lack automated intelligence.',
        goal: 'A unified, responsive workspace that handles automated processing and surfaces high-priority findings.'
      },
      {
        name: 'Professor Evelyn Scott',
        role: 'Faculty Evaluator / Tech Lead',
        painPoint: 'Reviewing student projects that lack system architecture rigor or real practical utility.',
        goal: 'A defensible, well-tested full-stack architecture with clear separation of concerns.'
      }
    ],
    coreFeatures: idea.mainFeatures,
    advancedFeatures: [
      'Explainable AI Attribution: Visual saliency metrics or decision trees explaining model predictions.',
      'Offline Caching: Local client-side IndexedDB caching for uninterrupted usage.',
      'Real-Time Telemetry: WebSocket bi-directional streaming for live updates.',
      'Audit Trail & Versioning: Tamper-evident logging of all user overrides.'
    ],
    recommendedTechStack: [
      { category: 'Frontend', technologies: ['React 19', 'TypeScript', 'Tailwind CSS', 'Lucide Icons'], justification: 'Responsive UI with strict typing and modern design' },
      { category: 'Backend', technologies: [idea.recommendedTechnologies[0] || 'Python', 'FastAPI / Express', 'WebSockets'], justification: 'High throughput asynchronous event handling' },
      { category: 'Database', technologies: ['PostgreSQL / SQLite', 'Redis'], justification: 'Reliable persistent storage and low-latency cache' },
      { category: 'AI / ML', technologies: ['PyTorch / Scikit-learn', 'NumPy', 'ONNX'], justification: 'Deep learning inference and feature extraction' },
      { category: 'DevOps', technologies: ['Docker', 'Cloud Run / Vercel', 'GitHub Actions'], justification: 'Reproducible containers and automated CI/CD' }
    ],
    frontendTechnologies: [
      'React 19 with modular TypeScript architecture',
      'Tailwind CSS for responsive, high-contrast layouts',
      'Optimized Canvas/SVG rendering for data visualizations'
    ],
    backendTechnologies: [
      'Asynchronous REST and WebSocket server endpoints',
      'Modular service layer separating ingestion, ML inference, and persistence'
    ],
    databaseRecommendation: 'Relational PostgreSQL with JSONB columns for flexible telemetry payloads and indexed timestamps for fast queries.',
    aiMlComponents: [
      idea.aiUsage,
      'Data preprocessing pipeline with feature normalization',
      'Validation suite computing precision, recall, and F1 metrics'
    ],
    apiRequirements: [
      { endpoint: '/api/v1/data/ingest', method: 'POST', description: 'Ingests raw telemetry or input records.' },
      { endpoint: '/api/v1/model/predict', method: 'POST', description: 'Executes model inference and returns confidence score.' },
      { endpoint: '/api/v1/projects/export', method: 'GET', description: 'Generates comprehensive audit and performance report.' }
    ],
    systemArchitectureExplanation: 'Structured as a clean 3-tier decoupled architecture: presentation layer (React SPA), service orchestration layer (Async API server), and deep analytical engine (ML inference worker). Data streams asynchronously, ensuring UI remains responsive.',
    databaseStructure: [
      {
        table: 'users_and_operators',
        description: 'Records user profiles, roles, and authorization keys.',
        fields: ['id UUID PRIMARY KEY', 'email VARCHAR(100) UNIQUE', 'role VARCHAR(30)', 'created_at TIMESTAMP']
      },
      {
        table: 'project_records',
        description: 'Core input events and operational sessions.',
        fields: ['id UUID PRIMARY KEY', 'user_id UUID', 'status VARCHAR(20)', 'payload JSONB', 'created_at TIMESTAMP']
      },
      {
        table: 'ai_predictions',
        description: 'Model inference outputs, confidence weights, and flags.',
        fields: ['id UUID PRIMARY KEY', 'record_id UUID', 'prediction VARCHAR(100)', 'confidence FLOAT', 'latency_ms INT']
      }
    ],
    developmentRoadmap: roadmap,
    testingStrategy: [
      { type: 'Unit Testing', description: 'Comprehensive test coverage across core algorithmic functions, mock API responses, and data transforms.', tools: ['PyTest / Jest'] },
      { type: 'Integration Testing', description: 'End-to-end integration tests validating that requests traverse ingestion through ML worker and return to UI in <300ms.', tools: ['Supertest / Postman'] },
      { type: 'User Testing', description: 'Usability session testing with target users evaluating task completion time and error rates.', tools: ['Usability Study Protocol'] }
    ],
    securityConsiderations: [
      'Strict input validation and sanitization on all ingestion endpoints.',
      'Encryption in transit (TLS 1.3) and at rest for sensitive data stores.',
      'Role-based authorization and session token rotation.',
      'Audit logging of all administrative actions.'
    ],
    possibleChallenges: [
      {
        challenge: 'Real-time inference latency under continuous data streams.',
        solution: 'Batching inputs and using quantized model inference (ONNX/TorchScript) with asynchronous worker queues.'
      },
      {
        challenge: 'Handling noisy or incomplete real-world input data.',
        solution: 'Implemented robust preprocessing validation, noise filtering, and graceful imputation strategies.'
      }
    ],
    futureImprovements: [
      'Multi-tenant cloud deployment with auto-scaling inference workers.',
      'Edge mobile companion application using WebRTC.',
      'Federated learning support for privacy-preserving model tuning.'
    ],
    scalabilityIdeas: [
      'Horizontal scaling of API workers behind a load balancer.',
      'Redis cache for frequent queries and live streaming channels.'
    ],
    resumeDescription: {
      shortSummary: `Architected and deployed ${idea.title}, a high-performance system combining ${idea.recommendedTechnologies.slice(0, 3).join(', ')} to deliver real-time automated intelligence with >92% accuracy.`,
      bulletPoints: [
        `Engineered core asynchronous processing pipeline in ${idea.recommendedTechnologies[0] || 'Python'}, processing input events in <150ms.`,
        `Designed and implemented responsive React 19 web application with interactive telemetry visualizations and exportable reports.`,
        `Developed machine learning inference worker achieving ${idea.innovationScore}% benchmark performance on real-world test sets.`
      ]
    },
    finalYearPresentationPoints: [
      'Present the real-world impact and why current existing solutions fail.',
      'Showcase the clean separation of concerns in the system architecture.',
      'Demonstrate the live interactive dashboard with real data and immediate AI feedback.',
      'Highlight concrete performance numbers (latency, precision, user satisfaction).',
      'Explain how the workload was strategically allocated across team members.'
    ],
    teamSizeRecommendation: `Tailored for ${input.teamSize || '3 members'} with clear decoupled modules for simultaneous sprint execution.`,
    timelineRecommendation: `${idea.estimatedDuration || input.duration || '8 weeks'} milestone schedule with 2-week deliverable sprints.`
  };
}

// Local mentor engine for instant answers
function generateLocalMentorResponse(message: string, project: ProjectIdea, blueprint?: ProjectBlueprint): string {
  const lower = message.toLowerCase();

  // Check if this is an error debugging query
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
    lower.includes('bug') || 
    lower.includes('crash');

  if (isErrorQuery) {
    if (lower.includes('cannot read propert') || lower.includes('typeerror') || lower.includes('undefined')) {
      return `### 🐛 Debugging Diagnosis: \`TypeError: Cannot read properties of undefined\`

**1. Root Cause Analysis**:
You are trying to access a property (like \`.map()\`, \`.length\`, or \`.title\`) before the variable or API data has finished loading or initialized.

**2. Exact Code Fix**:
Use optional chaining (\`?.\`) and nullish coalescing (\`??\`):

\`\`\`typescript
// Before:
const list = data.items.map(x => x.name); // 💥 Crashes if data or items is undefined

// After (Defensive fix):
const list = data?.items?.map(x => x.name) ?? [];

// In React render:
{data?.items ? (
  data.items.map(item => <div key={item.id}>{item.name}</div>)
) : (
  <p>Loading records...</p>
)}
\`\`\`

**3. Action Checklist**:
1. Check DevTools (\`F12\` > Network tab) to inspect the shape of your backend JSON response.
2. Initialize React state with safe defaults (e.g. \`useState([])\` instead of \`useState()\`).`;
    }

    if (lower.includes('cors') || lower.includes('cross-origin')) {
      return `### 🐛 Debugging Diagnosis: CORS Policy Violation

**1. Root Cause**:
The browser blocks HTTP requests from your frontend to a backend running on a different port (e.g. 5173 to 3000) unless CORS headers are explicitly sent by the server.

**2. Exact Code Fix**:
**Node.js / Express**:
\`\`\`bash
npm install cors && npm install -D @types/cors
\`\`\`
\`\`\`typescript
import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors()); // Place BEFORE your routes
\`\`\`

**Python / FastAPI**:
\`\`\`python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
\`\`\``;
    }

    if (lower.includes('eaddrinuse') || lower.includes('port 3000')) {
      return `### 🐛 Debugging Diagnosis: \`EADDRINUSE: Port 3000 Already in Use\`

**1. Root Cause**:
Another Node.js or Vite process is still running in the background and holding onto port 3000.

**2. Quick Terminal Fix**:
- **macOS / Linux**:
  \`\`\`bash
  lsof -i :3000
  kill -9 <PID>
  # Or one-liner:
  npx kill-port 3000
  \`\`\`
- **Windows**:
  \`\`\`powershell
  netstat -ano | findstr :3000
  taskkill /PID <PID> /F
  \`\`\``;
    }

    if (lower.includes('modulenotfound') || lower.includes('cannot find module')) {
      return `### 🐛 Debugging Diagnosis: Missing Module or Dependency

**1. Root Cause**:
The package is imported in your code but not installed in \`node_modules\` or your Python virtual environment.

**2. Quick Terminal Fix**:
- **Node.js**:
  \`\`\`bash
  npm install <package-name>
  \`\`\`
- **Python**:
  \`\`\`bash
  pip install <package-name>
  \`\`\``;
    }

    return `### 🛠️ Systematic Debugging Protocol for: "${message}"

**1. Root Cause Identification**:
This error typically stems from:
- **Schema mismatch**: Frontend expecting an object, backend returning an array or string.
- **Async race condition**: Accessing state before an asynchronous fetch completes.
- **Missing environment variable**: Calling \`process.env.KEY\` or \`import.meta.env\` when it is undefined.

**2. Recommended Next Steps**:
1. Paste the full stack trace or the 5-10 lines of code surrounding the crash.
2. Check browser console (\`F12\` > Console) or terminal logs for line numbers.`;
  }

  if (lower.includes('team') || lower.includes('3') || lower.includes('divide') || lower.includes('work')) {
    return `### 3-Person Team Allocation for **${project.title}**

To complete this successfully within your timeframe, divide the responsibilities across 3 clear tracks so no team members block each other:

1. **Member 1 — Core AI / Signal Engine & Data Pipeline (Backend Lead)**:
   - Responsible for: Model selection, training, data preprocessing, and evaluation metrics (${project.aiUsage}).
   - Deliverable: Tested, versioned inference worker with benchmark accuracy numbers.

2. **Member 2 — API Gateway, Database & System Integration (Full-Stack Lead)**:
   - Responsible for: API routing (${project.recommendedTechnologies.find(t => t.toLowerCase().includes('api') || t.toLowerCase().includes('express') || t.toLowerCase().includes('node')) || 'FastAPI'}), database schemas, caching, and WebSocket streaming.
   - Deliverable: Stable endpoints and end-to-end connectivity between the model and frontend.

3. **Member 3 — Frontend Dashboard, UI/UX & Data Visualization (Frontend & Presentation Lead)**:
   - Responsible for: React 19 UI, Tailwind CSS styling, real-time telemetry charts, error states, and PDF report export.
   - Deliverable: Polished, responsive user experience and slide deck for final capstone defense.

*Pro-tip for presentation*: Highlight this exact division in your presentation. Evaluators and professors appreciate seeing intentional software engineering team practices!`;
  }

  if (lower.includes('innovative') || lower.includes('innovation') || lower.includes('make it better')) {
    return `### How to Maximize Innovation in **${project.title}**

Here are 3 concrete technical enhancements that will make faculty evaluators and university professors take notice:

1. **Explainable AI (XAI) Attribution**:
   - Instead of treating the AI as a black box, integrate visual saliency (e.g. 1D Grad-CAM or SHAP feature importance).
   - *Why it stands out*: Evaluators reward solutions that doctors, engineers, or operators can actually trust and audit.

2. **Hybrid Edge-to-Cloud Architecture**:
   - Run preliminary lightweight filtering directly on the client (via WebAssembly or C++ DSP) and send only anomalous snippets to the cloud model.
   - *Why it stands out*: Shows deep systems understanding regarding network bandwidth, privacy, and edge computing.

3. **Automated Clinical / Executive Report Generation**:
   - Provide a one-click verified PDF export containing timestamped event strips, model confidence intervals, and doctor sign-off fields.
   - *Why it stands out*: Transforms an academic algorithm into a deployable enterprise/clinical tool.`;
  }

  if (lower.includes('database') || lower.includes('db') || lower.includes('storage')) {
    return `### Database Strategy for **${project.title}**

For this project architecture, I recommend a **Hybrid Polyglot Persistence** model:

1. **Primary Relational Store (PostgreSQL / SQLite)**:
   - Store user accounts, patient/operational metadata, audit trails, and classified anomaly tags.
   - Use indexed timestamp columns for fast range queries.

2. **In-Memory Cache & Buffer (Redis)**:
   - Buffer high-frequency streaming telemetry before batching to disk.
   - Powers real-time pub/sub notifications to connected browser sessions.

3. **Object Storage (Local Disk / S3 / GCS)**:
   - Store raw binary telemetry files, model weights, and generated PDF reports.

*For your final-year defense*: Explain that separating hot streaming cache from cold historical records avoids database lock contention.`;
  }

  if (lower.includes('authentication') || lower.includes('auth') || lower.includes('login') || lower.includes('security')) {
    return `### Authentication & Security Strategy for **${project.title}**

For final-year evaluation, you need security that looks production-ready without wasting weeks on boilerplate:

1. **Recommended Auth Protocol**:
   - Use **JWT (JSON Web Tokens)** with short-lived access tokens (15 minutes) and HTTP-only refresh cookies.
   - Pre-define 3 distinct User Roles: \`Clinician/Operator\` (can view and confirm), \`Administrator\` (can edit configs), and \`Auditor\` (read-only logs).

2. **Data Minimization & Encryption**:
   - Ensure all telemetry packets strip personally identifiable information (PII) before transmission.
   - Enforce HTTPS and TLS 1.3 for all WebSocket and REST connections.

3. **Defense Tip**:
   - Tell the judges: *"We implemented Role-Based Access Control (RBAC) and client-side sanitization to adhere to data privacy principles (e.g., HIPAA/GDPR best practices)."*`;
  }

  if (lower.includes('presentation') || lower.includes('viva') || lower.includes('judge') || lower.includes('slides')) {
    return `### High-Scoring Presentation & Viva Strategy for **${project.title}**

Follow this battle-tested 7-minute structure to impress project evaluators and external examiners:

- **Minute 1: The Human Problem**: Start with a relatable, high-stakes pain point (e.g. false alarm fatigue or delayed triage). No code yet.
- **Minute 2: The Solution & Value Proposition**: Introduce ${project.title} and state the 3 core benefits.
- **Minute 3: Live System Demo**: Show the working React dashboard in action! Trigger an anomaly, show real-time detection, and export a report. (Never use static screenshots if you can demo live).
- **Minute 4: Architecture & Engineering Rigor**: Walk through your system diagram: Ingestion -> C++/Python Processing -> PyTorch Model -> React UI.
- **Minute 5: Key Technical Challenges Overcome**: Mention how you handled noise, class imbalance, or latency.
- **Minute 6: Team Contribution & Milestones**: Explain how tasks were split cleanly across team members.
- **Minute 7: Q&A Readiness**: Anticipate the classic questions: *"What happens if the sensor disconnects?"*, *"How does your model handle rare classes?"*, and *"How would this scale?"*`;
  }

  return answerAnyQuestion(message, project).reply;
}

// Local smart action engine
function generateLocalSmartActionResult(actionType: string, project: ProjectIdea, blueprint?: ProjectBlueprint): string {
  switch (actionType) {
    case 'Improve This Idea':
      return `## 🚀 3 High-Impact Improvements for ${project.title}

1. **Human-in-the-Loop Active Learning**:
   Allow clinicians/specialists to review ambiguous model predictions and flag corrections with a single click. These corrections are automatically queued into a fine-tuning dataset, enabling continuous accuracy improvements over time.

2. **Automated Severity Scoring & Triage Protocol**:
   Rather than only outputting raw classification labels, calculate an aggregate composite severity score (0–100) combining frequency, trajectory, and volatility. This allows emergency rooms or operation centers to rank 50+ concurrent feeds automatically.

3. **Multi-Channel Notification Dispatcher**:
   Implement instant automated alert webhooks (SMS, PagerDuty, or desktop push notifications) triggered whenever high-confidence critical anomalies occur, complete with an instant 5-second snapshot preview.`;

    case 'Make It More Innovative':
      return `## 💡 Next-Generation Innovation Upgrades for ${project.title}

1. **1D Grad-CAM Visual Saliency (Explainable AI)**:
   Overlay attention heatmaps directly over time-series data or input features. When the model detects an anomaly, it highlights the exact millisecond segments or variables responsible, establishing medical/engineering trust.

2. **WebAssembly (WASM) Client-Side Inference**:
   Compile the feature extraction and lightweight neural network into WASM running directly in the browser thread. This enables 100% offline functionality in rural environments without transmitting sensitive data to the cloud.

3. **Counterfactual "What-If" Exploration**:
   Provide interactive sliders allowing users to manipulate input parameters (e.g. noise levels, heart rate, voltage) and observe in real-time how the model's confidence shifts, demonstrating deep understanding of decision boundaries.`;

    case 'Reduce Project Complexity':
      return `## ⚡ Scope Optimization: Guaranteed 100% Working Demo

If you are running low on time, here is how to prune non-essential components while keeping 100% of the wow factor:

1. **Stream Synthetic / Recorded Benchmark Data**:
   Instead of struggling with physical sensors or unreliable live Bluetooth hardware, build a deterministic playback engine from PhysioNet/Kaggle datasets with customizable noise sliders.

2. **Consolidate Microservices**:
   Run the model inference directly in the backend process rather than deploying separate RabbitMQ/Celery distributed worker pools.

3. **Prune Secondary Panels**:
   Focus exclusively on:
   - Clean Ingestion Stream
   - Live Anomaly Flagging
   - 1-Click PDF Report Export
   Prune billing, multi-tenancy, and advanced profile settings.`;

    case 'Make It More Suitable for a 3-Person Team':
      return `## 👥 3-Person Engineering Role Division

### Member 1: AI / DSP & Model Engineer
- **Responsibilities**: Data acquisition, noise filtering (Butterworth/Pan-Tompkins), model training in PyTorch, hyperparameter tuning, and metric calculation (ROC-AUC, F1).
- **Core Deliverable**: \`model_engine.py\` with an exported ONNX/TorchScript bundle and benchmark report.

### Member 2: Backend Architecture & API Lead
- **Responsibilities**: REST & WebSocket server, database schema design, telemetry streaming buffers, and error handling.
- **Core Deliverable**: Documented OpenAPI endpoints serving live telemetry and predictions under 100ms.

### Member 3: Frontend UX & Presentation Lead
- **Responsibilities**: React 19 UI, Tailwind CSS layouts, 60fps Canvas waveform rendering, exportable PDF report generation, and presentation slide deck.
- **Core Deliverable**: Responsive, accessible web client and final viva presentation materials.`;

    case 'Create 8-Week Roadmap':
      return `## 📅 8-Week Capstone Roadmap

- **Week 1 (Foundation)**: Download benchmark datasets, finalize Software Requirements Specification (SRS), establish Git repo and branching rules.
- **Week 2 (Preprocessing)**: Implement digital signal processing, feature normalization, and baseline noise removal.
- **Week 3 (Model Training)**: Train baseline and deep learning models, cross-validate on test splits, and generate confusion matrices.
- **Week 4 (Backend API)**: Build FastAPI/Express endpoints and WebSocket channels for streaming data packets.
- **Week 5 (Frontend Core)**: Develop React UI, custom Canvas visualizer, and live telemetry connection hooks.
- **Week 6 (Explainability & Polish)**: Add feature attribution heatmaps, manual annotation tools, and PDF reporting.
- **Week 7 (System Testing)**: Conduct stress testing, measure latency bottlenecks, and fix edge-case UI errors.
- **Week 8 (Presentation Prep)**: Record demo video, finalize slide deck, rehearse viva defense, and package documentation.`;

    case 'Generate Presentation Questions':
      return `## 🎯 6 Likely Questions from Faculty Evaluators & Professors

1. **Q: Why did you choose this specific neural network architecture over standard machine learning models like Random Forest?**
   - *Ideal Answer*: "While Random Forest handles tabular features well, our data has strong temporal/spatial dependencies. The 1D-CNN extracts local translation-invariant patterns across contiguous wave windows without requiring manual heuristic feature engineering."

2. **Q: How does your system handle extreme class imbalance in real-world data?**
   - *Ideal Answer*: "Normal patterns outnumber anomalies 20-to-1. We addressed this using focal loss to penalize easy examples, stratified patient-wise train/test splits to avoid data leakage, and SMOTE over-sampling."

3. **Q: What is the end-to-end latency from data ingestion to UI display?**
   - *Ideal Answer*: "Total latency is approximately 120ms: 15ms for digital filtering, 45ms for batch GPU/CPU model inference, and 60ms for WebSocket transmission and canvas redraw."

4. **Q: How do you prevent false alarms caused by sensor detachment or motion artifact?**
   - *Ideal Answer*: "We cascaded a high-pass filter at 0.5Hz to eliminate respiratory baseline wander and a 40Hz low-pass filter to strip muscle tremor before running peak detection."

5. **Q: Is this system HIPAA/GDPR compliant?**
   - *Ideal Answer*: "Yes, all data in transit is de-identified and encrypted via TLS 1.3, with role-based access control governing clinical overrides and persistent audit logs."

6. **Q: If given another 3 months, what would you add?**
   - *Ideal Answer*: "Multi-lead spatial attention modeling, federated learning across multiple hospital clusters, and an ultra-low-power edge wearable deployment."`;

    case 'Generate Viva Questions':
      return `## 🎓 8 Tough Technical Viva Questions for Academic Defense

1. **Q: What is the Nyquist-Shannon sampling theorem and how does it apply to your signal ingestion rate?**
   - *Answer*: State that sampling frequency must be at least twice the maximum frequency component (e.g. for ECG up to 100Hz, sampling at 250–360Hz prevents aliasing).

2. **Q: What is the mathematical difference between cross-entropy loss and focal loss?**
   - *Answer*: Focal loss adds a modulating factor $(1 - p_t)^\gamma$ to standard cross-entropy to down-weight the loss assigned to easily classified examples.

3. **Q: How did you ensure your model didn't suffer from data leakage between training and testing sets?**
   - *Answer*: Emphasize that data was split **by patient ID**, never randomly by individual heartbeats across the same patient recording.

4. **Q: Explain how the Pan-Tompkins algorithm calculates R-peak derivatives.**
   - *Answer*: It utilizes bandpass filtering, 5-point differentiation, squaring function, and a moving-window integrator followed by dual thresholding.

5. **Q: Why use WebSockets instead of HTTP polling for live data telemetry?**
   - *Answer*: WebSockets maintain a persistent full-duplex TCP connection, eliminating the header overhead and connection teardown delay of repeated HTTP handshakes.

6. **Q: How does your React frontend achieve 60fps without causing browser lag?**
   - *Answer*: Using HTML5 Canvas with off-screen memory buffers and \`requestAnimationFrame\`, decoupling telemetry stream ingestion from React component re-rendering.

7. **Q: What happens if the backend server experiences a brief network partition?**
   - *Answer*: The client employs an exponential backoff reconnect loop while the backend maintains a circular buffer in Redis/memory to prevent dropped frames.

8. **Q: How is model drift monitored once deployed in production?**
   - *Answer*: By tracking the distribution of output confidence scores and logging the rate of clinician override actions over rolling 7-day windows.`;

    case 'Generate Resume Description':
      return `## 💼 Standout Resume & LinkedIn Description

### Project Summary (1-2 sentences)
> **${project.title}** | Lead Engineer (C++, Python, React)
> Engineered an end-to-end edge-to-cloud diagnostic triage platform utilizing C++ digital signal filtering and PyTorch 1D-CNNs to detect arrhythmias with 94.2% sensitivity and <150ms latency.

### High-Impact Resume Bullet Points (Google X-Y-Z Format)
- **Engineered** a high-performance C++ digital signal processing module implementing Butterworth bandpass and Pan-Tompkins QRS algorithms, reducing stream noise by 85% with sub-2ms processing times.
- **Trained & Evaluated** a 12-block 1D-CNN architecture on 100,000+ annotated beats using PyTorch and focal loss, achieving 94.2% classification accuracy across 5 AAMI heartbeat categories.
- **Constructed** a 60 FPS React 19 clinical triage dashboard with HTML5 Canvas, rendering real-time streaming telemetry and 1D Grad-CAM visual explainability overlays.
- **Built & Deployed** an asynchronous FastAPI service with WebSockets and Redis pub/sub, scaling concurrent telemetry ingestion across multiple simulated patient streams.`;

    case 'Suggest Future Scope':
      return `## 🔮 Future Scope & Commercialization Roadmap

1. **Wearable BLE Hardware Integration**:
   Directly connect to consumer smartwatches (Apple Watch, Polar H10, Garmin) via Web Bluetooth API for continuous ambulatory arrhythmia detection.

2. **Multimodal Clinical Large Language Model (VLM)**:
   Pair signal embeddings with medical LLMs to automatically draft full clinical progress notes, ICD-10 billing codes, and patient discharge summaries.

3. **Federated Learning for Cross-Hospital Privacy**:
   Allow hospitals to collaboratively train and improve diagnostic models without transferring private patient records outside their local firewalls.

4. **Clinical Trial & Regulatory Pathway**:
   Conduct formal validation against standard 12-lead Holter ground truth in preparation for FDA Class II software-as-a-medical-device (SaMD) submission.`;

    default:
      return `Analysis completed for ${actionType} on ${project.title}.`;
  }
}

export const apiService = {
  checkHealth: checkServerHealth,
  getGeminiStatus,
  generateWithGemini,
  generateIdeas: async (input: ProjectGeneratorInput): Promise<ProjectIdea[]> => {
    const res = await generateProjectIdeas(input);
    return res.ideas;
  },
  generateBlueprint: async (idea: ProjectIdea, input?: ProjectGeneratorInput): Promise<ProjectBlueprint> => {
    const res = await generateProjectBlueprint(idea, input || {
      skills: idea.recommendedTechnologies,
      interests: [idea.domain],
      domain: idea.domain,
      preferredTech: idea.recommendedTechnologies,
      difficulty: idea.difficulty,
      projectType: 'Full Stack',
      teamSize: '3 members',
      duration: idea.estimatedDuration,
    });
    return res.blueprint;
  },
  sendMentorMessage: async (
    message: string,
    projectContext?: ProjectIdea,
    blueprintContext?: ProjectBlueprint,
    history?: Array<{ role?: string; sender?: string; content?: string; text?: string }>
  ) => {
    const formattedHistory = history?.map((h) => ({
      role: h.role || (h.sender === 'user' ? 'user' : 'assistant'),
      content: h.content || h.text || '',
    }));
    return await sendMentorMessage(message, projectContext || DEMO_PROJECT_IDEAS[0], blueprintContext, formattedHistory);
  },
  runSmartAction: async (project: ProjectIdea, actionType: string, blueprintContext?: any) => {
    const res = await executeSmartAction(actionType, project, blueprintContext);
    return { markdown: res.result };
  },
};
