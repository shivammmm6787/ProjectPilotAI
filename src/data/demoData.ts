import { ProjectGeneratorInput, ProjectIdea, ProjectBlueprint } from '../types';

export const DEFAULT_SAMPLE_INPUT: ProjectGeneratorInput = {
  name: 'Alex Chen',
  skills: ['C++', 'Python', 'React'],
  interests: ['AI', 'Healthcare'],
  domain: 'Healthcare',
  preferredTech: ['Python', 'React', 'FastAPI', 'PyTorch'],
  difficulty: 'Intermediate',
  projectType: 'AI/ML',
  teamSize: '3 members',
  duration: '8 weeks',
  notes: 'Interested in real-time inference or edge processing with modern intuitive web dashboard.'
};

export const DEMO_PROJECT_IDEAS: ProjectIdea[] = [
  {
    id: 'idea-1-vitalpulse',
    title: 'PulseSense AI — Real-Time Cardiac Arrhythmia Screener & Clinical Triage',
    tagline: 'High-speed ECG signal anomaly detection combining C++ edge filtering with React clinical triage dashboards',
    problem: 'Primary care clinics lack rapid, automated tools to triage 12-lead and single-lead ECG telemetry, leading to critical delays in detecting paroxysmal arrhythmias and ischemic episodes.',
    solution: 'An end-to-end edge-to-cloud diagnostic workflow where C++ executes low-latency digital Butterworth signal filtering and QRS wavelet extraction, feeding a Python 1D-CNN model wrapped in a high-density React clinical monitor.',
    targetUsers: 'Cardiology residents, emergency triage nurses, and telemedicine health workers.',
    difficulty: 'Intermediate',
    estimatedDuration: '8 weeks',
    recommendedTechnologies: ['Python', 'C++', 'React', 'FastAPI', 'PyTorch', 'Tailwind CSS', 'WebSockets'],
    aiUsage: '1D Convolutional Neural Network (1D-CNN) trained on MIT-BIH Arrhythmia benchmark with explainable saliency heatmaps highlighting abnormal waveform segments.',
    mainFeatures: [
      'Raw ECG signal ingestion & digital bandpass filtration via optimized C++ engine',
      'Real-time arrhythmia classification (Normal, PVC, AFib, Bradycardia, Tachycardia)',
      'Clinical urgency triage dashboard with severity scoring and real-time alerts',
      'Interactive waveform playback with zoomable lead visualization and anomaly bounding boxes',
      'Automated PDF clinical summary generator for immediate cardiology referral'
    ],
    whyMatchesSkills: 'Leverages C++ for high-performance DSP (Digital Signal Processing) filtering, Python for the deep learning inference pipeline, and React for the interactive live streaming clinical dashboard.',
    innovationScore: 94,
    practicalityScore: 96,
    domain: 'Healthcare',
    createdAt: new Date().toISOString()
  },
  {
    id: 'idea-2-neurorehab',
    title: 'NeuroRehab VR & Edge Tracker — Post-Stroke Physical Therapy Monitor',
    tagline: 'Precision joint angle tracking with C++ computer vision and adaptive exercise difficulty algorithms',
    problem: 'Stroke survivors often experience plateaued motor recovery due to unmonitored home physical therapy sessions where compensation movements go uncorrected.',
    solution: 'A hybrid vision system where high-speed C++ OpenCV workers compute skeletal kinematic vectors at 60 FPS, fed into a PyTorch reinforcement agent that gamifies rehabilitation tasks and renders feedback on a React dashboard.',
    targetUsers: 'Physiotherapists, stroke survivors, and outpatient rehabilitation clinics.',
    difficulty: 'Advanced',
    estimatedDuration: '10 weeks',
    recommendedTechnologies: ['C++', 'Python', 'React', 'OpenCV', 'MediaPipe', 'Three.js', 'Flask'],
    aiUsage: 'Temporal Graph Convolutional Network (GCN) comparing patient motion trajectories against normative clinical biomechanics curves.',
    mainFeatures: [
      'Zero-sensor optical motion tracking via single standard RGB webcam',
      'C++ kinematic kinematics calculation engine for zero-lag limb velocity & angle analysis',
      'Gamified range-of-motion visual feedback rendered in WebGL/Three.js',
      'Automated therapist alert when unsafe compensatory shoulder hiking is detected',
      'Weekly motor recovery index (Fugl-Meyer assessment proxy) reports'
    ],
    whyMatchesSkills: 'C++ handles high-framerate video matrix math and joint kinematics; Python trains the spatial trajectory model; React provides clinicians with longitudinal patient progress charts.',
    innovationScore: 91,
    practicalityScore: 89,
    domain: 'Healthcare',
    createdAt: new Date().toISOString()
  },
  {
    id: 'idea-3-dermassist',
    title: 'DermAssist AI — Multimodal Skin Lesion Triager with Explainable Heatmaps',
    tagline: 'Computer vision dermatology assistant identifying melanoma risks with Grad-CAM visual attention overlays',
    problem: 'Rural patients wait an average of 42 days for dermatologist consultations, resulting in delayed early-stage melanoma interventions.',
    solution: 'A teledermatology mobile-first web app combining image segmentation and clinical metadata (age, lesion location, diameter) to score malignancy probability and provide visual saliency maps.',
    targetUsers: 'Primary care doctors, rural clinic physician assistants, and general practitioners.',
    difficulty: 'Intermediate',
    estimatedDuration: '8 weeks',
    recommendedTechnologies: ['Python', 'React', 'FastAPI', 'PyTorch', 'Torchvision', 'Tailwind CSS', 'OpenCV'],
    aiUsage: 'Ensemble EfficientNet-B4 & Vision Transformer (ViT) fine-tuned on ISIC 2024 archive with 1D Grad-CAM saliency heatmaps.',
    mainFeatures: [
      'ABCD rule automated calculation (Asymmetry, Border irregularity, Color variegation, Diameter)',
      'Dual-pathway CNN: combines dermoscopic macro photos with patient demographic questionnaire',
      'Explainable Grad-CAM heatmap visualization highlighting irregular pigment networks',
      'Encrypted HIPAA-compliant patient referral PDF compilation',
      'Confidence-thresholded referral recommendation (Urgent Biopsy / Routine Review / Benign)'
    ],
    whyMatchesSkills: 'Direct application of Python/PyTorch for medical imaging classification, while React presents an intuitive, reassuring interface with client-side image cropping and verification.',
    innovationScore: 88,
    practicalityScore: 95,
    domain: 'Healthcare',
    createdAt: new Date().toISOString()
  },
  {
    id: 'idea-4-eldersafe',
    title: 'ElderSafe — Privacy-Preserving Ambient Radar & Vision Fall Detector',
    tagline: 'Ultra-low latency fall detection on edge compute nodes with zero cloud video transmission',
    problem: 'Falls in elderly care facilities often go unnoticed for hours during nighttime, while continuous video cameras raise intolerable privacy concerns.',
    solution: 'An edge gateway device where C++ processes pose silhouettes or mmWave radar point clouds entirely locally, executing lightweight neural inference to dispatch emergency SMS and dashboard alerts within 1.2 seconds.',
    targetUsers: 'Assisted living operators, geriatric home nurses, and adult children of aging parents.',
    difficulty: 'Intermediate',
    estimatedDuration: '8 weeks',
    recommendedTechnologies: ['C++', 'Python', 'React', 'ONNX Runtime', 'WebSockets', 'Tailwind CSS', 'Twilio API'],
    aiUsage: 'Lightweight MobileNet-LSTM temporal action recognition model running via ONNX Runtime on edge CPU.',
    mainFeatures: [
      'Privacy-first silhouette extraction: no raw identifiable RGB images stored or transmitted',
      'C++ native event loop with circular buffer recording 5 seconds before and after impact',
      'Sub-2 second emergency dispatch to staff mobile devices via push notification and SMS',
      'Interactive nurse station React dashboard displaying facility floor plan and room alert status',
      'False-alarm mitigation through multi-frame temporal pose validation'
    ],
    whyMatchesSkills: 'Ideal showcase of C++ for edge device performance and memory efficiency, coupled with Python for temporal training and React for a real-time hospital floor map.',
    innovationScore: 93,
    practicalityScore: 97,
    domain: 'Healthcare',
    createdAt: new Date().toISOString()
  },
  {
    id: 'idea-5-glucopredict',
    title: 'GlucoPredict AI — Non-Invasive Metabolic Trend & Meal Impact Forecaster',
    tagline: 'Continuous glucose estimation from dietary photos, physical activity, and heart rate telemetry',
    problem: 'Type-2 diabetic patients struggle to understand how specific meal compositions and postprandial walks impact glycemic spikes without invasive fingerstick pricks.',
    solution: 'A predictive metabolic digital twin that consumes meal macro estimates and wearable biometric signals to forecast 3-hour blood glucose trajectories and recommend optimal post-meal walking times.',
    targetUsers: 'Pre-diabetic individuals, Type-2 diabetes patients, and clinical dietitians.',
    difficulty: 'Intermediate',
    estimatedDuration: '8 weeks',
    recommendedTechnologies: ['Python', 'React', 'FastAPI', 'Scikit-learn', 'XGBoost', 'Recharts', 'Tailwind CSS'],
    aiUsage: 'Ensemble gradient boosted trees (XGBoost) and temporal neural ODEs modeling physiological carbohydrate absorption curves.',
    mainFeatures: [
      'Meal carbohydrate and glycemic load estimator from user descriptions or photos',
      'Personalized glycemic trajectory curve projection over a 180-minute post-meal window',
      'Actionable recommendations: "A 12-minute brisk walk now will flatten your projected spike by 28 mg/dL"',
      'Interactive Recharts time-series visualization with confidence intervals',
      'Longitudinal HbA1c estimation and dietitian report export'
    ],
    whyMatchesSkills: 'Combines Python for physiological regression modeling and dataset processing, C++ native modules for ultra-low latency pose kinematics, and React for smooth real-time canvas overlays.',
    innovationScore: 92,
    practicalityScore: 94,
    domain: 'Healthcare',
    createdAt: new Date().toISOString()
  }
];

