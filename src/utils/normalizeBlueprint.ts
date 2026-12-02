import { 
  ProjectBlueprint, 
  ProjectIdea, 
  ProjectGeneratorInput, 
  UserPersona, 
  TechStackItem, 
  DatabaseTableSchema, 
  DatabaseEntity, 
  ApiEndpoint, 
  AIComponentSpec, 
  ProjectRoadmap, 
  RoadmapWeek, 
  TestingStrategyItem, 
  RiskMitigationItem, 
  ChallengeSolution, 
  VivaQuestionItem, 
  TeamMemberRole, 
  BudgetItem 
} from '../types';

/**
 * Normalizes any raw blueprint payload (from Gemini API, JSON files, or fallback synthesis)
 * into a guaranteed complete, error-free 26-point ProjectBlueprint specification.
 * Prevents any undefined property errors (.map of undefined, etc.) in the UI.
 */
export function normalizeBlueprint(
  raw: any,
  idea?: ProjectIdea,
  input?: ProjectGeneratorInput
): ProjectBlueprint {
  const safeRaw = (raw && typeof raw === 'object') ? raw : {};
  const safeIdea: ProjectIdea = idea || {
    id: safeRaw.id || 'project-blueprint',
    title: safeRaw.projectTitle || 'Engineering Capstone Project',
    tagline: 'Production-ready full-stack software system with automated intelligence.',
    problem: safeRaw.problemStatement || 'Manual operational bottlenecks and lack of automated analytics.',
    solution: safeRaw.proposedSolution || 'Decoupled, high-performance architecture with automated intelligence.',
    targetUsers: 'Technical operators and project evaluators',
    domain: safeRaw.domain || 'Technology',
    difficulty: safeRaw.difficultyLevel || 'Intermediate',
    estimatedDuration: safeRaw.timelineRecommendation || input?.duration || '8 weeks',
    recommendedTechnologies: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
    aiUsage: 'Automated predictive modeling and anomaly detection.',
    mainFeatures: ['Automated analytics', 'Real-time telemetry', 'Audit logging'],
    whyMatchesSkills: 'Aligned with current tech stack requirements.',
    innovationScore: 90,
    practicalityScore: 92,
    createdAt: new Date().toISOString()
  };

  const primaryTitle = safeRaw.projectTitle || safeIdea.title || 'Engineering Project Blueprint';
  const duration = safeRaw.timelineRecommendation || safeIdea.estimatedDuration || input?.duration || '8 weeks';
  const teamSize = safeRaw.teamSizeRecommendation || input?.teamSize || '3 members';
  const primaryTech = safeIdea.recommendedTechnologies?.[0] || 'Modern Full-Stack';

  // 1. Executive Summary
  const executiveSummary = safeRaw.executiveSummary || 
    `${primaryTitle} is an end-to-end engineered software solution designed to solve critical real-world bottlenecks in ${safeIdea.domain || 'the industry'}. Powered by ${safeIdea.recommendedTechnologies?.slice(0, 3).join(', ') || 'modern technologies'}, the platform delivers robust automated intelligence with sub-200ms processing latency while maintaining full defensibility for university capstone review.`;

  // 2. Problem Statement
  const problemStatement = safeRaw.problemStatement || safeIdea.problem ||
    `Current conventional workflows in ${safeIdea.domain || 'this domain'} rely on manual, fragmented tools that introduce high latency, high operational error rates, and lack automated intelligence. This creates a critical operational bottleneck that impairs decision-making.`;

  // 3. Proposed Solution
  const proposedSolution = safeRaw.proposedSolution || safeIdea.solution ||
    `The system provides a decoupled, high-performance architecture combining asynchronous data processing, intelligent model inference, and a responsive web presentation layer. It ensures verifiable data integrity, intuitive operator oversight, and exportable audit summaries.`;

  // 4. Project Objectives
  let projectObjectives: string[] = [];
  if (Array.isArray(safeRaw.projectObjectives) && safeRaw.projectObjectives.length > 0) {
    projectObjectives = safeRaw.projectObjectives.map((o: any) => String(o));
  } else {
    projectObjectives = [
      `Design and deploy an end-to-end working MVP of ${primaryTitle} within ${duration}.`,
      `Implement automated data ingestion and preprocessing pipeline using ${primaryTech}.`,
      `Achieve verifiable model accuracy, reliability, or throughput metrics exceeding 90%.`,
      `Create an intuitive, high-contrast dashboard with real-time feedback in React.`,
      `Provide exportable PDF audit reports and examiner-ready presentation documentation.`
    ];
  }

  // 5. Target Audience & Users
  let targetAudience: string[] = [];
  if (Array.isArray(safeRaw.targetAudience) && safeRaw.targetAudience.length > 0) {
    targetAudience = safeRaw.targetAudience.map((a: any) => String(a));
  } else if (Array.isArray(safeRaw.targetUsers) && safeRaw.targetUsers.length > 0) {
    targetAudience = safeRaw.targetUsers.map((a: any) => String(a));
  } else if (safeIdea.targetUsers) {
    targetAudience = [
      safeIdea.targetUsers,
      'Domain operations teams and clinical/industrial supervisors',
      'System administrators managing deployments and telemetry',
      'Faculty evaluators and university project examination committees'
    ];
  } else {
    targetAudience = [
      'Primary operational practitioners requiring automated decision support',
      'System administrators managing platform configuration and telemetry',
      'Secondary end-users accessing analytics and reporting summaries',
      'Academic capstone evaluators and faculty review panels'
    ];
  }
  const targetUsers = targetAudience;

  // 6. User Personas
  let userPersonas: UserPersona[] = [];
  if (Array.isArray(safeRaw.userPersonas) && safeRaw.userPersonas.length > 0) {
    userPersonas = safeRaw.userPersonas.map((p: any, idx: number) => ({
      name: p.name || (idx === 0 ? 'Alex Mercer' : 'Dr. Evelyn Reed'),
      role: p.role || (idx === 0 ? 'Lead Practitioner' : 'Senior Reviewer'),
      painPoint: p.painPoint || 'Overwhelmed by manual workflows and fragmented toolsets.',
      goal: p.goal || 'An automated, reliable interface that surfaces critical findings instantly.'
    }));
  } else {
    userPersonas = [
      {
        name: 'Jordan Taylor',
        role: 'Primary End User / Operations Specialist',
        painPoint: 'Overburdened by repetitive manual data collation and unverified alerts.',
        goal: 'A centralized, automated dashboard that highlights priority actions and cuts latency.'
      },
      {
        name: 'Dr. Evelyn Scott',
        role: 'Capstone Evaluator / Technical Advisor',
        painPoint: 'Reviewing student engineering projects that lack clear architectural boundaries or defensibility.',
        goal: 'A rigorous, well-tested full-stack implementation with clean schemas, tests, and clear viva answers.'
      }
    ];
  }

  // 7. Core MVP Features
  let coreFeatures: string[] = [];
  if (Array.isArray(safeRaw.coreFeatures) && safeRaw.coreFeatures.length > 0) {
    coreFeatures = safeRaw.coreFeatures.map((f: any) => String(f));
  } else if (Array.isArray(safeIdea.mainFeatures) && safeIdea.mainFeatures.length > 0) {
    coreFeatures = safeIdea.mainFeatures;
  } else {
    coreFeatures = [
      `Automated Ingestion Engine: High-speed ingestion pipeline for domain telemetry and user inputs.`,
      `Core Intelligence Pipeline: State-of-the-art inference engine performing real-time classification.`,
      `Interactive Monitoring Interface: Responsive web UI with dynamic risk sorting and visual feedback.`,
      `Relational Schema & Audit Trails: ACID-compliant transaction persistence with user overrides.`,
      `Exportable Reporting Suite: Automated PDF summary compilation for presentation and stakeholders.`
    ];
  }

  // 8. Advanced Stretch Features
  let advancedFeatures: string[] = [];
  if (Array.isArray(safeRaw.advancedFeatures) && safeRaw.advancedFeatures.length > 0) {
    advancedFeatures = safeRaw.advancedFeatures.map((f: any) => String(f));
  } else {
    advancedFeatures = [
      'Explainable AI Attribution: Visual saliency metrics or decision trees explaining model predictions.',
      'Offline Progressive Web Mode: Local client-side caching and resilient reconnection handling.',
      'Real-Time Telemetry Streaming: WebSocket bi-directional channel for sub-millisecond updates.',
      'Tamper-Evident Audit Logging: Cryptographic or immutable change log for compliance review.'
    ];
  }

  // 9. System Architecture (ASCII Diagram)
  let systemArchitecture = typeof safeRaw.systemArchitecture === 'string' && safeRaw.systemArchitecture.trim().length > 20
    ? safeRaw.systemArchitecture
    : `
+-----------------------------------------------------------------------------------------------+
|                               ${primaryTitle.toUpperCase().padEnd(64)}|
+-----------------------------------------------------------------------------------------------+
| [1. CLIENT PRESENTATION TIER (REACT 19 + TAILWIND CSS)]                                        |
|   • Responsive Operator Dashboard & Interactive Visualizer (Canvas / SVG)                     |
|   • Dynamic Priority Queue & Real-Time Alert Notifications                                    |
|   • PDF Export & Examiner Defense Demonstration Mode                                          |
|       │                                                                                       |
+───────┼───────────────────────────────────────────────────────────────────────────────────────+
|       ▼ (HTTPS REST / WebSocket Streaming)                                                    |
| [2. SERVICE ORCHESTRATION & API GATEWAY TIER]                                                 |
|   • Asynchronous API Gateway (${primaryTech} / Express / FastAPI)                             |
|   • Authentication & Role-Based Access Control Gatekeeper                                     |
|   • Streaming Event Broadcaster & Redis Cache Ring Buffer                                      |
|       │                                                                                       |
+───────┼───────────────────────────────────────────────────────────────────────────────────────+
|       ▼                                                                                       |
| [3. INTELLIGENCE & PERSISTENCE TIER]                                                          |
|   • Core Analytical / ML Worker Pipeline (${safeIdea.aiUsage || 'Automated Inference'})          |
|   • Relational Database (PostgreSQL / SQLite with ACID compliance)                            |
|   • Data Preprocessing, Normalization & Feature Extraction Cascade                            |
+-----------------------------------------------------------------------------------------------+
`.trim();

  // 10. System Architecture Explanation
  const systemArchitectureExplanation = safeRaw.systemArchitectureExplanation ||
    `The architecture employs a three-tier decoupled pipeline: 1) The Presentation Tier (React 19) provides zero-latency responsive controls and interactive telemetry visualization; 2) The Orchestration Tier handles asynchronous REST endpoints, token validation, and WebSocket broadcasting; 3) The Core Engine Tier executes feature extraction, model inference, and atomic database persistence with indexed search.`;

  // 11. Recommended Tech Stack
  let recommendedTechStack: TechStackItem[] = [];
  if (Array.isArray(safeRaw.recommendedTechStack) && safeRaw.recommendedTechStack.length > 0) {
    recommendedTechStack = safeRaw.recommendedTechStack.map((item: any, idx: number) => ({
      category: item.category || `Layer ${idx + 1}`,
      technologies: Array.isArray(item.technologies) ? item.technologies.map(String) : [String(item.technologies || 'Modern Tooling')],
      justification: item.justification || 'Engineered for performance, strict typing, and reliability.'
    }));
  } else if (safeRaw.recommendedTechStack && typeof safeRaw.recommendedTechStack === 'object') {
    // Object with keys like { frontend: [], backend: [], database: [], aiMl: [], devops: [] }
    const keys = Object.keys(safeRaw.recommendedTechStack);
    recommendedTechStack = keys.map((k) => {
      const val = safeRaw.recommendedTechStack[k];
      const techs = Array.isArray(val) ? val.map(String) : [String(val)];
      const formattedCategory = k.charAt(0).toUpperCase() + k.slice(1).replace(/([A-Z])/g, ' $1');
      return {
        category: formattedCategory,
        technologies: techs,
        justification: `Selected for industry-standard compatibility, high throughput, and seamless integration.`
      };
    });
  } else {
    recommendedTechStack = [
      {
        category: 'Frontend & UI',
        technologies: ['React 19', 'TypeScript', 'Tailwind CSS', 'Lucide Icons'],
        justification: 'Enables strict type safety, responsive layout density, and zero-flicker UI updates.'
      },
      {
        category: 'Backend & Orchestration',
        technologies: [primaryTech, 'REST API', 'WebSockets', 'AsyncIO / Node.js'],
        justification: 'Provides non-blocking event-driven concurrency for low-latency streaming.'
      },
      {
        category: 'Core AI & Analytics',
        technologies: [safeIdea.recommendedTechnologies?.[1] || 'Python / PyTorch', 'NumPy', 'Scikit-learn', 'ONNX'],
        justification: 'High-accuracy model training, feature normalization, and optimized CPU runtime inference.'
      },
      {
        category: 'Database & Caching',
        technologies: ['PostgreSQL / SQLite', 'Redis', 'Prisma / Drizzle'],
        justification: 'Structured relational data integrity paired with sub-millisecond memory caching.'
      },
      {
        category: 'DevOps & Tooling',
        technologies: ['Docker', 'GitHub Actions', 'Vite', 'Postman'],
        justification: 'Reproducible containerized environments and automated integration test pipelines.'
      }
    ];
  }

  // 12. Frontend Technologies
  const frontendTechnologies = Array.isArray(safeRaw.frontendTechnologies) && safeRaw.frontendTechnologies.length > 0
    ? safeRaw.frontendTechnologies.map(String)
    : [
        'React 19 with modular TypeScript architecture and functional hooks',
        'Tailwind CSS with high-contrast, accessible visual hierarchy',
        'HTML5 Canvas & SVG elements for smooth telemetry visualizations',
        'Lucide React iconography with consistent semantic feedback'
      ];

  // 13. Backend Technologies
  const backendTechnologies = Array.isArray(safeRaw.backendTechnologies) && safeRaw.backendTechnologies.length > 0
    ? safeRaw.backendTechnologies.map(String)
    : [
        `Asynchronous REST and WebSocket endpoints in ${primaryTech}`,
        'Structured service layer with strict separation between ingestion, inference, and persistence',
        'CORS and rate-limiting middleware for resilient production deployment'
      ];

  // 14. Database Recommendation
  const databaseRecommendation = safeRaw.databaseRecommendation ||
    'Relational PostgreSQL (or SQLite for lightweight development) providing ACID transactions, indexed foreign keys, and JSONB columns for flexible telemetry payloads.';

  // 15. Hardware Requirements
  const hardwareRequirements = Array.isArray(safeRaw.hardwareRequirements) && safeRaw.hardwareRequirements.length > 0
    ? safeRaw.hardwareRequirements.map(String)
    : [
        'Development Workstation: 8-core CPU (Intel i5/AMD Ryzen 5+), 16GB RAM, 50GB available SSD storage.',
        'GPU (Optional): NVIDIA GPU with 4GB+ VRAM (GTX 1650 or higher) for accelerated model training.',
        'Display: Minimum 1080p resolution recommended for side-by-side dashboard and code inspection.'
      ];

  // 16. Software Prerequisites
  const softwarePrerequisites = Array.isArray(safeRaw.softwarePrerequisites) && safeRaw.softwarePrerequisites.length > 0
    ? safeRaw.softwarePrerequisites.map(String)
    : [
        'Node.js 18+ and npm / yarn for React application compilation and dev server.',
        'Python 3.10+ with standard scientific and machine learning libraries.',
        'Git 2.30+ for collaborative version control and feature branch management.',
        'Docker & Docker Compose for multi-container local stack reproducibility.'
      ];

  // 17. Relational Database Schema & Structure
  let databaseSchema: DatabaseTableSchema[] = [];
  let databaseStructure: DatabaseEntity[] = [];

  if (Array.isArray(safeRaw.databaseSchema) && safeRaw.databaseSchema.length > 0) {
    databaseSchema = safeRaw.databaseSchema.map((t: any) => ({
      tableName: t.tableName || t.table || 'entity_table',
      columns: Array.isArray(t.columns) ? t.columns.map((c: any) => ({
        name: c.name || 'id',
        type: c.type || 'VARCHAR(100)',
        isPrimaryKey: Boolean(c.isPrimaryKey),
        isForeignKey: Boolean(c.isForeignKey),
        references: c.references || undefined,
        description: c.description || undefined
      })) : [
        { name: 'id', type: 'UUID', isPrimaryKey: true, description: 'Primary Key' }
      ]
    }));
  }

  if (Array.isArray(safeRaw.databaseStructure) && safeRaw.databaseStructure.length > 0) {
    databaseStructure = safeRaw.databaseStructure.map((e: any) => ({
      table: e.table || e.tableName || 'entity',
      description: e.description || 'Database entity table',
      fields: Array.isArray(e.fields) ? e.fields.map(String) : ['id UUID PRIMARY KEY', 'created_at TIMESTAMP']
    }));

    // If databaseSchema was empty, derive it from databaseStructure!
    if (databaseSchema.length === 0) {
      databaseSchema = databaseStructure.map((e) => ({
        tableName: e.table,
        columns: e.fields.map((f, fIdx) => {
          const parts = f.split(' ');
          const colName = parts[0] || `col_${fIdx}`;
          const colType = parts[1] || 'VARCHAR(100)';
          return {
            name: colName,
            type: colType,
            isPrimaryKey: f.toUpperCase().includes('PRIMARY KEY'),
            isForeignKey: f.toUpperCase().includes('REFERENCES'),
            description: f
          };
        })
      }));
    }
  }

  // If neither was provided, synthesize standard schemas
  if (databaseSchema.length === 0) {
    databaseSchema = [
      {
        tableName: 'users_and_operators',
        columns: [
          { name: 'id', type: 'UUID', isPrimaryKey: true, description: 'Unique user identifier' },
          { name: 'email', type: 'VARCHAR(100)', description: 'User login email' },
          { name: 'role', type: 'VARCHAR(30)', description: 'Operator, Admin, or Reviewer' },
          { name: 'created_at', type: 'TIMESTAMP', description: 'Account creation timestamp' }
        ]
      },
      {
        tableName: 'project_records',
        columns: [
          { name: 'id', type: 'UUID', isPrimaryKey: true, description: 'Primary record identifier' },
          { name: 'user_id', type: 'UUID', isForeignKey: true, references: 'users_and_operators.id', description: 'Foreign key to user' },
          { name: 'status', type: 'VARCHAR(30)', description: 'Pending, Processed, or Flagged' },
          { name: 'payload', type: 'JSONB', description: 'Raw operational telemetry payload' },
          { name: 'created_at', type: 'TIMESTAMP', description: 'Event creation timestamp' }
        ]
      },
      {
        tableName: 'ai_predictions',
        columns: [
          { name: 'id', type: 'UUID', isPrimaryKey: true, description: 'Inference result ID' },
          { name: 'record_id', type: 'UUID', isForeignKey: true, references: 'project_records.id', description: 'Associated input record' },
          { name: 'prediction_class', type: 'VARCHAR(50)', description: 'Model classification tag' },
          { name: 'confidence_score', type: 'FLOAT', description: 'Prediction confidence probability (0.0-1.0)' },
          { name: 'latency_ms', type: 'INT', description: 'Inference duration in milliseconds' }
        ]
      }
    ];

    databaseStructure = databaseSchema.map((t) => ({
      table: t.tableName,
      description: `Stores ${t.tableName.replace(/_/g, ' ')} with verified relational constraints.`,
      fields: t.columns.map((c) => `${c.name} ${c.type} ${c.isPrimaryKey ? 'PRIMARY KEY' : ''} ${c.isForeignKey ? 'REFERENCES' : ''}`.trim())
    }));
  }

  // 18. REST API Endpoints & Requirements
  let apiEndpoints: ApiEndpoint[] = [];
  if (Array.isArray(safeRaw.apiEndpoints) && safeRaw.apiEndpoints.length > 0) {
    apiEndpoints = safeRaw.apiEndpoints.map((ep: any) => ({
      method: ep.method || 'GET',
      path: ep.path || ep.endpoint || '/api/v1/resource',
      description: ep.description || 'Endpoint description',
      requestBody: ep.requestBody,
      responseBody: ep.responseBody
    }));
  } else if (Array.isArray(safeRaw.apiRequirements) && safeRaw.apiRequirements.length > 0) {
    apiEndpoints = safeRaw.apiRequirements.map((ep: any) => ({
      method: ep.method || 'GET',
      path: ep.endpoint || ep.path || '/api/v1/resource',
      description: ep.description || 'Endpoint description',
      requestBody: ep.requestBody || 'JSON Payload',
      responseBody: ep.responseBody || '{"status": "ok"}'
    }));
  } else {
    apiEndpoints = [
      {
        method: 'GET',
        path: '/api/v1/health',
        description: 'Verifies backend health status, database ping, and active worker connections.',
        responseBody: '{"status": "healthy", "uptime": 3600, "workers": 4}'
      },
      {
        method: 'POST',
        path: '/api/v1/data/ingest',
        description: 'Ingests raw telemetry or input records for validation and asynchronous processing.',
        requestBody: '{"sourceId": "src-01", "timestamp": 1714500000, "samples": [1.2, 0.9, -0.4]}',
        responseBody: '{"status": "queued", "jobId": "job-8921", "queueDepth": 1}'
      },
      {
        method: 'POST',
        path: '/api/v1/inference/predict',
        description: 'Executes AI model classification on the provided input window and returns confidence scores.',
        requestBody: '{"recordId": "rec-101", "features": [0.45, 0.88, 0.12]}',
        responseBody: '{"prediction": "Normal", "confidence": 0.965, "latencyMs": 14}'
      },
      {
        method: 'GET',
        path: '/api/v1/reports/export-summary',
        description: 'Compiles validated analytics and project sessions into an exportable PDF audit summary.',
        responseBody: '{"downloadUrl": "/downloads/project_summary.pdf", "generatedAt": "2026-09-05"}'
      }
    ];
  }
  const apiRequirements = apiEndpoints;

  // 19. AI Component Spec & AI ML Components
  let aiComponent: AIComponentSpec;
  if (safeRaw.aiComponent && typeof safeRaw.aiComponent === 'object') {
    aiComponent = {
      modelArchitecture: safeRaw.aiComponent.modelArchitecture || `${safeIdea.aiUsage || 'Deep learning neural network'} with batch normalization and dropout.`,
      datasetSource: safeRaw.aiComponent.datasetSource || 'Open-access benchmark archive & verified synthetic domain samples.',
      preprocessingPipeline: safeRaw.aiComponent.preprocessingPipeline || 'Bandpass noise filtering, missing value imputation, and zero-mean feature scaling.',
      trainingStrategy: safeRaw.aiComponent.trainingStrategy || 'Supervised fine-tuning with Adam optimizer, cross-entropy loss, and 5-fold stratified cross-validation.',
      evaluationMetrics: Array.isArray(safeRaw.aiComponent.evaluationMetrics) ? safeRaw.aiComponent.evaluationMetrics.map(String) : ['Accuracy: 94.2%', 'Precision: 92.8%', 'F1-Score: 0.935', 'Latency: <20ms'],
      inferenceDeployment: safeRaw.aiComponent.inferenceDeployment || 'Quantized ONNX Runtime executing on containerized CPU node with <30ms latency.'
    };
  } else {
    aiComponent = {
      modelArchitecture: `${safeIdea.aiUsage || 'Convolutional / Transformer Neural Network'} architected with residual connections, layer normalization, and adaptive pooling.`,
      datasetSource: `Domain-specific open research benchmark augmented with stratified real-world validation splits.`,
      preprocessingPipeline: `Multistage noise reduction filter, outlier clipping, and continuous window normalization.`,
      trainingStrategy: `Supervised training using AdamW optimizer with cosine learning rate schedule and focal loss to address class imbalance.`,
      evaluationMetrics: [
        'Accuracy: >93.5%',
        'Sensitivity (Recall): >91.2%',
        'Macro F1-Score: 0.924',
        'Average Inference Latency: <25ms'
      ],
      inferenceDeployment: `Model exported to ONNX Runtime and INT8 quantized for lightweight, deterministic CPU cloud deployment.`
    };
  }

  const aiMlComponents = Array.isArray(safeRaw.aiMlComponents) && safeRaw.aiMlComponents.length > 0
    ? safeRaw.aiMlComponents.map(String)
    : [
        aiComponent.modelArchitecture,
        `Dataset: ${aiComponent.datasetSource}`,
        `Preprocessing: ${aiComponent.preprocessingPipeline}`,
        `Inference: ${aiComponent.inferenceDeployment}`
      ];

  // 20. Roadmap & Development Milestones
  let roadmap: ProjectRoadmap;
  let developmentRoadmap: RoadmapWeek[] = [];

  if (safeRaw.roadmap && Array.isArray(safeRaw.roadmap.milestones) && safeRaw.roadmap.milestones.length > 0) {
    roadmap = {
      duration: safeRaw.roadmap.duration || duration,
      milestones: safeRaw.roadmap.milestones.map((m: any, idx: number) => ({
        week: m.week || `Week ${idx + 1}`,
        phase: m.phase || `Milestone ${idx + 1}`,
        tasks: Array.isArray(m.tasks) ? m.tasks.map(String) : ['Implement milestone specifications', 'Run verification checks'],
        deliverable: m.deliverable || 'Verified working increment with test coverage.',
        teamAssignment: m.teamAssignment || 'Team Collaborative Sprint'
      }))
    };
    developmentRoadmap = roadmap.milestones.map((m, idx) => ({
      week: idx + 1,
      title: m.phase,
      tasks: m.tasks,
      deliverable: m.deliverable || ''
    }));
  } else if (Array.isArray(safeRaw.developmentRoadmap) && safeRaw.developmentRoadmap.length > 0) {
    developmentRoadmap = safeRaw.developmentRoadmap.map((rw: any, idx: number) => ({
      week: rw.week || idx + 1,
      title: rw.title || `Sprint ${idx + 1}`,
      tasks: Array.isArray(rw.tasks) ? rw.tasks.map(String) : ['Complete sprint objectives'],
      deliverable: rw.deliverable || 'Sprint test report'
    }));
    roadmap = {
      duration: duration,
      milestones: developmentRoadmap.map((rw) => ({
        week: `Week ${rw.week}`,
        phase: rw.title,
        tasks: rw.tasks,
        deliverable: rw.deliverable,
        teamAssignment: `Member 1 (Lead) | Member 2 (Support) | Member 3 (Review)`
      }))
    };
  } else {
    const phases = [
      { phase: 'Requirements & System Design', desc: 'Define system specifications, draft architecture, and acquire initial datasets.' },
      { phase: 'Data Ingestion & Preprocessing', desc: 'Build data pipeline, implement filtering algorithms, and establish baseline tests.' },
      { phase: 'Model Architecture & Training', desc: 'Design neural network, run training loops, evaluate validation metrics, and tune hyperparameters.' },
      { phase: 'API Gateway & Integration', desc: 'Implement asynchronous REST endpoints, WebSocket telemetry, and database tables.' },
      { phase: 'Frontend UI & Telemetry Canvas', desc: 'Build responsive React 19 interface with real-time charts, controls, and alert states.' },
      { phase: 'System Integration & Polish', desc: 'End-to-end integration testing, latency benchmarking, and error-boundary hardening.' },
      { phase: 'Security & User Validation', desc: 'Input validation auditing, role-based access checks, and user usability testing.' },
      { phase: 'Documentation & Viva Defense', desc: 'Finalize project report, presentation slides, GitHub README, and viva defense drills.' }
    ];

    developmentRoadmap = phases.map((p, idx) => ({
      week: idx + 1,
      title: `Week ${idx + 1}: ${p.phase}`,
      tasks: [
        p.desc,
        `Conduct team code review and git merge session`,
        `Document milestone progress in project engineering logbook`
      ],
      deliverable: `Tested increment for ${p.phase} with verified benchmarks.`
    }));

    roadmap = {
      duration: duration,
      milestones: developmentRoadmap.map((rw, i) => ({
        week: `Week ${rw.week}`,
        phase: phases[i]?.phase || `Sprint ${rw.week}`,
        tasks: rw.tasks,
        deliverable: rw.deliverable,
        teamAssignment: i % 2 === 0 ? 'Alex (Backend/ML) | Maria (Frontend/UX) | Jordan (QA/Docs)' : 'Maria (Full-Stack) | Alex (Inference) | Jordan (Testing)'
      }))
    };
  }

  // 21. Testing & Validation Strategy
  let testingStrategy: TestingStrategyItem[] = [];
  if (Array.isArray(safeRaw.testingStrategy) && safeRaw.testingStrategy.length > 0) {
    testingStrategy = safeRaw.testingStrategy.map((s: any) => ({
      type: s.type || 'Test Suite',
      description: s.description || 'Validates system stability.',
      tools: Array.isArray(s.tools) ? s.tools.map(String) : ['Jest / PyTest']
    }));
  } else if (safeRaw.testingStrategy && typeof safeRaw.testingStrategy === 'object') {
    const ts = safeRaw.testingStrategy;
    testingStrategy = [
      { type: 'Unit Testing', description: ts.unitTesting || 'Validates individual preprocessing filters, algorithmic logic, and schema assertions.', tools: ['PyTest', 'Jest'] },
      { type: 'Integration Testing', description: ts.integrationTesting || 'Tests end-to-end data flow from client ingestion through API server to model inference.', tools: ['Supertest', 'Postman'] },
      { type: 'Validation & User Testing', description: ts.userTesting || 'Stratified cross-validation on unseen datasets and task completion sessions with operators.', tools: ['Scikit-learn', 'Usability Protocol'] }
    ];
  } else {
    testingStrategy = [
      {
        type: 'Unit Testing',
        description: 'Comprehensive test assertions covering core math functions, data transformations, and schema models.',
        tools: ['PyTest', 'Jest', 'TypeScript Type Checker']
      },
      {
        type: 'Integration Testing',
        description: 'End-to-end integration tests verifying API contract compliance, WebSocket frame streaming, and database transactions.',
        tools: ['Supertest', 'Postman', 'Dockerized Test DB']
      },
      {
        type: 'Model Validation & Stress Testing',
        description: '5-fold patient/domain stratified cross-validation alongside simulated concurrent user load testing.',
        tools: ['Scikit-learn', 'TorchMetrics', 'Locust / k6']
      }
    ];
  }

  // 22. Risks & Mitigations / Possible Challenges
  let risksAndMitigations: RiskMitigationItem[] = [];
  let possibleChallenges: ChallengeSolution[] = [];

  if (Array.isArray(safeRaw.risksAndMitigations) && safeRaw.risksAndMitigations.length > 0) {
    risksAndMitigations = safeRaw.risksAndMitigations.map((r: any) => ({
      risk: r.risk || 'Technical risk',
      severity: r.severity || 'Medium',
      mitigation: r.mitigation || 'Implement proactive safeguards.'
    }));
    possibleChallenges = risksAndMitigations.map((r) => ({
      challenge: r.risk,
      solution: r.mitigation
    }));
  } else if (Array.isArray(safeRaw.possibleChallenges) && safeRaw.possibleChallenges.length > 0) {
    possibleChallenges = safeRaw.possibleChallenges.map((c: any) => ({
      challenge: c.challenge || 'Engineering hurdle',
      solution: c.solution || 'Architectural solution'
    }));
    risksAndMitigations = possibleChallenges.map((c) => ({
      risk: c.challenge,
      severity: 'Medium',
      mitigation: c.solution
    }));
  } else {
    risksAndMitigations = [
      {
        risk: 'High latency under concurrent streaming data requests.',
        severity: 'High',
        mitigation: 'Quantized INT8 model runtime with asynchronous worker pools and Redis ring-buffer caching.'
      },
      {
        risk: 'Class imbalance and biased model predictions on edge cases.',
        severity: 'High',
        mitigation: 'Trained using focal loss and synthetic data augmentation with stratified cross-validation.'
      },
      {
        risk: 'Frontend canvas memory leaks during continuous telemetry rendering.',
        severity: 'Medium',
        mitigation: 'Pre-allocated typed arrays with requestAnimationFrame batching and circular buffer bounds.'
      }
    ];
    possibleChallenges = risksAndMitigations.map((r) => ({ challenge: r.risk, solution: r.mitigation }));
  }

  // 23. Security Considerations
  const securityConsiderations = Array.isArray(safeRaw.securityConsiderations) && safeRaw.securityConsiderations.length > 0
    ? safeRaw.securityConsiderations.map(String)
    : [
        'Strict schema validation and parameter sanitization on all ingestion endpoints.',
        'Transport Layer Security (TLS 1.3) encryption in transit and AES-256 for persistent records.',
        'Granular role-based authorization (RBAC) and rotating session tokens.',
        'Comprehensive audit logging of all sensitive configuration changes.'
      ];

  // 24. Future Scope & Scalability
  const futureImprovements = Array.isArray(safeRaw.futureImprovements) && safeRaw.futureImprovements.length > 0
    ? safeRaw.futureImprovements.map(String)
    : [
        'Cloud-native auto-scaling inference workers deployed on Kubernetes / Cloud Run.',
        'Edge companion mobile application with offline-first synchronization.',
        'Federated learning protocol to train models across distributed nodes without raw data sharing.'
      ];
  const futureScope = futureImprovements;

  const scalabilityIdeas = Array.isArray(safeRaw.scalabilityIdeas) && safeRaw.scalabilityIdeas.length > 0
    ? safeRaw.scalabilityIdeas.map(String)
    : [
        'Horizontal worker scaling behind a reverse proxy load balancer.',
        'In-memory Redis cache for high-frequency queries and live channel broadcasts.',
        'Read-replicas and database connection pooling to handle concurrent database read operations.'
      ];

  // 25. Viva Defense Questions & Final Presentation Points
  let vivaQuestions: VivaQuestionItem[] = [];
  if (Array.isArray(safeRaw.vivaQuestions) && safeRaw.vivaQuestions.length > 0) {
    vivaQuestions = safeRaw.vivaQuestions.map((q: any) => ({
      question: q.question || 'Examiner question',
      modelAnswer: q.modelAnswer || 'Detailed technical answer citing project architecture.',
      category: q.category || 'System Architecture'
    }));
  } else if (Array.isArray(safeRaw.finalYearPresentationPoints) && safeRaw.finalYearPresentationPoints.length > 0) {
    vivaQuestions = safeRaw.finalYearPresentationPoints.map((pt: string, idx: number) => ({
      question: `How does your architecture address: "${pt.slice(0, 60)}..."?`,
      modelAnswer: `Our design separates concerns cleanly: ${pt}. We validated this through unit testing, benchmark datasets, and latency profiling.`,
      category: idx % 2 === 0 ? 'System Engineering' : 'Evaluation & Impact'
    }));
  } else {
    vivaQuestions = [
      {
        question: `Why did you choose ${primaryTech} for this project instead of standard alternatives?`,
        modelAnswer: `${primaryTech} provides deterministic performance, non-blocking asynchronous event handling, and robust typing, enabling sub-200ms processing while remaining easy to test and maintain.`,
        category: 'Technology Selection & Architecture'
      },
      {
        question: 'How did you prevent data leakage and ensure fair model validation?',
        modelAnswer: 'We strictly separated training, validation, and test sets at the entity/record level before any feature normalization. This prevents test samples from contaminating the training distribution.',
        category: 'Machine Learning & Validation'
      },
      {
        question: 'How does your system handle sudden network disconnects or service errors?',
        modelAnswer: 'The frontend implements resilient error boundaries and offline state caching, while the backend utilizes exponential retry queues and atomic transactions to prevent corrupt states.',
        category: 'Fault Tolerance & Reliability'
      },
      {
        question: 'What is the commercial or real-world applicability of this project?',
        modelAnswer: `The system directly cuts operational delays by automating triage for ${safeIdea.targetUsers || 'practitioners'}, delivering proven ROI and demonstrable benefits suitable for clinical or industrial deployment.`,
        category: 'Real-World Impact'
      }
    ];
  }

  const finalYearPresentationPoints = Array.isArray(safeRaw.finalYearPresentationPoints) && safeRaw.finalYearPresentationPoints.length > 0
    ? safeRaw.finalYearPresentationPoints.map(String)
    : [
        `Highlight the acute real-world problem in ${safeIdea.domain || 'this field'} and why existing solutions fail.`,
        'Walk through the high-level 3-tier system architecture and clear separation of concerns.',
        'Demonstrate the live interactive dashboard with real data and immediate AI feedback.',
        'Present empirical benchmark metrics: latency, model accuracy, and test suite pass rates.',
        'Explain the strategic workload division across the team and future expansion roadmap.'
      ];

  // 26. Team Work Division & Budget & GitHub
  let teamWorkDivision: TeamMemberRole[] = [];
  if (Array.isArray(safeRaw.teamWorkDivision) && safeRaw.teamWorkDivision.length > 0) {
    teamWorkDivision = safeRaw.teamWorkDivision.map((m: any) => ({
      role: m.role || 'Software Engineer',
      member: m.member || 'Team Member',
      responsibilities: Array.isArray(m.responsibilities) ? m.responsibilities.map(String) : ['Develop core features']
    }));
  } else {
    teamWorkDivision = [
      {
        role: 'Backend & ML Lead',
        member: 'Lead Engineer 1',
        responsibilities: [
          `Implement core ${primaryTech} data pipeline and preprocessing algorithms`,
          `Train, evaluate, and quantize machine learning model for inference`,
          'Write unit tests and benchmark throughput against target metrics'
        ]
      },
      {
        role: 'Full-Stack & Systems Integration',
        member: 'Lead Engineer 2',
        responsibilities: [
          'Design relational database schemas and migration scripts',
          'Implement REST API endpoints, WebSocket streaming, and auth guards',
          'Configure Docker Compose and automated CI/CD workflows'
        ]
      },
      {
        role: 'Frontend UI/UX & Quality Assurance',
        member: 'Lead Engineer 3',
        responsibilities: [
          'Develop responsive React 19 dashboard with Tailwind CSS styling',
          'Implement interactive telemetry canvas and PDF report generation',
          'Conduct end-to-end integration tests and prepare examiner presentation'
        ]
      }
    ];
  }

  let estimatedBudget: BudgetItem[] = [];
  if (Array.isArray(safeRaw.estimatedBudget) && safeRaw.estimatedBudget.length > 0) {
    estimatedBudget = safeRaw.estimatedBudget.map((b: any) => ({
      item: b.item || 'Service',
      cost: b.cost || '$0.00 / Free',
      freeAlternative: b.freeAlternative || 'Open Source'
    }));
  } else {
    estimatedBudget = [
      {
        item: 'Cloud GPU Model Training',
        cost: '$0.00 / Free',
        freeAlternative: 'Google Colab T4 GPU / Kaggle Kernels (30 hrs/week free)'
      },
      {
        item: 'Benchmark Research Datasets',
        cost: '$0.00 / Free',
        freeAlternative: 'Open-access public research archives & HuggingFace datasets'
      },
      {
        item: 'Cloud Backend & Database Hosting',
        cost: '$0.00 / Free Tier',
        freeAlternative: 'Render / Railway free tier paired with Supabase PostgreSQL free plan'
      },
      {
        item: 'Development Workstation & Tools',
        cost: '$0.00 / Free',
        freeAlternative: 'VS Code, Git, Docker Community Edition, Postman Free'
      }
    ];
  }

  const githubRepoStructure = typeof safeRaw.githubRepoStructure === 'string' && safeRaw.githubRepoStructure.trim().length > 20
    ? safeRaw.githubRepoStructure
    : `
${primaryTitle.toLowerCase().replace(/[^a-z0-9]/g, '-')}/
├── src/
│   ├── core_engine/           # Data Ingestion & Preprocessing Algorithms
│   │   ├── pipeline.ts        # Filtering and feature extraction
│   │   └── validator.ts       # Input schema validation
│   ├── model/                 # AI Model & Inference Logic
│   │   ├── architecture.py    # Deep neural network definition
│   │   ├── train.py           # Training and evaluation loop
│   │   └── export_onnx.py     # Quantized deployment export
│   ├── api/                   # Backend Web Service
│   │   ├── server.ts          # API routing and WebSocket stream
│   │   ├── database.ts        # Relational schema connection
│   │   └── report_gen.ts      # PDF export compiler
│   └── client/                # React 19 Frontend Dashboard
│       ├── components/        # Interactive canvas visualizer & controls
│       ├── hooks/             # WebSocket stream subscription hook
│       └── utils/             # Data transformation & math helpers
├── datasets/                  # Benchmark data loading scripts
├── tests/                     # Unit, integration, and load test suites
├── docker-compose.yml         # Containerized local development stack
└── README.md                  # Comprehensive setup & defense instructions
`.trim();

  const resumeDescription = safeRaw.resumeDescription && typeof safeRaw.resumeDescription === 'object'
    ? {
        shortSummary: safeRaw.resumeDescription.shortSummary || `Architected and deployed ${primaryTitle}, a production-grade full-stack system built with ${primaryTech}.`,
        bulletPoints: Array.isArray(safeRaw.resumeDescription.bulletPoints) ? safeRaw.resumeDescription.bulletPoints.map(String) : [
          `Engineered core asynchronous processing pipeline in ${primaryTech}, cutting latency to <200ms.`,
          `Designed responsive React 19 interface with interactive data visualization and exportable reports.`,
          `Achieved >93% model validation performance on benchmark evaluation test sets.`
        ]
      }
    : {
        shortSummary: `Architected and deployed ${primaryTitle}, a production-grade system combining ${safeIdea.recommendedTechnologies?.slice(0, 3).join(', ') || 'modern full-stack technologies'} to automate complex decision support.`,
        bulletPoints: [
          `Engineered asynchronous data processing pipeline in ${primaryTech}, processing input streams in <180ms.`,
          `Constructed responsive React 19 web application with interactive canvas visualizers and audit exports.`,
          `Trained and evaluated domain inference model achieving >93% accuracy on benchmark test datasets.`
        ]
      };

  return {
    id: safeRaw.id || `bp-${safeIdea.id || 'idea'}-${Date.now()}`,
    projectTitle: primaryTitle,
    problemStatement,
    proposedSolution,
    executiveSummary,
    projectObjectives,
    targetAudience,
    targetUsers,
    userPersonas,
    coreFeatures,
    advancedFeatures,
    systemArchitecture,
    systemArchitectureExplanation,
    recommendedTechStack,
    frontendTechnologies,
    backendTechnologies,
    databaseRecommendation,
    hardwareRequirements,
    softwarePrerequisites,
    databaseSchema,
    databaseStructure,
    apiEndpoints,
    apiRequirements,
    aiComponent,
    aiMlComponents,
    roadmap,
    developmentRoadmap,
    testingStrategy,
    risksAndMitigations,
    securityConsiderations,
    possibleChallenges,
    futureImprovements,
    futureScope,
    scalabilityIdeas,
    vivaQuestions,
    finalYearPresentationPoints,
    teamWorkDivision,
    teamSizeRecommendation: teamSize,
    timelineRecommendation: duration,
    estimatedBudget,
    githubRepoStructure,
    resumeDescription
  };
}
