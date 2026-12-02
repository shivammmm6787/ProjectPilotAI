import { ProjectIdea, ProjectGeneratorInput } from '../types';

export const DOMAIN_PROJECT_CATALOG: Record<string, ProjectIdea[]> = {
  Healthcare: [
    {
      id: 'hc-1-pulsesense',
      title: 'PulseSense AI — Real-Time Cardiac Arrhythmia Screener & Clinical Triage',
      tagline: 'High-speed ECG signal anomaly detection combining edge filtering with React clinical triage dashboards',
      problem: 'Primary care clinics lack rapid, automated tools to triage 12-lead and single-lead ECG telemetry, leading to critical delays in detecting paroxysmal arrhythmias and ischemic episodes.',
      solution: 'An end-to-end edge-to-cloud diagnostic workflow where digital Butterworth signal filtering and QRS wavelet extraction feed a 1D-CNN model wrapped in a high-density React clinical monitor.',
      targetUsers: 'Cardiology residents, emergency triage nurses, and telemedicine health workers.',
      difficulty: 'Intermediate',
      estimatedDuration: '8 weeks',
      recommendedTechnologies: ['Python', 'C++', 'React', 'FastAPI', 'PyTorch', 'Tailwind CSS', 'WebSockets'],
      aiUsage: '1D Convolutional Neural Network (1D-CNN) trained on MIT-BIH Arrhythmia benchmark with explainable saliency heatmaps.',
      mainFeatures: [
        'Raw ECG signal ingestion & digital bandpass filtration',
        'Real-time arrhythmia classification (Normal, PVC, AFib, Bradycardia, Tachycardia)',
        'Clinical urgency triage dashboard with severity scoring and alerts',
        'Interactive waveform playback with zoomable lead visualization',
        'Automated PDF clinical referral summary generator'
      ],
      whyMatchesSkills: 'Leverages high-performance DSP filtering, deep learning inference, and a responsive telemetry dashboard.',
      innovationScore: 94,
      practicalityScore: 96,
      domain: 'Healthcare',
      createdAt: new Date().toISOString()
    },
    {
      id: 'hc-2-neurorehab',
      title: 'NeuroRehab Vision — Post-Stroke Kinematic Physical Therapy Coach',
      tagline: 'Precision joint angle tracking with computer vision and adaptive exercise difficulty feedback',
      problem: 'Stroke survivors frequently experience plateaued motor recovery due to unmonitored home physical therapy where compensation movements go uncorrected.',
      solution: 'An optical motion analysis pipeline computing 3D skeletal kinematic vectors at 60 FPS, fed into a temporal model that identifies compensatory postures and suggests corrective cues.',
      targetUsers: 'Physiotherapists, stroke survivors, and outpatient rehabilitation clinics.',
      difficulty: 'Advanced',
      estimatedDuration: '10 weeks',
      recommendedTechnologies: ['Python', 'OpenCV', 'React', 'MediaPipe', 'Three.js', 'FastAPI', 'TensorFlow'],
      aiUsage: 'Temporal Graph Convolutional Network (GCN) comparing patient motion trajectories against normative clinical biomechanics curves.',
      mainFeatures: [
        'Zero-sensor optical motion tracking via single standard RGB webcam',
        'Kinematic velocity and joint angle calculation engine with zero lag',
        'Gamified range-of-motion visual feedback rendered in WebGL',
        'Automated therapist alert when unsafe compensatory movement occurs',
        'Weekly motor recovery index (Fugl-Meyer assessment proxy) reports'
      ],
      whyMatchesSkills: 'Combines video frame processing with spatial neural networks and clinical progress visualization.',
      innovationScore: 91,
      practicalityScore: 89,
      domain: 'Healthcare',
      createdAt: new Date().toISOString()
    },
    {
      id: 'hc-3-dermassist',
      title: 'DermAssist AI — Multimodal Skin Lesion Triager with Explainable Heatmaps',
      tagline: 'Computer vision dermatology assistant identifying melanoma risks with Grad-CAM visual attention overlays',
      problem: 'Rural patients wait weeks for dermatologist consultations, resulting in delayed early-stage melanoma interventions.',
      solution: 'A teledermatology mobile-first web app combining image segmentation and clinical metadata (age, lesion location, diameter) to score malignancy probability with visual saliency maps.',
      targetUsers: 'Primary care doctors, rural clinic physician assistants, and general practitioners.',
      difficulty: 'Intermediate',
      estimatedDuration: '8 weeks',
      recommendedTechnologies: ['Python', 'React', 'FastAPI', 'PyTorch', 'Torchvision', 'Tailwind CSS', 'OpenCV'],
      aiUsage: 'Ensemble EfficientNet-B4 & Vision Transformer (ViT) fine-tuned on ISIC archive with Grad-CAM heatmaps.',
      mainFeatures: [
        'ABCD rule automated calculation (Asymmetry, Border, Color, Diameter)',
        'Dual-pathway CNN combining dermoscopic macro photos with demographic questionnaire',
        'Explainable Grad-CAM heatmap visualization highlighting irregular pigment networks',
        'Encrypted patient referral report generation',
        'Confidence-thresholded referral recommendation (Urgent Biopsy / Routine Review / Benign)'
      ],
      whyMatchesSkills: 'Direct application of medical imaging classification with an intuitive client-side cropping and review interface.',
      innovationScore: 88,
      practicalityScore: 95,
      domain: 'Healthcare',
      createdAt: new Date().toISOString()
    },
    {
      id: 'hc-4-eldersafe',
      title: 'ElderSafe — Privacy-Preserving Ambient Radar & Silhouette Fall Detector',
      tagline: 'Ultra-low latency fall detection on edge compute nodes with zero cloud video transmission',
      problem: 'Falls in elderly care facilities often go unnoticed for hours during nighttime, while continuous video cameras raise intolerable privacy concerns.',
      solution: 'An edge gateway device where lightweight pose silhouettes or radar point clouds are processed locally to dispatch emergency alerts within 1.5 seconds.',
      targetUsers: 'Assisted living operators, geriatric home nurses, and adult children of aging parents.',
      difficulty: 'Intermediate',
      estimatedDuration: '8 weeks',
      recommendedTechnologies: ['C++', 'Python', 'React', 'ONNX Runtime', 'WebSockets', 'Tailwind CSS', 'MQTT'],
      aiUsage: 'Lightweight MobileNet-LSTM temporal action recognition model running via ONNX Runtime on edge CPU.',
      mainFeatures: [
        'Privacy-first silhouette extraction: no raw identifiable RGB images stored or transmitted',
        'Native circular buffer recording 5 seconds before and after impact',
        'Sub-2 second emergency dispatch to staff mobile devices via push notification',
        'Interactive nurse station dashboard displaying facility floor plan and room alert status',
        'False-alarm mitigation through multi-frame temporal pose validation'
      ],
      whyMatchesSkills: 'Exemplifies edge computing performance coupled with real-time floor plan visualization.',
      innovationScore: 93,
      practicalityScore: 97,
      domain: 'Healthcare',
      createdAt: new Date().toISOString()
    },
    {
      id: 'hc-5-glucopredict',
      title: 'GlucoPredict AI — Non-Invasive Metabolic Trend & Meal Impact Forecaster',
      tagline: 'Continuous glucose estimation from dietary descriptions, physical activity, and heart rate telemetry',
      problem: 'Type-2 diabetic patients struggle to understand how specific meal compositions and postprandial walks impact glycemic spikes without frequent fingerstick pricks.',
      solution: 'A predictive metabolic digital twin that consumes meal macro estimates and wearable biometric signals to forecast 3-hour blood glucose trajectories.',
      targetUsers: 'Pre-diabetic individuals, Type-2 diabetes patients, and clinical dietitians.',
      difficulty: 'Intermediate',
      estimatedDuration: '8 weeks',
      recommendedTechnologies: ['Python', 'React', 'FastAPI', 'Scikit-learn', 'XGBoost', 'Recharts', 'Tailwind CSS'],
      aiUsage: 'Ensemble gradient boosted trees (XGBoost) modeling physiological carbohydrate absorption curves.',
      mainFeatures: [
        'Meal carbohydrate and glycemic load estimator from user descriptions or photos',
        'Personalized glycemic trajectory curve projection over a 180-minute post-meal window',
        'Actionable recommendations: optimal post-meal walking time to flatten glucose spikes',
        'Interactive Recharts time-series visualization with confidence intervals',
        'Longitudinal HbA1c estimation and dietitian report export'
      ],
      whyMatchesSkills: 'Combines physiological regression modeling with interactive real-time charting.',
      innovationScore: 92,
      practicalityScore: 94,
      domain: 'Healthcare',
      createdAt: new Date().toISOString()
    },
    {
      id: 'hc-6-medaudit',
      title: 'MedAudit AI — Knowledge Graph Prescription Interaction & Contraindication Guard',
      tagline: 'Clinical decision support system detecting adverse drug-drug interactions and dosage anomalies',
      problem: 'Polypharmacy in elderly patients causes over 100,000 preventable hospital admissions annually due to missed contraindications in complex prescription charts.',
      solution: 'A biomedical knowledge graph parsing multi-drug regimens against FDA/PubChem ontology to flag adverse pharmacokinetic conflicts and recommend safe therapeutic alternatives.',
      targetUsers: 'Hospital pharmacists, clinical pharmacologists, and internal medicine doctors.',
      difficulty: 'Beginner',
      estimatedDuration: '6 weeks',
      recommendedTechnologies: ['Python', 'React', 'FastAPI', 'Neo4j', 'NetworkX', 'Tailwind CSS', 'PostgreSQL'],
      aiUsage: 'Graph Attention Network (GAT) trained on DrugBank link-prediction to score adverse interaction severity.',
      mainFeatures: [
        'Automated prescription text parsing via clinical NER',
        'Interactive drug-drug interaction network graph with risk color-coding',
        'Renal and hepatic dosage adjustment calculator based on patient lab values',
        'Alternative therapeutic molecule recommendation engine',
        'Audit-ready clinical pharmacy review export'
      ],
      whyMatchesSkills: 'Utilizes graph querying, clinical data parsing, and high-clarity tabular and network visualization.',
      innovationScore: 90,
      practicalityScore: 98,
      domain: 'Healthcare',
      createdAt: new Date().toISOString()
    }
  ],

  Finance: [
    {
      id: 'fin-1-fraudshield',
      title: 'FraudShield AI — Real-Time Graph Neural Network Transaction Guardian',
      tagline: 'Sub-50ms financial fraud prevention detecting synthetic identity rings and money muling networks',
      problem: 'Modern financial criminals use distributed synthetic identities and rapid multi-hop account hops that bypass traditional rule-based transaction filters.',
      solution: 'A high-throughput event processing pipeline that constructs dynamic transaction graphs in memory, utilizing Graph Convolutional Networks (GCN) to score mule likelihood in real time.',
      targetUsers: 'FinTech risk teams, anti-money laundering (AML) investigators, and digital banking platforms.',
      difficulty: 'Advanced',
      estimatedDuration: '10 weeks',
      recommendedTechnologies: ['Python', 'PyTorch Geometric', 'FastAPI', 'React', 'Kafka', 'Redis', 'PostgreSQL'],
      aiUsage: 'Inductive Graph Neural Network (GraphSAGE) computing sub-graph embeddings over temporal transaction graphs.',
      mainFeatures: [
        'Sub-50 millisecond transaction evaluation streaming engine',
        'Multi-hop money mule ring detection and circular payment clustering',
        'Interactive risk investigation workbench with visual node graph exploration',
        'Explainable fraud decision factors (SHAP attribution for risk scores)',
        'Automated Suspicious Activity Report (SAR) XML generation for compliance'
      ],
      whyMatchesSkills: 'Applies graph neural networks, high-concurrency event handling, and modern visual graph exploration.',
      innovationScore: 96,
      practicalityScore: 93,
      domain: 'Finance',
      createdAt: new Date().toISOString()
    },
    {
      id: 'fin-2-quantrisk',
      title: 'QuantRisk — Accelerated Monte Carlo Portfolio Stress-Testing & VaR Engine',
      tagline: 'High-speed institutional risk engine simulating tail-risk market crashes and asset liquidity shocks',
      problem: 'Retail wealth advisors and boutique asset managers rely on simplistic historical beta calculations, failing to quantify catastrophic tail-risk during sudden macroeconomic liquidity shocks.',
      solution: 'An interactive risk workstation running 100,000 parallel Monte Carlo iterations for Value-at-Risk (VaR) and Conditional VaR (CVaR), simulating regime-switching market stress scenarios.',
      targetUsers: 'Portfolio managers, investment analysts, and quantitative risk officers.',
      difficulty: 'Intermediate',
      estimatedDuration: '8 weeks',
      recommendedTechnologies: ['Python', 'NumPy', 'SciPy', 'React', 'FastAPI', 'Recharts', 'Tailwind CSS'],
      aiUsage: 'Hidden Markov Models (HMM) for market volatility regime detection coupled with Copula-based multivariate tail-dependence modeling.',
      mainFeatures: [
        'Dynamic portfolio asset allocation ingestion (stocks, ETFs, crypto, fixed income)',
        'Parallelized Monte Carlo simulation executing 100k paths in under 3 seconds',
        'Historical stress-testing against 2008 Crash, 2020 Liquidity Crunch, and Inflation Shock',
        'Interactive Value at Risk (VaR 95/99%) and Expected Shortfall visualization',
        'Automated optimal rebalancing recommendations to minimize downside tail risk'
      ],
      whyMatchesSkills: 'Harnesses numerical simulation algorithms, statistical financial modeling, and smooth interactive charting.',
      innovationScore: 92,
      practicalityScore: 95,
      domain: 'Finance',
      createdAt: new Date().toISOString()
    },
    {
      id: 'fin-3-microcredit',
      title: 'MicroCredit AI — Alternative Data Credit Scoring for Unbanked SMBs',
      tagline: 'Inclusive credit underwriting combining utility payments, cashflow velocity, and mobile commerce metrics',
      problem: 'Over 1.4 billion adults globally remain unbanked and excluded from formal loans because traditional credit bureaus have no borrowing history records for them.',
      solution: 'A privacy-conscious alternative underwriting platform that scores small merchant creditworthiness using utility consistency, invoice turnover, and transaction velocity via explainable boosting models.',
      targetUsers: 'Micro-lending institutions, digital credit unions, and emerging-market FinTech lenders.',
      difficulty: 'Intermediate',
      estimatedDuration: '8 weeks',
      recommendedTechnologies: ['Python', 'LightGBM', 'FastAPI', 'React', 'PostgreSQL', 'Docker', 'Tailwind CSS'],
      aiUsage: 'Monotonic gradient boosted decision trees (LightGBM) with fairness constraints to eliminate demographic proxy bias.',
      mainFeatures: [
        'Multi-source alternative data ingestion (digital receipts, utility bills, inventory invoices)',
        'Real-time cashflow volatility and debt-service coverage ratio (DSCR) extraction',
        'Transparent credit score cards with actionable improvement levers for borrowers',
        'Fair-lending compliance audit dashboard ensuring zero demographic disparate impact',
        'Micro-loan disbursement tracking and repayment milestone scheduler'
      ],
      whyMatchesSkills: 'Pairs transparent machine learning models with accessible financial UI workflows.',
      innovationScore: 90,
      practicalityScore: 97,
      domain: 'Finance',
      createdAt: new Date().toISOString()
    },
    {
      id: 'fin-4-defiguard',
      title: 'DeFiGuard — Smart Contract Vulnerability & Reentrancy Bytecode Auditor',
      tagline: 'Static and symbolic execution analyzer detecting flash-loan exploit vulnerabilities in EVM contracts',
      problem: 'DeFi protocols lose hundreds of millions annually to smart contract exploits such as reentrancy attacks, oracle manipulation, and unauthorized delegate calls.',
      solution: 'An automated contract auditor that compiles Solidity source into intermediate representation, performs control-flow graph taint analysis, and flags exploit paths before deployment.',
      targetUsers: 'Web3 developers, protocol auditors, and decentralized governance committees.',
      difficulty: 'Advanced',
      estimatedDuration: '10 weeks',
      recommendedTechnologies: ['Python', 'TypeScript', 'React', 'Solidity', 'WebSockets', 'Tailwind CSS', 'Docker'],
      aiUsage: 'Transformer model trained on known CVE smart contract vulnerabilities to score code risk alongside static symbolic execution.',
      mainFeatures: [
        'One-click Solidity contract ingestion or Etherscan verified contract inspection',
        'Symbolic execution detecting reentrancy, integer overflows, and uninitialized storage pointers',
        'Oracle manipulation and flash-loan attack simulation sandbox',
        'Interactive control flow graph (CFG) visualizer with vulnerability breadcrumbs',
        'Exportable executive security audit report with line-by-line remediation diffs'
      ],
      whyMatchesSkills: 'Demonstrates deep systems knowledge, compiler intermediate representation analysis, and modern web interfaces.',
      innovationScore: 95,
      practicalityScore: 91,
      domain: 'Finance',
      createdAt: new Date().toISOString()
    },
    {
      id: 'fin-5-sentimentalpha',
      title: 'SentimentAlpha — Financial News & Earnings Call NLP Sentiment Forecaster',
      tagline: 'Domain-specific financial transformer extracting executive tone shifts and market volatility signals',
      problem: 'Individual retail investors cannot parse thousands of pages of quarterly 10-K filings, earnings call transcripts, and central bank press releases in real time.',
      solution: 'A natural language intelligence platform fine-tuned on FinBERT that monitors corporate earnings calls and regulatory filings, extracting executive evasion scores and forward-guidance sentiment.',
      targetUsers: 'Equity research analysts, retail traders, and financial journalists.',
      difficulty: 'Intermediate',
      estimatedDuration: '8 weeks',
      recommendedTechnologies: ['Python', 'HuggingFace', 'FastAPI', 'React', 'PostgreSQL', 'Recharts', 'Tailwind CSS'],
      aiUsage: 'Fine-tuned FinBERT transformer coupled with extractive summarization and topic-modeling (BERTopic).',
      mainFeatures: [
        'Automated SEC EDGAR filing scraper (10-K, 10-Q, 8-K) and audio transcript parser',
        'Executive sentiment divergence analysis (comparing CEO tone against reported financials)',
        'Topic-level sentiment breakdown (macro risk, supply chain, margins, AI investments)',
        'Historical correlation timeline matching sentiment inflections with price volatility',
        'Customizable automated notification alerts for sudden guidance shifts'
      ],
      whyMatchesSkills: 'Bridges modern NLP transfer learning, automated web data extraction, and financial data analytics.',
      innovationScore: 91,
      practicalityScore: 94,
      domain: 'Finance',
      createdAt: new Date().toISOString()
    },
    {
      id: 'fin-6-autoinvoice',
      title: 'AutoInvoice Ledger — Intelligent B2B Invoice Reconciliation & Cash Flow Forecaster',
      tagline: 'Automated invoice OCR, line-item matching, and working capital optimization platform',
      problem: 'Mid-sized businesses waste hundreds of accounting hours each month manually matching supplier purchase orders with bank statements and invoices.',
      solution: 'A web-based financial back-office automation platform utilizing document vision OCR to match purchase orders, flag double-billing anomalies, and project 90-day cash flow runways.',
      targetUsers: 'Corporate accountants, CFOs of growing startups, and accounts payable specialists.',
      difficulty: 'Beginner',
      estimatedDuration: '6 weeks',
      recommendedTechnologies: ['Python', 'Tesseract OCR', 'FastAPI', 'React', 'SQLite', 'Tailwind CSS'],
      aiUsage: 'LayoutLM document token classification for semi-structured receipts and ARIMA time-series for cash-flow projection.',
      mainFeatures: [
        'Drag-and-drop PDF and image invoice ingestion with automated OCR field extraction',
        'Three-way matching engine (Purchase Order vs Receiving Slip vs Vendor Invoice)',
        'Duplicate invoice and anomalous pricing surcharge detector',
        'Interactive 30/60/90-day working capital and cash runway forecasting chart',
        'One-click QuickBooks/Xero export format generator'
      ],
      whyMatchesSkills: 'Perfect balance of optical document parsing, relational database consistency, and practical business utility.',
      innovationScore: 87,
      practicalityScore: 98,
      domain: 'Finance',
      createdAt: new Date().toISOString()
    }
  ],

  Cybersecurity: [
    {
      id: 'sec-1-netsentry',
      title: 'NetSentry AI — Zero-Trust Kernel Network Intrusion & Threat Interceptor',
      tagline: 'Deep packet inspection and behavioral lateral movement detection running on high-speed network streams',
      problem: 'Advanced persistent threats (APTs) bypass perimeter firewalls by encrypting command-and-control beacons and moving silently across internal enterprise networks.',
      solution: 'A network telemetry analyzer that examines raw network flow statistics without breaking TLS encryption, detecting DNS tunneling, beaconing intervals, and anomalous lateral transfers.',
      targetUsers: 'Security Operations Center (SOC) analysts, network administrators, and incident response teams.',
      difficulty: 'Advanced',
      estimatedDuration: '10 weeks',
      recommendedTechnologies: ['Python', 'C++', 'React', 'FastAPI', 'Scapy', 'Elasticsearch', 'Tailwind CSS'],
      aiUsage: 'Autoencoder neural network for unsupervised packet timing anomaly detection and isolation forest for lateral movement.',
      mainFeatures: [
        'Real-time PCAP stream ingestion and flow feature extraction (packet inter-arrival times, byte ratios)',
        'Encrypted C2 beaconing detection using Fourier transform periodicity analysis',
        'DNS tunneling and domain generation algorithm (DGA) classifier',
        'SOC analyst triage queue with MITRE ATT&CK tactic tagging',
        'Automated IP firewall rule generation for immediate threat containment'
      ],
      whyMatchesSkills: 'Combines low-level packet capture, statistical signal processing, and operational security triage.',
      innovationScore: 95,
      practicalityScore: 94,
      domain: 'Cybersecurity',
      createdAt: new Date().toISOString()
    },
    {
      id: 'sec-2-apiarmor',
      title: 'APIArmor — Dynamic REST & GraphQL Vulnerability & Shadow API Scanner',
      tagline: 'Automated fuzzing and Broken Object Level Authorization (BOLA) detection for cloud APIs',
      problem: 'OWASP reports that API authorization flaws (BOLA/BFLA) are the #1 attack vector in modern cloud applications, yet standard vulnerability scanners only test static web pages.',
      solution: 'An intelligent API security fuzzer that consumes OpenAPI/Swagger definitions or mirrors live traffic, generating stateful payload tests to detect horizontal privilege escalation and data leaks.',
      targetUsers: 'DevSecOps engineers, penetration testers, and backend cloud developers.',
      difficulty: 'Intermediate',
      estimatedDuration: '8 weeks',
      recommendedTechnologies: ['Python', 'React', 'FastAPI', 'Docker', 'PostgreSQL', 'Tailwind CSS'],
      aiUsage: 'Reinforcement learning fuzzer generating context-aware request mutation payloads to trigger unauthorized state transitions.',
      mainFeatures: [
        'OpenAPI specification parsing and automated mock credential session management',
        'Automated BOLA/IDOR test generation across tenant ID boundaries',
        'Shadow and undocumented API endpoint discovery from proxy traffic',
        'Interactive vulnerability dashboard with curl reproduction commands',
        'CI/CD pipeline GitHub Action integration for pull-request security gating'
      ],
      whyMatchesSkills: 'Directly reinforces secure web architecture, API protocols, and automated security testing.',
      innovationScore: 92,
      practicalityScore: 96,
      domain: 'Cybersecurity',
      createdAt: new Date().toISOString()
    },
    {
      id: 'sec-3-deepphish',
      title: 'DeepPhish Guard — Multimodal Phishing & Visual Domain Impersonation Defense',
      tagline: 'Browser extension and gateway analyzing visual page layout similarity and linguistic urgency manipulation',
      problem: 'Attackers deploy ephemeral phishing kits that use zero-day domains and obfuscated JavaScript to deceive both users and standard domain blocklists.',
      solution: 'A dual-engine detection system comparing rendered webpage visual snapshots against target brands using computer vision, while analyzing inbound email semantics for social engineering triggers.',
      targetUsers: 'Enterprise security teams, corporate employees, and Managed Service Providers (MSPs).',
      difficulty: 'Intermediate',
      estimatedDuration: '8 weeks',
      recommendedTechnologies: ['Python', 'Playwright', 'React', 'FastAPI', 'OpenCV', 'PyTorch', 'Tailwind CSS'],
      aiUsage: 'Siamese Neural Network for visual webpage logo/layout matching plus RoBERTa for deceptive social engineering NLP.',
      mainFeatures: [
        'Headless browser visual snapshot capture and perceptual hashing',
        'Brand impersonation detection comparing against top 500 targeted enterprise login portals',
        'Homograph and lookalike domain detector (punycode and character substitution)',
        'Linguistic urgency and credential-harvesting trigger classifier',
        'Interactive employee phishing incident breakdown and awareness education report'
      ],
      whyMatchesSkills: 'Blends computer vision, natural language processing, and practical browser automation.',
      innovationScore: 91,
      practicalityScore: 95,
      domain: 'Cybersecurity',
      createdAt: new Date().toISOString()
    },
    {
      id: 'sec-4-canaryransom',
      title: 'CanaryRansom — Deception-Based Ransomware Early Warning & Isolation Agent',
      tagline: 'High-speed filesystem canary monitoring with automatic process memory freezing',
      problem: 'Ransomware strains mutate file hashes continuously to bypass signature antivirus, successfully encrypting gigabytes of data before endpoint detection triggers.',
      solution: 'A lightweight endpoint deception agent that deploys decoy canary files across critical filesystem junctions, monitoring kernel filesystem I/O to instantly freeze offending process trees upon unauthorized modification.',
      targetUsers: 'System administrators, enterprise IT security personnel, and endpoint defense teams.',
      difficulty: 'Intermediate',
      estimatedDuration: '8 weeks',
      recommendedTechnologies: ['Python', 'C++', 'React', 'FastAPI', 'SQLite', 'Tailwind CSS'],
      aiUsage: 'Entropy rate anomaly detector scoring file byte distributions to identify high-entropy cryptographic transformations.',
      mainFeatures: [
        'Strategic canary honeyfile generation across user home and network shared directories',
        'Real-time filesystem event monitoring via OS notification hooks',
        'Instantaneous process tree freeze (SIGSTOP/SuspendProcess) upon canary alteration',
        'Shannon entropy calculator flagging rapid encryption attempts',
        'Centralized web administrative console showing endpoint fleet quarantine status'
      ],
      whyMatchesSkills: 'Demonstrates low-level OS interaction, cryptographic entropy detection, and reactive dashboard control.',
      innovationScore: 94,
      practicalityScore: 93,
      domain: 'Cybersecurity',
      createdAt: new Date().toISOString()
    },
    {
      id: 'sec-5-clouddrift',
      title: 'CloudDrift AI — AWS & GCP IAM Privilege Escalation Vector Graph Analyzer',
      tagline: 'Graph-based cloud identity security modeling dangerous permission combinations',
      problem: 'Complex cloud IAM hierarchies contain hidden transitive permissions that allow low-privilege service accounts to escalate themselves to full administrator access.',
      solution: 'A cloud security posture tool that models AWS/GCP IAM policies as a directed multigraph, executing pathfinding algorithms to uncover multi-hop privilege escalation routes.',
      targetUsers: 'Cloud architects, DevSecOps teams, and compliance auditors.',
      difficulty: 'Intermediate',
      estimatedDuration: '8 weeks',
      recommendedTechnologies: ['Python', 'NetworkX', 'React', 'FastAPI', 'Docker', 'Tailwind CSS'],
      aiUsage: 'Graph traversal and shortest-path heuristic algorithms identifying toxic permission combinations.',
      mainFeatures: [
        'Automated IAM policy ingestion and role-assumption graph construction',
        'Exploit chain discovery (e.g., PassRole + CreateLambdaFunction escalation paths)',
        'Interactive visual node graph showing cloud principals, roles, and resource bindings',
        'Least-privilege policy diff generator providing drop-in remediations',
        'CIS Benchmark and SOC 2 cloud compliance checklist verification'
      ],
      whyMatchesSkills: 'Highlights cloud architecture principles, discrete graph mathematics, and interactive visualization.',
      innovationScore: 90,
      practicalityScore: 96,
      domain: 'Cybersecurity',
      createdAt: new Date().toISOString()
    },
    {
      id: 'sec-6-authvault',
      title: 'AuthVault — Passwordless FIDO2 WebAuthn & Anomaly Authentication Gateway',
      tagline: 'Zero-knowledge biometric authentication service with contextual risk-based MFA step-up',
      problem: 'Credential stuffing, password reuse, and SMS OTP interception remain responsible for over 80% of unauthorized account takeovers.',
      solution: 'An authentication server implementing modern WebAuthn/FIDO2 hardware-backed cryptography, accompanied by contextual behavioral risk scoring (IP velocity, device fingerprint, typing cadence).',
      targetUsers: 'SaaS platforms, digital banking web applications, and identity providers.',
      difficulty: 'Beginner',
      estimatedDuration: '6 weeks',
      recommendedTechnologies: ['TypeScript', 'Node.js', 'React', 'PostgreSQL', 'Tailwind CSS'],
      aiUsage: 'Rule-based and logistic regression risk scoring evaluating device fingerprint deviations.',
      mainFeatures: [
        'Hardware passkey / TouchID / Windows Hello registration and assertion flow',
        'Contextual risk evaluation engine determining when to trigger step-up challenges',
        'Cryptographic public key verification and tamper-evident audit log',
        'User security settings portal with active session revocation',
        'Clean drop-in React authentication component library'
      ],
      whyMatchesSkills: 'Solidifies public-key cryptography, modern browser APIs, and bulletproof user session management.',
      innovationScore: 88,
      practicalityScore: 98,
      domain: 'Cybersecurity',
      createdAt: new Date().toISOString()
    }
  ],

  Education: [
    {
      id: 'edu-1-codementor',
      title: 'CodeMentor AI — Interactive AST Syntax & Algorithmic Bug Diagnostic Tutor',
      tagline: 'Pedagogical programming assistant providing Socratic debugging hints without spoiling answers',
      problem: 'Introductory computer science students get stuck on cryptic compiler errors and runtime logic flaws, while generative AI tools paste full answers that short-circuit the learning process.',
      solution: 'An educational IDE environment that parses student code into Abstract Syntax Trees, runs test cases, and uses constrained AI prompts to guide students toward fixing their own bugs step-by-step.',
      targetUsers: 'Computer science teaching assistants, coding bootcamps, and novice programmers.',
      difficulty: 'Intermediate',
      estimatedDuration: '8 weeks',
      recommendedTechnologies: ['Python', 'TypeScript', 'React', 'FastAPI', 'Docker', 'Monaco Editor', 'Tailwind CSS'],
      aiUsage: 'Tree-sitter AST parsing coupled with constrained LLM prompting delivering Socratic progressive hints.',
      mainFeatures: [
        'Browser-based Monaco code editor supporting Python, C++, and JavaScript',
        'Isolated sandboxed test-runner executing student submissions securely in Docker',
        'Three-tiered progressive hint system (Conceptual Hint -> Clue -> Targeted Code Line)',
        'Common misconception diagnostic engine identifying off-by-one errors and infinite recursion',
        'Teacher analytics dashboard highlighting concepts causing the highest class struggle'
      ],
      whyMatchesSkills: 'Combines compiler abstract syntax trees, sandboxed code execution, and interactive IDE engineering.',
      innovationScore: 94,
      practicalityScore: 97,
      domain: 'Education',
      createdAt: new Date().toISOString()
    },
    {
      id: 'edu-2-masterygraph',
      title: 'MasteryGraph — Knowledge Graph Adaptive Learning & Prerequisite Pathing',
      tagline: 'Concept dependency modeling generating personalized curriculum pathways based on student diagnostic gaps',
      problem: 'One-size-fits-all curricula leave struggling students behind when foundational math/science concepts are missed, while advanced students experience boredom.',
      solution: 'A learning platform modeling course syllabi as a directed acyclic knowledge graph, diagnosing student conceptual misconceptions through dynamic quizzes and charting optimal prerequisite study paths.',
      targetUsers: 'STEM university departments, online course providers, and secondary school educators.',
      difficulty: 'Intermediate',
      estimatedDuration: '8 weeks',
      recommendedTechnologies: ['Python', 'React', 'FastAPI', 'Neo4j', 'D3.js', 'PostgreSQL', 'Tailwind CSS'],
      aiUsage: 'Item Response Theory (IRT) Bayesian estimation for student latent knowledge state assessment.',
      mainFeatures: [
        'Interactive visual concept dependency tree with mastery node heatmaps',
        'Adaptive diagnostic quiz generator that zeros in on specific prerequisite gaps',
        'Personalized daily study path generator with dynamic time estimations',
        'Spaced repetition flashcard and problem review scheduler',
        'Instructor curriculum bottleneck visualizer showing where students drop off'
      ],
      whyMatchesSkills: 'Merges graph algorithms, cognitive psychometrics, and engaging D3 data visualizations.',
      innovationScore: 91,
      practicalityScore: 95,
      domain: 'Education',
      createdAt: new Date().toISOString()
    },
    {
      id: 'edu-3-polyglotclass',
      title: 'PolyglotClass — Real-Time Multilingual Lecture Translation & Note Synthesizer',
      tagline: 'Live classroom speech transcription with synchronized multilingual subtitles and slide summaries',
      problem: 'International students studying in foreign languages face high cognitive overload keeping up with fast lecture speech, technical terminology, and simultaneous note-taking.',
      solution: 'A classroom companion tool that streams instructor microphone audio through speech-to-text models, translates technical jargon accurately into 15 languages, and produces synchronized markdown notes.',
      targetUsers: 'International university students, academic accessibility centers, and conference attendees.',
      difficulty: 'Intermediate',
      estimatedDuration: '8 weeks',
      recommendedTechnologies: ['Python', 'Whisper', 'React', 'FastAPI', 'WebSockets', 'Tailwind CSS'],
      aiUsage: 'OpenAI Whisper for streaming speech transcription and specialized glossary-grounded neural machine translation.',
      mainFeatures: [
        'Real-time low-latency speech transcription with dual-language display (Original + Translated)',
        'Domain-specific technical glossary pinning (ensures scientific terms are not mistranslated)',
        'Synchronized audio-to-text transcript alignment with searchable timestamps',
        'Automated post-lecture key takeaway and summary card generation in Markdown',
        'Exportable flashcard deck generation (Anki-compatible format)'
      ],
      whyMatchesSkills: 'Capitalizes on streaming audio processing, WebSocket networking, and modern linguistic AI.',
      innovationScore: 92,
      practicalityScore: 96,
      domain: 'Education',
      createdAt: new Date().toISOString()
    },
    {
      id: 'edu-4-examprivacy',
      title: 'ExamPrivacy Guard — Edge-Based Privacy-Preserving Exam Integrity Monitor',
      tagline: 'Client-side webcam gaze and secondary screen anomaly detector with zero cloud video recording',
      problem: 'Commercial remote proctoring software invades student privacy by uploading sensitive bedroom video recordings to third-party offshore reviewers.',
      solution: 'An edge-native proctoring engine executing face orientation and gaze tracking entirely in the student browser via WebAssembly, dispatching only timestamped anomaly telemetry.',
      targetUsers: 'Universities holding online examinations, certification bodies, and distance-learning institutions.',
      difficulty: 'Intermediate',
      estimatedDuration: '8 weeks',
      recommendedTechnologies: ['TypeScript', 'Python', 'React', 'MediaPipe', 'WebAssembly', 'FastAPI', 'Tailwind CSS'],
      aiUsage: 'MediaPipe Face Mesh running client-side to calculate head pose pitch/yaw/roll and iris gaze vectors.',
      mainFeatures: [
        'Zero-video-upload architecture: video stream never leaves local device memory',
        'Off-screen gaze and prolonged distraction temporal tracking',
        'Secondary display or unauthorized device presence detection',
        'Proctor review timeline highlighting only flagged suspicious intervals',
        'Transparent student privacy dashboard explaining every logged event'
      ],
      whyMatchesSkills: 'Emphasizes client-side computer vision, privacy-first software architecture, and real-time event analytics.',
      innovationScore: 93,
      practicalityScore: 94,
      domain: 'Education',
      createdAt: new Date().toISOString()
    },
    {
      id: 'edu-5-peerreview',
      title: 'PeerReview Matrix — Blind Double-Peer Assessment & Calibrated Grading Engine',
      tagline: 'Algorithmic peer evaluation distribution with reviewer reliability scoring and dispute resolution',
      problem: 'Grading open-ended engineering project designs in large university courses takes weeks, while standard peer grading suffers from severe grader leniency and collusion.',
      solution: 'A double-blind peer review platform using Bayesian peer calibration algorithms to normalize tough vs lenient student graders, generating reliable consensus scores with minimal instructor overhead.',
      targetUsers: 'University professors, teaching assistants in large lecture classes, and academic course designers.',
      difficulty: 'Beginner',
      estimatedDuration: '6 weeks',
      recommendedTechnologies: ['Python', 'React', 'FastAPI', 'PostgreSQL', 'Tailwind CSS'],
      aiUsage: 'Bayesian peer calibration algorithm (PeerRank / Dawid-Skene) weighting peer reviews by grader consistency.',
      mainFeatures: [
        'Double-blind submission anonymization and rubric-guided review workflow',
        'Grader reliability scoring (identifying outlier harsh or uncalibrated reviewers)',
        'Automated dispute escalation when peer grades diverge by more than 20%',
        'Constructive feedback length and sentiment validation (prevents lazy 1-word reviews)',
        'Grade distribution analytics and CSV LMS export (Canvas / Moodle compatible)'
      ],
      whyMatchesSkills: 'Solidifies relational database transactions, statistical normalization algorithms, and academic UX.',
      innovationScore: 89,
      practicalityScore: 97,
      domain: 'Education',
      createdAt: new Date().toISOString()
    },
    {
      id: 'edu-6-accessibility',
      title: 'DyslexiaRead AI — Adaptive Typography & Multi-Sensory Reading Assistant',
      tagline: 'Web reading companion with syllable segmentation, text-to-speech, and personalized letter spacing',
      problem: 'Neurodivergent students and learners with dyslexia experience severe visual crowding and phonological processing bottlenecks when reading standard web course materials.',
      solution: 'An assistive reading web extension and reader portal that applies syllable hyphenation, bionic reading fixation points, customizable typeface kerning, and word-by-word synchronized audio narration.',
      targetUsers: 'Students with dyslexia or ADHD, adult literacy learners, and university accessibility coordinators.',
      difficulty: 'Beginner',
      estimatedDuration: '6 weeks',
      recommendedTechnologies: ['TypeScript', 'React', 'Web Speech API', 'Tailwind CSS', 'FastAPI'],
      aiUsage: 'Phonetic syllable tokenization and text complexity scoring (Flesch-Kincaid grade level).',
      mainFeatures: [
        'One-click article cleanup converting cluttered web articles into distraction-free reading mode',
        'Bionic reading formatting highlighting initial word syllables to guide saccadic eye movement',
        'Synchronized word-level text-to-speech highlighting using the Web Speech API',
        'Customizable visual accommodations (OpenDyslexic font, line height, background tinting)',
        'Vocabulary builder saving difficult words into an interactive audio dictionary'
      ],
      whyMatchesSkills: 'Demonstrates deep empathy in accessible frontend design, browser APIs, and typography engineering.',
      innovationScore: 90,
      practicalityScore: 98,
      domain: 'Education',
      createdAt: new Date().toISOString()
    }
  ],

  Agriculture: [
    {
      id: 'ag-1-agrovision',
      title: 'AgroVision Drone — Multispectral Crop Blight & Foliar Disease Segmentation',
      tagline: 'High-resolution aerial and handheld plant pathology detector with automated severity heatmaps',
      problem: 'Foliar diseases such as early blight, rust, and powdery mildew can destroy 40% of crop yields before farmers notice visible field-wide discoloration.',
      solution: 'A computer vision inspection system that processes smartphone or drone field photos, segmenting diseased leaf lesions and estimating disease progression percentage to prescribe targeted fungicide applications.',
      targetUsers: 'Agronomists, commercial crop farmers, and agricultural extension field officers.',
      difficulty: 'Intermediate',
      estimatedDuration: '8 weeks',
      recommendedTechnologies: ['Python', 'YOLOv8', 'PyTorch', 'React', 'FastAPI', 'OpenCV', 'Tailwind CSS'],
      aiUsage: 'Instance segmentation with YOLOv8-Seg trained on PlantVillage and field imagery to quantify necrotic leaf area.',
      mainFeatures: [
        'Handheld smartphone and drone orthomosaic imagery upload',
        'Real-time leaf disease classification across 14 staple crop species',
        'Lesion area calculation calculating precise disease severity index (DSI)',
        'Geo-tagged field map showing disease outbreak clusters with GPS coordinates',
        'Recommended chemical and organic treatment dosage calculator'
      ],
      whyMatchesSkills: 'Applies deep learning computer vision, image processing, and agricultural spatial mapping.',
      innovationScore: 93,
      practicalityScore: 95,
      domain: 'Agriculture',
      createdAt: new Date().toISOString()
    },
    {
      id: 'ag-2-lorasoil',
      title: 'LoRaSoil IoT — Smart Soil Moisture & Evapotranspiration Irrigation Controller',
      tagline: 'Solar-powered wireless sensor mesh calculating precise micro-irrigation schedules to save 35% water',
      problem: 'Farmers in water-scarce regions over-irrigate by up to 40% using fixed timers, wasting groundwater and leaching fertilizers into water tables.',
      solution: 'A LoRaWAN sensor network collecting multi-depth soil moisture, ambient humidity, and solar radiation to compute daily Penman-Monteith crop water requirements and automate solenoid valve schedules.',
      targetUsers: 'Orchard managers, vineyard operators, and precision greenhouse growers.',
      difficulty: 'Intermediate',
      recommendedTechnologies: ['Python', 'C++', 'React', 'FastAPI', 'MQTT', 'TimescaleDB', 'Tailwind CSS'],
      estimatedDuration: '8 weeks',
      aiUsage: 'Gradient boosted trees predicting soil water depletion curves 48 hours in advance using weather forecasts.',
      mainFeatures: [
        'LoRaWAN telemetry ingestion from distributed multi-node soil probes (10cm, 30cm, 60cm)',
        'Daily reference evapotranspiration (ET0) automated calculation',
        'Smart irrigation scheduling algorithm minimizing water waste based on soil field capacity',
        'Interactive farm field map with moisture contour heatmaps',
        'Automated SMS emergency alerts for pump pressure failure or severe drought stress'
      ],
      whyMatchesSkills: 'Connects embedded IoT communication, environmental time-series data, and web dashboards.',
      innovationScore: 92,
      practicalityScore: 96,
      domain: 'Agriculture',
      createdAt: new Date().toISOString()
    },
    {
      id: 'ag-3-yieldforecast',
      title: 'HarvestYield AI — Satellite NDVI & Weather Ensemble Crop Yield Forecaster',
      tagline: 'Multi-temporal satellite vegetation index analysis predicting harvest volume 6 weeks before harvest',
      problem: 'Agricultural cooperatives and food processors struggle with supply chain logistics and pricing volatility because harvest yield forecasts rely on subjective visual inspections.',
      solution: 'A predictive platform integrating Sentinel-2 multispectral satellite imagery (NDVI/EVI indices) with historical meteorological records to forecast field-level harvest yields with high accuracy.',
      targetUsers: 'Farming cooperatives, grain terminal operators, and crop insurance underwriters.',
      difficulty: 'Intermediate',
      estimatedDuration: '8 weeks',
      recommendedTechnologies: ['Python', 'Google Earth Engine API', 'React', 'FastAPI', 'Scikit-learn', 'Leaflet', 'Tailwind CSS'],
      aiUsage: 'Temporal convolutional network (TCN) trained on multi-week satellite vegetation reflectance curves.',
      mainFeatures: [
        'Interactive farm boundary polygon drawing tool using Leaflet mapping',
        'Automated Sentinel-2 satellite imagery cloud-masked NDVI time-series extraction',
        'Historical weather data correlation (Growing Degree Days, cumulative precipitation)',
        'Harvest yield projection per hectare with historical benchmark comparisons',
        'Crop insurance risk assessment score and anomaly report generator'
      ],
      whyMatchesSkills: 'Combines geospatial satellite data pipelines, regression modeling, and GIS mapping.',
      innovationScore: 91,
      practicalityScore: 94,
      domain: 'Agriculture',
      createdAt: new Date().toISOString()
    },
    {
      id: 'ag-4-smartsilo',
      title: 'SmartSilo — Acoustic & Thermal Grain Storage Spoilage & Pest Early Warning',
      tagline: 'Non-invasive acoustic sensor array detecting weevil infestations and hot-spot mould in grain bins',
      problem: 'Post-harvest grain storage suffers up to 15% losses annually due to undetected insect larvae activity and moisture hot-spots deep inside large storage silos.',
      solution: 'An acoustic and thermal telemetry monitoring system placed throughout grain silos that isolates the acoustic bio-frequencies of feeding pests and tracks temperature spikes before spoilage spreads.',
      targetUsers: 'Grain elevator operators, food security warehouses, and commercial farmers.',
      difficulty: 'Advanced',
      estimatedDuration: '10 weeks',
      recommendedTechnologies: ['Python', 'C++', 'React', 'FastAPI', 'WebSockets', 'Librosa', 'Tailwind CSS'],
      aiUsage: 'Convolutional neural network audio spectrogram classifier distinguishing pest feeding sounds from ambient machinery noise.',
      mainFeatures: [
        'Acoustic signal processing isolating low-decibel bioacoustic larvae rustling sounds',
        '3D temperature and humidity spatial interpolation visualizing silo internal hot spots',
        'Aeration fan automation trigger to cool heating grain bins dynamically',
        'Estimated shelf-life and safe storage duration countdown timer',
        'Centralized silo fleet monitor with urgent audio warning indicators'
      ],
      whyMatchesSkills: 'Excels at audio DSP, 3D sensor interpolation, and high-impact food security applications.',
      innovationScore: 95,
      practicalityScore: 91,
      domain: 'Agriculture',
      createdAt: new Date().toISOString()
    },
    {
      id: 'ag-5-agridirect',
      title: 'AgriDirect — Transparent Farm-to-Wholesaler Reverse Auction & Price Forecaster',
      tagline: 'Disintermediating agricultural middle-men with fair-price predictive intelligence and bulk bidding',
      problem: 'Smallholder farmers receive only 20-30% of consumer produce prices due to predatory middle-men and lack of transparent market pricing information.',
      solution: 'A mobile-first marketplace where farmers list upcoming harvest volumes, view predictive price forecasts for nearby wholesale markets, and conduct reverse-bidding auctions with verified buyers.',
      targetUsers: 'Smallholder farming groups, wholesale grocery buyers, and agricultural market organizers.',
      difficulty: 'Beginner',
      estimatedDuration: '6 weeks',
      recommendedTechnologies: ['Python', 'React', 'FastAPI', 'PostgreSQL', 'Tailwind CSS'],
      aiUsage: 'Time-series forecasting (Prophet/ARIMA) predicting wholesale mandi prices based on seasonal arrival trends.',
      mainFeatures: [
        'Simple harvest listing workflow optimized for mobile connectivity and local languages',
        'Nearby wholesale market price tracker with 7-day trend forecasts',
        'Transparent buyer bidding portal with automated escrow payment milestones',
        'Aggregated local transport pooling to reduce logistics costs for small farmers',
        'Fair-pricing certification badge verifying farmer compensation'
      ],
      whyMatchesSkills: 'Pairs practical marketplace CRUD architecture with price forecasting and accessible design.',
      innovationScore: 89,
      practicalityScore: 98,
      domain: 'Agriculture',
      createdAt: new Date().toISOString()
    },
    {
      id: 'ag-6-precisionspray',
      title: 'PrecisionSpray AI — Edge Computer Vision Targeted Weed vs Crop Spot Sprayer',
      tagline: 'High-speed camera nozzle controller targeting broadleaf weeds to reduce pesticide consumption by 70%',
      problem: 'Conventional broadcast crop spraying douses entire fields with expensive herbicides, contaminating soil biology and groundwater while building weed chemical resistance.',
      solution: 'A real-time vision classifier running on an edge compute board attached to tractor boom arms that detects weeds in real time and triggers pulse-width spray solenoids only on target weeds.',
      targetUsers: 'Agricultural machinery manufacturers, custom applicators, and organic transitional farmers.',
      difficulty: 'Advanced',
      estimatedDuration: '10 weeks',
      recommendedTechnologies: ['C++', 'Python', 'OpenCV', 'TensorRT', 'React', 'FastAPI', 'Tailwind CSS'],
      aiUsage: 'Quantized MobileNetV3-YOLO model executing real-time crop vs weed bounding box inference under 20ms.',
      mainFeatures: [
        'Ultra-low latency frame processing (60 FPS on edge accelerator)',
        'Weed vs crop classification under varying sun angles and soil types',
        'Simulated GPIO solenoid pulse trigger with variable droplet size compensation',
        'Chemical savings ledger tracking liters of herbicide saved per hectare',
        'Interactive field weed distribution density heatmap'
      ],
      whyMatchesSkills: 'Showcases edge computing optimization, hardware timing interfaces, and environmental sustainability.',
      innovationScore: 96,
      practicalityScore: 90,
      domain: 'Agriculture',
      createdAt: new Date().toISOString()
    }
  ],

  'Smart City': [
    {
      id: 'sc-1-trafficwave',
      title: 'TrafficWave AI — Reinforcement Learning Adaptive Traffic Light Controller',
      tagline: 'Decentralized intersection signal timing optimization reducing urban vehicle wait times by 28%',
      problem: 'Fixed-schedule traffic lights cause severe vehicle idling, smog accumulation, and emergency response delays during unexpected congestion surges.',
      solution: 'An adaptive traffic control simulator and edge controller using deep reinforcement learning that dynamically adjusts green light duration based on camera vehicle queue lengths and pedestrian buttons.',
      targetUsers: 'Municipal transportation departments, urban planners, and smart city infrastructure teams.',
      difficulty: 'Advanced',
      estimatedDuration: '10 weeks',
      recommendedTechnologies: ['Python', 'PyTorch', 'SUMO Simulator', 'React', 'FastAPI', 'WebSockets', 'Tailwind CSS'],
      aiUsage: 'Deep Q-Network (DQN) with multi-agent coordination optimizing intersection vehicle throughput and delay penalty.',
      mainFeatures: [
        'SUMO traffic simulation integration with live browser canvas rendering',
        'Real-time vehicle queue length and waiting time calculation',
        'Priority green-wave corridor triggering for approaching emergency emergency vehicles',
        'CO2 emission reduction tracker estimating fuel saved from reduced idling',
        'Manual override and fail-safe safety interlock dashboard for traffic engineers'
      ],
      whyMatchesSkills: 'Blends reinforcement learning, systems simulation, and real-time interactive canvas controls.',
      innovationScore: 96,
      practicalityScore: 92,
      domain: 'Smart City',
      createdAt: new Date().toISOString()
    },
    {
      id: 'sc-2-acousticecho',
      title: 'AcousticEcho Dispatch — Triangulated Urban Emergency Audio Localizer',
      tagline: 'Multi-microphone acoustic triangulation detecting vehicle collisions and gunshots under 2 seconds',
      problem: 'Critical urban emergencies often go unreported for vital minutes because witnesses freeze or bystander effect delays 911 calls.',
      solution: 'An acoustic sensor array running audio classification and Time Difference of Arrival (TDoA) hyperbolic multilateration to pinpoint incident GPS coordinates and alert dispatchers automatically.',
      targetUsers: 'City emergency dispatchers (911), municipal safety directors, and campus security forces.',
      difficulty: 'Advanced',
      estimatedDuration: '10 weeks',
      recommendedTechnologies: ['Python', 'C++', 'React', 'FastAPI', 'WebSockets', 'Leaflet', 'Tailwind CSS'],
      aiUsage: '1D-CNN audio classifier detecting glass break, vehicle tire screech, collision impact, and gunshots.',
      mainFeatures: [
        'Multi-sensor audio stream ingestion with ambient urban noise suppression',
        'Hyperbolic TDoA multilateration calculating emergency coordinates within 15 meters',
        'Dispatcher incident screen with audio spectrogram playback and verification button',
        'Nearest emergency response vehicle dispatch routing recommendation',
        'Historical city acoustic incident density heatmap'
      ],
      whyMatchesSkills: 'Demonstrates spatial physics math, audio machine learning, and mapping visualization.',
      innovationScore: 95,
      practicalityScore: 91,
      domain: 'Smart City',
      createdAt: new Date().toISOString()
    },
    {
      id: 'sc-3-greenfleet',
      title: 'GreenFleet — Smart Municipal Waste Collection Dynamic Route Optimizer',
      tagline: 'Ultrasonic bin fill-level telemetry with dynamic vehicle routing to slash municipal fuel costs',
      problem: 'City garbage trucks drive fixed daily routes regardless of whether dumpsters are overflowing or empty, wasting diesel and leaving full bins unserviced.',
      solution: 'An integrated IoT and logistics platform that receives ultrasonic fill-level readings from smart trash bins and recalculates the most fuel-efficient truck collection route each morning.',
      targetUsers: 'Municipal sanitation departments, waste management contractors, and city sustainability directors.',
      difficulty: 'Intermediate',
      estimatedDuration: '8 weeks',
      recommendedTechnologies: ['Python', 'OR-Tools', 'React', 'FastAPI', 'PostgreSQL', 'Leaflet', 'Tailwind CSS'],
      aiUsage: 'Capacitated Vehicle Routing Problem with Time Windows (CVRPTW) optimization via Google OR-Tools.',
      mainFeatures: [
        'Smart bin fill-level simulation and hardware sensor API ingestion',
        'Automated morning route generation skipping bins under 70% fill capacity',
        'Turn-by-turn navigation preview for truck drivers with weight capacity constraints',
        'Municipal fuel savings and carbon reduction analytics',
        'Citizen reporting portal for illegal dumping or damaged bin requests'
      ],
      whyMatchesSkills: 'Applies combinatorial optimization algorithms, spatial mapping, and municipal operational design.',
      innovationScore: 90,
      practicalityScore: 97,
      domain: 'Smart City',
      createdAt: new Date().toISOString()
    },
    {
      id: 'sc-4-urbanheat',
      title: 'UrbanHeat Mapper — Satellite & Micro-Climate Heat Island Alleviation Simulator',
      tagline: 'High-resolution urban surface temperature modeling prioritizing tree canopy and cool-roof investments',
      problem: 'Dense urban areas experience heat island temperatures up to 7°C hotter than surrounding areas, causing heatstroke risks in low-income neighborhoods with minimal tree cover.',
      solution: 'A geospatial urban planning tool combining Landsat thermal imagery, building heights, and surface albedo to model heat vulnerability and simulate the cooling impact of proposed green roofs and tree planting.',
      targetUsers: 'Urban planners, city forestry departments, and climate adaptation officers.',
      difficulty: 'Intermediate',
      estimatedDuration: '8 weeks',
      recommendedTechnologies: ['Python', 'GeoPandas', 'React', 'FastAPI', 'Leaflet', 'Recharts', 'Tailwind CSS'],
      aiUsage: 'Spatial regression predicting neighborhood micro-temperatures based on canopy density and building density.',
      mainFeatures: [
        'City block level thermal vulnerability index calculation',
        'Interactive intervention sandbox: draw proposed parks or reflective roofs to see projected cooling',
        'Socioeconomic demographic overlay identifying vulnerable senior citizen populations',
        'Cost-benefit ROI analysis comparing tree canopy expansion against energy grid savings',
        'Exportable municipal climate adaptation priority report'
      ],
      whyMatchesSkills: 'Merges geospatial analysis, climate simulation, and intuitive civic planning tools.',
      innovationScore: 92,
      practicalityScore: 94,
      domain: 'Smart City',
      createdAt: new Date().toISOString()
    },
    {
      id: 'sc-5-gridbalance',
      title: 'GridBalance EV — Decentralized Smart EV Charging Load Balancing Protocol',
      tagline: 'Real-time neighborhood transformer protection coordinating EV charging to avoid grid blackouts',
      problem: 'As residential electric vehicle adoption surges, simultaneous 7kW level-2 home charging in evening hours overloads neighborhood substation transformers.',
      solution: 'An intelligent load coordination service that communicates with home EV chargers, dynamically allocating charging wattage based on transformer capacity, electricity tariffs, and departure times.',
      targetUsers: 'Electric utility operators, smart charger networks, and municipal energy managers.',
      difficulty: 'Intermediate',
      estimatedDuration: '8 weeks',
      recommendedTechnologies: ['Python', 'FastAPI', 'React', 'WebSockets', 'PostgreSQL', 'Tailwind CSS'],
      aiUsage: 'Linear programming / constrained optimization balancing grid peak loads while satisfying vehicle state-of-charge deadlines.',
      mainFeatures: [
        'Substation transformer capacity simulation with real-time overload alerts',
        'Dynamic charging rate allocation (smooths the 6pm-9pm residential peak into off-peak hours)',
        'Driver preference dashboard: enter required departure time and target battery percentage',
        'Dynamic time-of-use pricing calculator highlighting driver cost savings',
        'Emergency fast-charge override option with priority queuing'
      ],
      whyMatchesSkills: 'Highlights constrained resource allocation algorithms, electrical grid modeling, and modern web UI.',
      innovationScore: 91,
      practicalityScore: 96,
      domain: 'Smart City',
      createdAt: new Date().toISOString()
    },
    {
      id: 'sc-6-floodsense',
      title: 'FloodSense — Ultrasonic River Gauge & Urban Runoff Flash Flood Early Warning',
      tagline: 'Community solar ultrasonic water level monitors predicting road inundation 45 minutes ahead',
      problem: 'Flash floods in urban underpasses and stormwater canals cause fatal car entrapments within minutes of severe cloudbursts before traditional weather alerts update.',
      solution: 'A low-cost ultrasonic water level telemetry node network monitoring storm drains and culverts, computing hydrological runoff models to dispatch automated barrier warnings before roads submerge.',
      targetUsers: 'City flood response teams, police dispatchers, and commuter navigation services.',
      difficulty: 'Beginner',
      estimatedDuration: '6 weeks',
      recommendedTechnologies: ['Python', 'FastAPI', 'React', 'SQLite', 'Leaflet', 'Tailwind CSS'],
      aiUsage: 'Hydrological runoff regression forecasting water crest height based on upstream rainfall rates.',
      mainFeatures: [
        'Real-time ultrasonic sensor stream ingestion with baseline riverbed filtering',
        'Interactive city map displaying rising water levels across bridges, canals, and underpasses',
        'Automated 3-tier warning thresholds (Advisory / Warning / Evacuate)',
        'Public commuter road closure status feed with alternative route recommendations',
        'Automated SMS alert trigger to local residents in flood-prone zones'
      ],
      whyMatchesSkills: 'Solidifies telemetry ingestion, hydrological threshold math, and vital public safety alert UX.',
      innovationScore: 89,
      practicalityScore: 98,
      domain: 'Smart City',
      createdAt: new Date().toISOString()
    }
  ],

  Environment: [
    {
      id: 'env-1-wildfiresentinel',
      title: 'WildfireSentinel — Thermal Infrared & Smoke Early Detection Watchtower',
      tagline: 'Computer vision watchtower analyzing panoramic camera feeds for early smoke plume ignition',
      problem: 'Wildfires that are caught within the first 15 minutes can be extinguished with minimal acreage loss, but delayed detection in remote forests leads to uncontrollable megafires.',
      solution: 'An automated vision pipeline analyzing high-elevation panoramic optical and thermal camera feeds, detecting smoke plumes and thermal anomalies while filtering cloud shadows and dust storms.',
      targetUsers: 'Forestry services, wildland firefighting teams, and regional emergency management agencies.',
      difficulty: 'Intermediate',
      estimatedDuration: '8 weeks',
      recommendedTechnologies: ['Python', 'YOLOv8', 'OpenCV', 'React', 'FastAPI', 'Leaflet', 'Tailwind CSS'],
      aiUsage: 'YOLOv8 custom fine-tuned on smoke plumes and thermal signatures with temporal motion verification.',
      mainFeatures: [
        '360-degree panoramic camera feed tiling and anomaly detection',
        'False alarm suppression distinguishing moving clouds and fog from expanding smoke plumes',
        'Triangulated wildfire GPS localization using dual watchtower camera angles',
        'Integrated weather telemetry: wind speed, direction, and fire spread projection cone',
        'Instant alert dispatch with zoomable visual evidence snapshots'
      ],
      whyMatchesSkills: 'Applies real-time video analytics, triangulation geometry, and life-saving environmental response.',
      innovationScore: 95,
      practicalityScore: 93,
      domain: 'Environment',
      createdAt: new Date().toISOString()
    },
    {
      id: 'env-2-carbonledger',
      title: 'CarbonLedger — Scope 1/2/3 Supply Chain Carbon Emission Accounting & Audit',
      tagline: 'Automated greenhouse gas protocol accounting from utility bills, freight logs, and supplier records',
      problem: 'Corporations face stringent regulatory penalties under ESG disclosure mandates, but calculating complex Scope 3 supplier carbon footprints takes months of error-prone spreadsheets.',
      solution: 'An automated carbon accounting platform that ingests ERP purchase orders, energy invoices, and shipping waybills, applying verified DEFRA/EPA emission factors to produce verifiable carbon balance sheets.',
      targetUsers: 'Corporate sustainability officers, ESG auditors, and supply chain managers.',
      difficulty: 'Intermediate',
      estimatedDuration: '8 weeks',
      recommendedTechnologies: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'Recharts', 'Tailwind CSS'],
      aiUsage: 'Natural language classification mapping unstructured procurement items to standard GHG Protocol emission factor categories.',
      mainFeatures: [
        'Multi-format invoice and bill parser extracting kWh, fuel liters, and flight miles',
        'Standardized Scope 1, Scope 2 (market/location based), and Scope 3 calculations',
        'Interactive Sankey and waterfall charts showing emissions hotspots across the supply chain',
        'Decarbonization scenario simulator: project emissions after switching to green energy',
        'Audit-ready export conforming to SEC and EU CSRD reporting standards'
      ],
      whyMatchesSkills: 'Bridges enterprise data ingestion, domain-specific regulatory logic, and rich financial-grade charting.',
      innovationScore: 90,
      practicalityScore: 97,
      domain: 'Environment',
      createdAt: new Date().toISOString()
    },
    {
      id: 'env-3-microgridspark',
      title: 'MicroGrid Spark — Solar & Battery Energy Storage Peak-Shaving Optimizer',
      tagline: 'Machine learning energy dispatch coordinating solar PV and lithium battery storage',
      problem: 'Commercial facilities pay up to 50% of their electricity bills in high peak-demand surcharges, failing to discharge their batteries at the exact moments of maximum grid tariff.',
      solution: 'An intelligent energy management system that forecasts building load and rooftop solar generation, executing battery charge/discharge cycles to flatten peak demand and minimize energy costs.',
      targetUsers: 'Commercial facility managers, solar developers, and microgrid operators.',
      difficulty: 'Intermediate',
      estimatedDuration: '8 weeks',
      recommendedTechnologies: ['Python', 'SciPy', 'React', 'FastAPI', 'TimescaleDB', 'Recharts', 'Tailwind CSS'],
      aiUsage: 'LSTM recurrent neural network predicting 24-hour solar irradiance and building power load.',
      mainFeatures: [
        'Real-time power meter telemetry ingestion (Solar Generation, Battery SoC, Building Load)',
        'Dynamic peak-shaving dispatch algorithm discharging battery during high tariff windows',
        'Battery health degradation model balancing financial savings against cell cycle longevity',
        'Interactive power flow diagram showing real-time kilowatt distribution',
        'Monthly electricity bill savings and utility peak demand penalty reduction ledger'
      ],
      whyMatchesSkills: 'Combines renewable energy physical modeling, time-series forecasting, and interactive dashboard visuals.',
      innovationScore: 93,
      practicalityScore: 95,
      domain: 'Environment',
      createdAt: new Date().toISOString()
    },
    {
      id: 'env-4-oceanplastic',
      title: 'OceanPlastic Scout — Autonomous Surface Drone Floating Marine Debris Classifier',
      tagline: 'Edge computer vision identifying and mapping coastal macro-plastic debris concentrations',
      problem: 'Marine plastic pollution clogs coastal estuaries and endangers wildlife, yet cleanup operations lack actionable maps showing where floating plastic converges.',
      solution: 'A lightweight vision model deployable on solar autonomous catamarans or patrol boats that segments floating bottles, fishing nets, and styrofoam, creating geo-referenced plastic density maps.',
      targetUsers: 'Marine conservation NGOs, coastal municipalities, and harbor cleanup operations.',
      difficulty: 'Intermediate',
      estimatedDuration: '8 weeks',
      recommendedTechnologies: ['Python', 'YOLOv8', 'React', 'FastAPI', 'Leaflet', 'Tailwind CSS'],
      aiUsage: 'Quantized YOLOv8 edge model classifying marine debris categories on choppy water surfaces.',
      mainFeatures: [
        'Real-time floating debris classification (PET bottles, ghost nets, bags, packaging)',
        'GPS-tagged plastic pollution hotspot density mapping',
        'Water surface glare and reflection suppression filtering',
        'Cumulative cleanup weight estimation based on object count and volume',
        'Citizen science mobile upload portal to log beach cleanup findings'
      ],
      whyMatchesSkills: 'Demonstrates environmental computer vision, spatial mapping, and tangible ocean impact.',
      innovationScore: 94,
      practicalityScore: 92,
      domain: 'Environment',
      createdAt: new Date().toISOString()
    },
    {
      id: 'env-5-bioacoustic',
      title: 'BioAcoustic Forest — Endangered Bird & Pollinator Acoustic Census Node',
      tagline: 'Passive acoustic monitoring classifying wildlife biodiversity species calls in native habitats',
      problem: 'Tracking wildlife populations in remote rainforests requires expensive human ecological expeditions that are infrequent and disruptive to sensitive wildlife.',
      solution: 'An acoustic monitoring station that analyzes audio recordings, using machine learning classifiers to identify bird species calls, amphibians, and illegal chainsaw activity in real time.',
      targetUsers: 'Conservation biologists, wildlife reserve wardens, and environmental research institutes.',
      difficulty: 'Advanced',
      estimatedDuration: '10 weeks',
      recommendedTechnologies: ['Python', 'PyTorch', 'Librosa', 'React', 'FastAPI', 'Tailwind CSS'],
      aiUsage: 'Convolutional neural network fine-tuned on BirdCLEF audio spectrograms with threshold confidence filtering.',
      mainFeatures: [
        'Passive audio recording ingestion with automated noise and rain filtration',
        'Multi-species acoustic bird song and amphibian call identification',
        'Poaching alert: instant detection of gunshots, motor vehicles, or chainsaw frequencies',
        'Biodiversity Shannon-Wiener index automated calculation over seasonal recording sets',
        'Interactive audio player with synchronized frequency spectrogram highlights'
      ],
      whyMatchesSkills: 'Emphasizes audio feature engineering, deep learning classification, and ecological preservation.',
      innovationScore: 95,
      practicalityScore: 90,
      domain: 'Environment',
      createdAt: new Date().toISOString()
    },
    {
      id: 'env-6-aquaspectra',
      title: 'AquaSpectra IoT — Low-Cost River Water Purity & Heavy Metal Early Warning',
      tagline: 'Multiparameter optical sensor node detecting industrial effluent and turbidity surges',
      problem: 'Industrial facilities illegally dump untreated chemical wastewater into rivers during nighttime or rainstorms, evading infrequent monthly government grab-sample tests.',
      solution: 'A floating solar IoT telemetry buoy measuring pH, electrical conductivity, dissolved oxygen, and turbidity at 5-minute intervals, dispatching immediate pollution alarms when chemical signatures spike.',
      targetUsers: 'Environmental protection agencies, river basin authorities, and drinking water utilities.',
      difficulty: 'Beginner',
      estimatedDuration: '6 weeks',
      recommendedTechnologies: ['Python', 'React', 'FastAPI', 'SQLite', 'Recharts', 'Tailwind CSS'],
      aiUsage: 'Multi-variable threshold and anomaly scoring identifying unnatural chemical effluent signatures.',
      mainFeatures: [
        'Continuous telemetry charting (Turbidity, pH, Conductivity, Dissolved Oxygen, Temperature)',
        'Automated pollution event detection isolating industrial discharge from natural rain turbidity',
        'Downstream drinking water intake alert dispatch to shut off intake valves before contamination hits',
        'Interactive historical water quality index (WQI) compliance grading',
        'Exportable evidence logs with cryptographic timestamps for regulatory legal enforcement'
      ],
      whyMatchesSkills: 'Reinforces multi-sensor time-series tracking, clean data visualization, and crucial clean water stewardship.',
      innovationScore: 89,
      practicalityScore: 98,
      domain: 'Environment',
      createdAt: new Date().toISOString()
    }
  ]
};