export const DEMO_PULSESENSE_IDEA = DEMO_PROJECT_IDEAS[0];

export const DEMO_PROJECT_BLUEPRINT: ProjectBlueprint = {
  id: 'bp-vitalpulse-full',
  projectTitle: 'PulseSense AI — Real-Time Cardiac Arrhythmia Screener & Clinical Triage',
  problemStatement: 'In outpatient clinics, emergency triage bays, and remote healthcare centers, cardiovascular conditions remain the leading cause of acute mortality. Conventional 12-lead ECG machines are bulky and require expert cardiologists for interpretation, while portable single-lead devices generate noisy signals prone to baseline wander and muscle artifact. This creates a critical clinical bottleneck where patients experiencing life-threatening ventricular arrhythmias or intermittent atrial fibrillation wait hours for review, resulting in missed intervention windows and preventable complications.',
  proposedSolution: 'PulseSense AI delivers an end-to-end edge-to-cloud diagnostic triage platform. It couples a native C++ high-performance signal processing module for real-time Butterworth filtering and wavelet QRS-detection with a Python 1D-CNN inference microservice. Clinicians interface via a responsive React web dashboard that renders streaming telemetry waveforms, highlights classified anomalous beats with saliency heatmaps, prioritizes patient triage queues by hemodynamic risk, and outputs verified diagnostic summary sheets ready for hospital EHR integration.',
  executiveSummary: 'PulseSense AI is an edge-to-cloud clinical cardiac triage platform designed for undergraduate capstone excellence. Combining high-throughput C++ digital filtering, deep learning classification via a 1D-CNN trained on the MIT-BIH benchmark, and a responsive 60 FPS React triage monitor, this project achieves clinical-grade anomaly detection with sub-150ms latency while remaining feasible for a 3-student team over an 8-week timeline.',
  projectObjectives: [
    'Ingest and filter noisy ECG signal streams with under 150ms processing latency using C++ digital signal processing.',
    'Classify arrhythmia beats into 5 standard AAMI classes (Normal, Ventricular Ectopic, Supraventricular, Fusion, Unknown) with >94% sensitivity.',
    'Implement a zero-dependency, high-framerate React canvas waveform visualizer supporting lead switching, calipers, and zoom.',
    'Build an automated triage queue algorithm that sorts active patient monitors by arrhythmia frequency and severity.',
    'Generate standardized clinical referral summaries in PDF format with embedded ECG strips and model confidence scores.'
  ],
  targetAudience: [
    'Emergency Department Triage Nurses needing immediate automated cardiac arrhythmia alerts.',
    'Primary Care and Rural Clinic Practitioners lacking immediate access to on-site cardiologists.',
    'Cardiology Residents and Fellows reviewing high-volume 24-hour ambulatory Holter recordings.',
    'Telemedicine Providers monitoring continuous patient telemetry in home-hospital setups.'
  ],
  targetUsers: [
    'Cardiology triage nurses in emergency outpatient departments',
    'General practitioners conducting pre-operative cardiac clearance',
    'Telemedicine health workers monitoring remote rural patient cohorts',
    'Medical students and cardiology residents reviewing ECG case studies'
  ],
  userPersonas: [
    {
      name: 'Nurse Sarah Jenkins',
      role: 'Emergency Room Triage Lead',
      painPoint: 'Managing 20 simultaneous patient beds with varying telemetry alarms, 85% of which are false alarms caused by sensor detachment or motion artifact.',
      goal: 'An automated dashboard that filters artifact noise, alerts only on genuine hemodynamic anomalies, and ranks patients by urgency.'
    },
    {
      name: 'Dr. Marcus Vance',
      role: 'Consulting Cardiologist',
      painPoint: 'Wasting 30% of his shift manually scrolling through 24-hour Holter recordings to find isolated 10-second episodes of ventricular tachycardia.',
      goal: 'Instant algorithmic bookmarking of anomalous sections with explainable visual saliency and automated interval calculations (PR, QRS, QT).'
    }
  ],
  coreFeatures: [
    'C++ Signal Processing Core: High-pass (0.5Hz) & Low-pass (40Hz) Butterworth filters + Pan-Tompkins QRS wave peak detector.',
    'Deep Learning Arrhythmia Classifier: 1D-CNN with residual skip connections trained on MIT-BIH Arrhythmia benchmark.',
    'Interactive Multi-Lead Canvas: 60fps smooth waveform rendering with grid overlay (25mm/s, 10mm/mV standard medical scale).',
    'Real-Time Triage Priority Queue: Dynamic sorting of monitored patients by arrhythmia burden and heart-rate volatility.',
    'Diagnostic Annotation Tool: Clinicians can mark, correct, or confirm AI classifications with persistent audit trails.'
  ],
  advancedFeatures: [
    'Explainable AI Waveform Heatmaps: Grad-CAM adaptation for 1D signals illuminating exact time-domain points driving model decisions.',
    'Heart Rate Variability (HRV) Analysis: Frequency and time domain indices (SDNN, RMSSD, LF/HF ratio) for autonomic stress assessment.',
    'Offline Progressive Web Mode: Local IndexedDB caching and client-side WASM inference for intermittent connectivity in rural ambulances.',
    'Comparative Strip Diffing: Overlay baseline normal sinus rhythm over current arrhythmia episode for direct comparison.'
  ],
  systemArchitecture: `
+-----------------------------------------------------------------------------------------------+
|                                      PULSESENSE AI ARCHITECTURE                               |
+-----------------------------------------------------------------------------------------------+
| [1. SIGNAL INGESTION & DSP]                                                                   |
|   PhysioNet / Telemetry Stream (360 Hz)                                                       |
|       │                                                                                       |
|       ▼                                                                                       |
|   C++ Native Filter Module (pybind11 / WASM)                                                  |
|   • 0.5Hz–40Hz 4th-order Butterworth Bandpass (Baseline Wander Removal)                      |
|   • 50/60Hz Digital Notch Filter (Powerline AC Elimination)                                   |
|   • Pan-Tompkins QRS Derivative & Squaring (R-Peak Localization < 2ms)                        |
|       │                                                                                       |
+───────┼───────────────────────────────────────────────────────────────────────────────────────+
|       ▼                                                                                       |
| [2. AI INFERENCE & BACKEND MICROSERVICE]                                                      |
|   FastAPI Asynchronous Gateway (Uvicorn / Python 3.11)                                        |
|   • WebSocket Telemetry Broadcaster (/api/v1/telemetry/stream)                                |
|   • 1D-CNN PyTorch Engine (12 Residual Blocks, Focal Loss, 94.2% Acc)                        |
|   • 1D Grad-CAM Saliency Generator (Visual Attribution Heatmaps)                              |
|   • TimescaleDB (ECG Time-series) + Redis (Real-time ring buffer)                             |
|       │                                                                                       |
+───────┼───────────────────────────────────────────────────────────────────────────────────────+
|       ▼                                                                                       |
| [3. PRESENTATION LAYER (REACT 19 + TAILWIND CSS)]                                             |
|   Clinical Triage Monitor                                                                     |
|   • 60 FPS HTML5 Canvas Waveform Renderer (25mm/s, 10mm/mV standard grid)                    |
|   • Multi-Bed Emergency Triage Queue (Dynamic Hemodynamic Priority Sorting)                   |
|   • Interactive Caliper Measurement Tool (PR, QRS, QT intervals)                              |
|   • PDF Clinical Report Export & Doctor Review Annotation Drawer                              |
+-----------------------------------------------------------------------------------------------+
  `,
  systemArchitectureExplanation: 'The architecture employs a three-tier decoupled pipeline: 1) Hardware/Simulated Ingestion Layer feeds raw voltage samples into an optimized C++ DSP module that strips baseline wander and powerline hum; 2) Microservice Inference Layer batches filtered frames into a PyTorch model via FastAPI; 3) Presentation Layer connects over WebSockets to a React client that draws smooth medical grids and animates leads using requestAnimationFrame, updating state without re-rendering the entire DOM.',
  recommendedTechStack: [
    {
      category: 'Frontend & UI',
      technologies: ['React 19', 'TypeScript', 'Tailwind CSS', 'HTML5 Canvas API', 'Lucide React'],
      justification: 'Enables 60 FPS zero-dependency ECG lead rendering, high contrast clinical styling, and strict type safety for medical telemetry models.'
    },
    {
      category: 'High-Performance DSP & Backend',
      technologies: ['C++ 20', 'pybind11', 'FastAPI (Python)', 'Uvicorn', 'WebSockets'],
      justification: 'C++ executes sub-2ms Butterworth digital filtering and Pan-Tompkins peak detection; FastAPI provides non-blocking asynchronous streaming.'
    },
    {
      category: 'AI / Machine Learning',
      technologies: ['PyTorch 2.2', 'WFDB (PhysioNet library)', 'TorchScript', 'Scikit-learn', 'NumPy'],
      justification: '12-block 1D-CNN with residual skip connections trained on MIT-BIH Arrhythmia benchmark with focal loss for class imbalance.'
    },
    {
      category: 'Database & Caching',
      technologies: ['PostgreSQL with TimescaleDB', 'Redis Pub/Sub', 'SQLite (Local Development)'],
      justification: 'TimescaleDB excels at high-density time-series telemetry storage; Redis enables instantaneous pub/sub stream distribution.'
    },
    {
      category: 'DevOps & Tooling',
      technologies: ['Docker', 'GitHub Actions', 'Google Cloud Run / Render', 'ONNX Runtime'],
      justification: 'Reproducible multi-stage container builds and optimized edge CPU inference via INT8 quantization.'
    }
  ],
  frontendTechnologies: [
    'React 19 with functional components and custom hooks for WebSocket stream management',
    'Tailwind CSS v4 with custom medical monitor high-contrast palette',
    'HTML5 Canvas 2D context for memory-efficient 60 FPS continuous ECG rendering',
    'Lucide React for consistent clinical iconography'
  ],
  backendTechnologies: [
    'FastAPI for asynchronous high-throughput REST and WebSocket endpoints',
    'C++ compiled extension via pybind11 for zero-overhead digital filtering and peak extraction',
    'Python AsyncIO event loop managing multi-patient telemetry sessions'
  ],
  databaseRecommendation: 'PostgreSQL with TimescaleDB extension for time-series ECG telemetry storage, paired with Redis for sub-millisecond pub/sub streaming between ingestion engines and connected clients.',
  hardwareRequirements: [
    'Development Workstation: 8-core CPU, 16GB RAM, modern GPU recommended (NVIDIA GTX 1660 or higher) for model training.',
    'Edge Deployment (Optional): Raspberry Pi 5 or NVIDIA Jetson Nano running quantized ONNX runtime models.',
    'Display: 1080p minimum resolution for multi-lead telemetry triage visualizer.'
  ],
  softwarePrerequisites: [
    'Node.js 18+ and npm for React frontend compilation.',
    'Python 3.10+ with PyTorch, WFDB, and FastAPI packages.',
    'C++20 compliant compiler (GCC 11+, Clang 13+, or MSVC 2022) with CMake.',
    'Docker & Docker Compose for containerized local database and cache services.'
  ],
  databaseSchema: [
    {
      tableName: 'patients',
      columns: [
        { name: 'id', type: 'UUID', isPrimaryKey: true, description: 'Unique identifier for patient' },
        { name: 'mrn', type: 'VARCHAR(20)', description: 'Medical Record Number (Unique)' },
        { name: 'full_name', type: 'VARCHAR(100)', description: 'Patient name' },
        { name: 'age', type: 'INT', description: 'Patient age' },
        { name: 'risk_category', type: 'VARCHAR(20)', description: 'Critical, Urgent, Stable' },
        { name: 'assigned_bed', type: 'VARCHAR(20)', description: 'Hospital room and bed number' }
      ]
    },
    {
      tableName: 'ecg_recordings',
      columns: [
        { name: 'id', type: 'UUID', isPrimaryKey: true, description: 'Unique recording session ID' },
        { name: 'patient_id', type: 'UUID', isForeignKey: true, references: 'patients.id', description: 'Foreign key to patient' },
        { name: 'sampling_rate', type: 'INT', description: 'Signal sampling rate in Hz (e.g. 360)' },
        { name: 'start_time', type: 'TIMESTAMP', description: 'Telemetry recording start timestamp' },
        { name: 'raw_file_uri', type: 'VARCHAR(255)', description: 'Storage URI for binary telemetry' }
      ]
    },
    {
      tableName: 'arrhythmia_events',
      columns: [
        { name: 'id', type: 'UUID', isPrimaryKey: true, description: 'Unique event identifier' },
        { name: 'recording_id', type: 'UUID', isForeignKey: true, references: 'ecg_recordings.id', description: 'Associated recording' },
        { name: 'timestamp_offset_ms', type: 'BIGINT', description: 'Offset in milliseconds from start' },
        { name: 'event_type', type: 'VARCHAR(50)', description: 'PVC, AFib, Ventricular Tachycardia, etc.' },
        { name: 'confidence_score', type: 'FLOAT', description: 'Model classification probability (0.00-1.00)' },
        { name: 'is_verified_by_doctor', type: 'BOOLEAN', description: 'Clinician confirmation audit flag' }
      ]
    }
  ],
  databaseStructure: [
    {
      table: 'patients',
      description: 'Stores patient demographic info, medical history, and assigned hospital bed.',
      fields: ['id UUID PRIMARY KEY', 'mrn VARCHAR(20) UNIQUE', 'full_name VARCHAR(100)', 'age INT', 'gender VARCHAR(10)', 'risk_category VARCHAR(20)', 'assigned_bed VARCHAR(20)']
    },
    {
      table: 'ecg_recordings',
      description: 'Metadata records for continuous ECG monitoring sessions.',
      fields: ['id UUID PRIMARY KEY', 'patient_id UUID REFERENCES patients', 'start_time TIMESTAMP', 'end_time TIMESTAMP', 'sampling_rate INT', 'lead_count INT', 'raw_file_uri VARCHAR(255)']
    },
    {
      table: 'arrhythmia_events',
      description: 'Discrete classified cardiac events detected by the AI model.',
      fields: ['id UUID PRIMARY KEY', 'recording_id UUID REFERENCES ecg_recordings', 'timestamp_offset_ms BIGINT', 'event_type VARCHAR(50)', 'confidence_score FLOAT', 'is_verified_by_doctor BOOLEAN', 'reviewer_notes TEXT']
    }
  ],
  apiEndpoints: [
    {
      method: 'GET',
      path: '/api/v1/patients/triage',
      description: 'Fetches real-time queue of admitted telemetry patients sorted by arrhythmia urgency severity score.',
      responseBody: '{"status": "ok", "queue": [{"patientId": "p-101", "bed": "ICU-04", "riskScore": 92, "activeArrhythmia": "Ventricular Bigeminy"}]}'
    },
    {
      method: 'POST',
      path: '/api/v1/inference/classify-strip',
      description: 'Accepts filtered ECG waveform window and returns beat classifications and confidence scores.',
      requestBody: '{"patientId": "p-101", "samplingRate": 360, "samples": [0.12, 0.15, -0.04, 1.25, -0.32]}',
      responseBody: '{"classification": "Premature Ventricular Contraction (PVC)", "confidence": 0.942, "saliencyRange": [120, 180]}'
    },
    {
      method: 'GET',
      path: '/api/v1/telemetry/stream (WebSocket)',
      description: 'Full-duplex WebSocket streaming 360Hz live microvolt readings and real-time inference tags.',
      responseBody: 'Binary or JSON telemetry frame { "timestamp": 1714580210, "leadI": 0.42, "leadII": 0.88, "beatType": "Normal" }'
    },
    {
      method: 'POST',
      path: '/api/v1/reports/export-pdf',
      description: 'Compiles validated arrhythmia segments into a formatted medical referral PDF document.',
      requestBody: '{"patientId": "p-101", "timeRange": "24h", "includeGradCam": true}',
      responseBody: '{"reportUrl": "/downloads/reports/pulsesense_p101_report.pdf", "fileSizeBytes": 482104}'
    }
  ],
  apiRequirements: [
    {
      endpoint: '/api/v1/telemetry/stream',
      method: 'WebSocket',
      description: 'Bi-directional socket streaming raw microvolt ECG packets and returning classified beat tags in real-time.'
    },
    {
      endpoint: '/api/v1/patients/triage',
      method: 'GET',
      description: 'Fetches ordered queue of active patients ranked by calculated arrhythmia risk score.'
    },
    {
      endpoint: '/api/v1/reports/export',
      method: 'POST',
      description: 'Generates signed PDF medical summary with embedded rhythm strips and statistical HRV parameters.'
    }
  ],
  aiComponent: {
    modelArchitecture: '1D Convolutional Neural Network (1D-CNN) composed of 12 residual blocks with batch normalization, spatial dropout (0.2), ReLU activations, and adaptive average pooling feeding a dense 5-way softmax classifier.',
    datasetSource: 'PhysioNet MIT-BIH Arrhythmia Database (48 half-hour ambulatory 2-channel recordings) augmented with the PTB Diagnostic ECG Database.',
    preprocessingPipeline: 'Cascade of 4th-order Butterworth bandpass filter (0.5Hz–40Hz), 50Hz AC notch filter, Pan-Tompkins R-peak detector, and 360-sample window segmentation normalized to zero-mean and unit-variance.',
    trainingStrategy: 'Supervised training with Adam optimizer (lr=1e-3, cosine decay), focal loss (gamma=2.0, alpha balanced) to counteract severe class imbalance (normal sinus vs rare ventricular arrhythmias), trained for 50 epochs on GPU.',
    evaluationMetrics: [
      'Overall Accuracy: 94.2%',
      'Ventricular Ectopic Beat Sensitivity: 91.8%',
      'Supraventricular Ectopic Beat Sensitivity: 88.5%',
      'Average Precision: 0.924',
      'AUROC: 0.978 across all 5 AAMI heartbeat categories'
    ],
    inferenceDeployment: 'Model exported to TorchScript and quantized via ONNX Runtime to INT8 precision, delivering inference latency under 15ms per 10-second ECG strip on standard cloud CPU nodes.'
  },
  aiMlComponents: [
    '1D Convolutional Neural Network (Conv1D -> BatchNorm -> ReLU -> MaxPool -> Dense) with 12 residual blocks',
    'PhysioNet MIT-BIH Arrhythmia benchmark dataset pre-processed into 360Hz normalized windows',
    'Class balancing using Synthetic Minority Over-sampling Technique (SMOTE) and focal loss'
  ],
  roadmap: {
    duration: '8 weeks',
    milestones: [
      {
        week: 'Week 1-2',
        phase: 'Signal Processing & Baseline Research',
        tasks: [
          'Acquire MIT-BIH Arrhythmia dataset via PhysioNet WFDB library and verify annotations.',
          'Develop C++ Butterworth 0.5Hz-40Hz bandpass and 50Hz notch filters with pybind11 integration.',
          'Implement Pan-Tompkins QRS peak detection algorithm and benchmark R-peak localization accuracy.'
        ],
        deliverable: 'High-performance C++ signal preprocessing module running at <2ms per 10-second ECG strip.',
        teamAssignment: 'Alex (C++ DSP & filtering) | Maria (Dataset acquisition & splitting) | Jordan (Repository setup)'
      },
      {
        week: 'Week 3-4',
        phase: 'Deep Learning Model & Training Pipeline',
        tasks: [
          'Design 1D-CNN PyTorch architecture with residual skip connections.',
          'Implement focal loss and SMOTE data augmentation to handle minority arrhythmia classes.',
          'Evaluate model confusion matrix, sensitivity, and specificity metrics on held-out test splits.',
          'Export trained model weights to TorchScript and ONNX Runtime for deployment.'
        ],
        deliverable: 'Trained arrhythmia classifier model achieving >94% test accuracy across 5 AAMI classes.',
        teamAssignment: 'Maria (PyTorch 1D-CNN modeling) | Alex (ONNX export & benchmarking) | Jordan (API stubbing)'
      },
      {
        week: 'Week 5-6',
        phase: 'Real-Time Streaming Backend & React Triage UI',
        tasks: [
          'Build FastAPI WebSocket streaming server for multi-patient simulated telemetry ingestion.',
          'Construct 60 FPS HTML5 Canvas medical ECG waveform renderer with zoom and calipers in React.',
          'Develop dynamic triage priority list sorting patient beds by arrhythmia severity and heart rate volatility.'
        ],
        deliverable: 'End-to-end working system streaming simulated ECG data and animating classifications live.',
        teamAssignment: 'Jordan (React UI & Canvas) | Alex (WebSocket telemetry pipeline) | Maria (Inference integration)'
      },
      {
        week: 'Week 7-8',
        phase: 'Explainable AI, Doctor Tools & Final Defense Prep',
        tasks: [
          'Integrate 1D Grad-CAM saliency heatmaps to visually justify AI model classification on waveform segments.',
          'Implement clinician verification audit drawer and PDF diagnostic summary export.',
          'Conduct end-to-end stress testing with simulated multi-patient loads and prepare defense slides.'
        ],
        deliverable: 'Complete project blueprint, working demo, GitHub repository, and presentation slides for university defense.',
        teamAssignment: 'All Team Members (Integration, Documentation, Viva Prep & Video Demonstration)'
      }
    ]
  },
  developmentRoadmap: [
    {
      week: 1,
      title: 'Problem Formulation & Dataset Acquisition',
      tasks: [
        'Download and inspect MIT-BIH Arrhythmia & PTB Diagnostic databases via PhysioNet WFDB',
        'Establish Git repository structure and team branch policies',
        'Draft software requirements specification (SRS) and architecture diagram'
      ],
      deliverable: 'Cleaned, annotated ECG dataset split (train/val/test) & approved architecture specification.'
    },
    {
      week: 2,
      title: 'C++ DSP Filter Engine & Feature Extraction',
      tasks: [
        'Write C++ Butterworth bandpass filter (0.5Hz - 40Hz) and 50/60Hz notch filter',
        'Implement Pan-Tompkins QRS detection algorithm for accurate R-peak localization',
        'Create pybind11 Python bindings to benchmark against native SciPy routines'
      ],
      deliverable: 'High-speed C++ signal preprocessing library with benchmark showing <2ms execution per 10s strip.'
    }
  ],
  testingStrategy: [
    {
      type: 'Unit Testing',
      description: 'Rigorous frequency response testing for C++ Butterworth filters and individual neural network tensor shape assertions.',
      tools: ['GoogleTest (C++)', 'PyTest (Python)']
    },
    {
      type: 'Model Validation & Cross-Validation',
      description: '5-fold patient-stratified cross validation to prevent data leakage between training and testing splits.',
      tools: ['Scikit-learn', 'TorchMetrics', 'Weights & Biases']
    },
    {
      type: 'End-to-End Latency & Load Testing',
      description: 'Simulating 20 simultaneous 360Hz WebSocket patient streams to verify UI framerate stability and server event loop health.',
      tools: ['Locust', 'Chrome DevTools Performance Profiler']
    }
  ],
  risksAndMitigations: [
    {
      risk: 'High false alarm rate due to motion artifact and baseline wander in ambulatory patients.',
      severity: 'High',
      mitigation: 'Dual-stage filtering: C++ digital bandpass removes high/low frequency drift, combined with an signal quality index (SQI) confidence gate before triggering emergency triage alarms.'
    },
    {
      risk: 'Severe class imbalance where normal sinus rhythm outnumbers life-threatening ventricular beats 50:1.',
      severity: 'High',
      mitigation: 'Trained using focal loss (gamma=2.0) which down-weights well-classified normal beats, alongside synthetic minority over-sampling.'
    },
    {
      risk: 'Browser canvas memory leaks and dropped frames during long-running telemetry monitoring.',
      severity: 'Medium',
      mitigation: 'Off-screen double buffering with fixed-size TypedArray circular buffers and requestAnimationFrame batching.'
    }
  ],
  vivaQuestions: [
    {
      question: 'Why did you use C++ for signal processing instead of doing everything in Python?',
      modelAnswer: 'C++ provides deterministic, zero-overhead execution for digital Butterworth filtering and Pan-Tompkins peak detection. In a clinical setting streaming 360 samples per second across multiple beds, Python garbage collection and dynamic typing introduce unpredictable latency spikes. Our compiled C++ engine processes a 10-second telemetry strip in under 1.8 milliseconds, leaving the Python event loop unencumbered for deep learning inference.',
      category: 'System Architecture & Performance'
    },
    {
      question: 'How did you prevent data leakage when training your arrhythmia detection model?',
      modelAnswer: 'We performed patient-stratified train/test splitting. Rather than randomly shuffling individual heartbeats (which would cause beats from the same patient to appear in both training and test sets), we partitioned the dataset at the patient record level. This ensures the model is evaluated on completely unseen cardiac anatomies and physiological profiles.',
      category: 'Machine Learning & Validation'
    },
    {
      question: 'How do you ensure clinical explainability so doctors trust your AI classifications?',
      modelAnswer: 'We implemented 1D Grad-CAM (Gradient-weighted Class Activation Mapping). By computing the gradient of the target class score with respect to the feature activation maps of our final convolutional layer, we generate a visual saliency overlay that highlights the exact millisecond intervals—such as an inverted T-wave or widened QRS complex—that caused the abnormal prediction.',
      category: 'Explainable AI & Clinical Ethics'
    },
    {
      question: 'What is the Pan-Tompkins algorithm, and why is it preferred for QRS detection?',
      modelAnswer: 'The Pan-Tompkins algorithm is the gold standard real-time QRS detector. It cascades a bandpass filter (5-15Hz), a 5-point derivative operator, a non-linear squaring function, and a moving-window integrator, followed by adaptive dual thresholding. It is computationally lightweight and resistant to high-amplitude P or T waves and baseline wander.',
      category: 'Biomedical Signal Processing'
    }
  ],
  teamWorkDivision: [
    {
      role: 'Signal Processing & Systems Engineer',
      member: 'Alex Chen',
      responsibilities: [
        'Implement C++ Butterworth bandpass and notch filters',
        'Develop Pan-Tompkins R-peak detector and pybind11 bindings',
        'Optimize binary WebSocket telemetry serialization'
      ]
    },
    {
      role: 'AI / Machine Learning Engineer',
      member: 'Maria Santos',
      responsibilities: [
        'Preprocess MIT-BIH Arrhythmia benchmark dataset in WFDB',
        'Train and fine-tune 1D-CNN PyTorch model with focal loss',
        'Implement 1D Grad-CAM explainability and ONNX quantization'
      ]
    },
    {
      role: 'Full-Stack & UI/UX Engineer',
      member: 'Jordan Blake',
      responsibilities: [
        'Build 60 FPS HTML5 Canvas medical waveform visualizer in React',
        'Develop emergency patient triage queue with severity ranking',
        'Implement PDF diagnostic report generation and doctor review drawer'
      ]
    }
  ],
  estimatedBudget: [
    {
      item: 'Cloud GPU Model Training',
      cost: '$0.00 / Free',
      freeAlternative: 'Google Colab T4 GPU / Kaggle Kernels (30 hours free per week)'
    },
    {
      item: 'Cardiology Benchmark Datasets',
      cost: '$0.00 / Free',
      freeAlternative: 'PhysioNet MIT-BIH & PTB Arrhythmia open-access research archives'
    },
    {
      item: 'Cloud Backend & Hosting',
      cost: '$0.00 / Free Tier',
      freeAlternative: 'Render / Railway free tier + Supabase PostgreSQL free plan'
    },
    {
      item: 'Hardware Telemetry (Optional)',
      cost: '$15 - $25',
      freeAlternative: 'AD8232 ECG Sensor + Arduino Nano (or software waveform playback)'
    }
  ],
  githubRepoStructure: `
pulsesense-ai/
├── src/
│   ├── cpp_dsp/               # High-speed C++ Signal Processing Engine
│   │   ├── butterworth.hpp    # 0.5Hz–40Hz bandpass filter
│   │   ├── pan_tompkins.cpp   # QRS detector algorithm
│   │   └── bindings.cpp       # pybind11 Python module bridge
│   ├── ai_pipeline/           # Deep Learning Arrhythmia Classifier
│   │   ├── model.py           # 1D-CNN residual architecture
│   │   ├── train.py           # Focal loss training loop
│   │   ├── gradcam.py         # 1D visual explainability generator
│   │   └── export_onnx.py     # INT8 quantized deployment export
│   ├── backend/               # FastAPI Asynchronous Service
│   │   ├── main.py            # API routes and startup
│   │   ├── sockets.py         # 360Hz WebSocket telemetry handler
│   │   ├── triage.py          # Hemodynamic urgency ranking engine
│   │   └── report_gen.py      # Signed PDF clinical report compiler
│   └── frontend/              # React 19 Clinical Dashboard
│       ├── components/        # Canvas visualizer & bed cards
│       ├── hooks/             # WebSocket stream subscriber hook
│       └── utils/             # Caliper & medical grid calculations
├── datasets/                  # MIT-BIH PhysioNet data downloader
├── tests/                     # GoogleTest and PyTest suites
├── docker-compose.yml         # Containerized local environment
└── README.md                  # Comprehensive documentation & setup
  `,
  resumeDescription: {
    shortSummary: 'Engineered an end-to-end edge-to-cloud clinical cardiac triage platform (PulseSense AI) combining C++ digital signal filtering with a PyTorch 1D-CNN to detect arrhythmias with 94.2% accuracy in real-time.',
    bulletPoints: [
      'Developed a high-performance C++ digital signal processing engine (Butterworth bandpass & Pan-Tompkins QRS) processing 360Hz ECG streams with <2ms latency.',
      'Trained a 12-block 1D-CNN on the MIT-BIH Arrhythmia benchmark using PyTorch and focal loss, achieving 94.2% accuracy across 5 AAMI heartbeat classifications.',
      'Constructed a 60 FPS React 19 clinical triage dashboard rendering real-time telemetry waveforms and explainable 1D Grad-CAM diagnostic heatmaps.',
      'Engineered an automated hospital triage queue and PDF clinical report generator used to demonstrate rapid emergency referral workflows.'
    ]
  },
  finalYearPresentationPoints: [
    'Highlight the Clinical Problem: Explain why existing tools fail (false alarm fatigue, manual Holter review delays) with emergency room stats.',
    'Emphasize the Hybrid C++ and Python Architecture: Impress judges with why C++ was chosen for low-latency DSP while PyTorch was used for deep learning.',
    'Demonstrate the Live Waveform & Explainability: Show the real-time canvas lead rendering and how 1D Grad-CAM shows exactly where the anomaly was detected.',
    'Detail the 3-Person Team Division: 1 engineer on Signal Processing & C++, 1 engineer on PyTorch model training & validation, 1 engineer on React UI & API integration.',
    'Address Real-World Constraints: Discuss HIPAA compliance, edge device deployment feasibility, and clinical safety thresholds.'
  ],
  teamSizeRecommendation: 'Optimized for a 3-person team: Member 1 (C++ DSP & Pipeline), Member 2 (AI/ML & PyTorch Model), Member 3 (React Frontend & System Integration).',
  timelineRecommendation: '8 weeks structured across 4 two-week milestones (Data & DSP -> Modeling -> UI/Streaming -> Validation & Defense).'
};

export const DEMO_BLUEPRINT = DEMO_PROJECT_BLUEPRINT;