/**
 * Returns a diverse, customized set of 6 distinct project ideas tailored
 * to the student's exact domain, difficulty, and skills.
 */
export function getCuratedProjectsForInput(input: ProjectGeneratorInput): ProjectIdea[] {
  const domainKey = Object.keys(DOMAIN_PROJECT_CATALOG).find(
    (k) => k.toLowerCase() === (input.domain || '').toLowerCase()
  ) || 'Healthcare';

  const domainIdeas = DOMAIN_PROJECT_CATALOG[domainKey] || DOMAIN_PROJECT_CATALOG['Healthcare'];

  // Tailor each idea with the user's specific skills, duration, and difficulty preferences
  return domainIdeas.map((idea, index) => {
    // Inject the student's declared skills into the tech stack cleanly
    const skillsToInject = input.skills.filter((s) => !idea.recommendedTechnologies.includes(s));
    const combinedTech = [...idea.recommendedTechnologies, ...skillsToInject.slice(0, 2)];

    return {
      ...idea,
      id: `idea-${domainKey.toLowerCase()}-${index + 1}-${Date.now()}`,
      difficulty: input.difficulty || idea.difficulty,
      estimatedDuration: input.duration || idea.estimatedDuration,
      recommendedTechnologies: combinedTech,
      whyMatchesSkills: `Tailored specifically for ${input.name || 'your profile'}: leverages ${input.skills.join(', ')} for core execution, perfectly aligned with the ${idea.title.split('—')[0]} architecture.`,
      createdAt: new Date().toISOString(),
    };
  });
}
