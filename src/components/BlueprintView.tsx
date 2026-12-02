import React, { useState } from 'react';
import { ProjectBlueprint, ProjectIdea } from '../types';
import { RoadmapTimeline } from './RoadmapTimeline';
import { 
  FileText, 
  Download, 
  Copy, 
  Printer, 
  Bot, 
  Sparkles, 
  Layers, 
  Database, 
  Network, 
  ShieldCheck, 
  Users, 
  HelpCircle, 
  GitBranch, 
  DollarSign, 
  Flame, 
  Check, 
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Cpu,
  BrainCircuit,
  BookOpen,
  AlertTriangle,
  RefreshCw,
  Sliders,
  Briefcase,
  Code,
  Target,
  Terminal,
  Activity,
  Award
} from 'lucide-react';

interface BlueprintViewProps {
  blueprint: ProjectBlueprint;
  project: ProjectIdea;
  onOpenMentorChat: () => void;
  onOpenSmartActions: () => void;
  onShowToast: (title: string, desc?: string, type?: 'success' | 'error' | 'info') => void;
  onRetry?: () => void;
  isRetrying?: boolean;
  error?: string | null;
  onLoadReference?: () => void;
}

export const BlueprintView: React.FC<BlueprintViewProps> = ({
  blueprint,
  project,
  onOpenMentorChat,
  onOpenSmartActions,
  onShowToast,
  onRetry,
  isRetrying = false,
  error = null,
  onLoadReference,
}) => {
  const [copied, setCopied] = useState(false);

  // If there's an error or blueprint is missing, show helpful Error State with Retry button
  if (error || !blueprint) {
    return (
      <div className="max-w-2xl mx-auto py-16 px-4 space-y-6 text-center animate-in fade-in-50 duration-300">
        <div className="w-16 h-16 rounded-2xl bg-rose-950/60 border border-rose-800/60 flex items-center justify-center text-rose-400 mx-auto shadow-lg shadow-rose-950/40">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white">Blueprint Generation Incomplete</h2>
          <p className="text-sm text-slate-400 max-w-lg mx-auto">
            {error || 'The system could not generate the complete 26-point specification for this project idea. You can retry with Gemini or load the verified reference blueprint.'}
          </p>
        </div>

        {project && (
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-left max-w-md mx-auto space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-400">Target Project</span>
            <h4 className="text-sm font-semibold text-white">{project.title}</h4>
            <p className="text-xs text-slate-400 line-clamp-2">{project.problem}</p>
          </div>
        )}

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          {onRetry && (
            <button
              id="btn-retry-blueprint"
              onClick={onRetry}
              disabled={isRetrying}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-semibold shadow-md shadow-indigo-600/30 transition-all flex items-center gap-2"
            >
              <RefreshCw className={`w-4 h-4 ${isRetrying ? 'animate-spin' : ''}`} />
              <span>{isRetrying ? 'Retrying Generation...' : 'Retry Generating Blueprint'}</span>
            </button>
          )}

          {onLoadReference && (
            <button
              id="btn-load-reference-blueprint"
              onClick={onLoadReference}
              className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold transition-colors"
            >
              Load Verified Reference Blueprint
            </button>
          )}
        </div>
      </div>
    );
  }

  // Safe accessors for all arrays and fields to prevent any uncaught render exceptions
  const targetAudienceList = blueprint.targetAudience || blueprint.targetUsers || [];
  const userPersonasList = blueprint.userPersonas || [];
  const projectObjectivesList = blueprint.projectObjectives || [];
  const coreFeaturesList = blueprint.coreFeatures || project.mainFeatures || [];
  const advancedFeaturesList = blueprint.advancedFeatures || [];
  const recommendedTechList = blueprint.recommendedTechStack || [];
  const frontendTechList = blueprint.frontendTechnologies || [];
  const backendTechList = blueprint.backendTechnologies || [];
  const hardwareList = blueprint.hardwareRequirements || [];
  const softwareList = blueprint.softwarePrerequisites || [];
  const databaseSchemaList = blueprint.databaseSchema || [];
  const apiEndpointsList = blueprint.apiEndpoints || blueprint.apiRequirements || [];
  const testingStrategyList = blueprint.testingStrategy || [];
  const risksAndMitigationsList = blueprint.risksAndMitigations || [];
  const securityList = blueprint.securityConsiderations || [];
  const possibleChallengesList = blueprint.possibleChallenges || [];
  const scalabilityList = blueprint.scalabilityIdeas || [];
  const futureScopeList = blueprint.futureImprovements || blueprint.futureScope || [];
  const vivaQuestionsList = blueprint.vivaQuestions || [];
  const teamWorkDivisionList = blueprint.teamWorkDivision || [];
  const estimatedBudgetList = blueprint.estimatedBudget || [];
  const presentationPointsList = blueprint.finalYearPresentationPoints || [];

  const handleCopyAll = () => {
    const markdownContent = generateMarkdownText();
    navigator.clipboard.writeText(markdownContent);
    setCopied(true);
    onShowToast('Blueprint Copied', 'The entire 26-section blueprint is copied to your clipboard.', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadMarkdown = () => {
    const markdownContent = generateMarkdownText();
    const blob = new Blob([markdownContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${(blueprint.projectTitle || project.title || 'project').toLowerCase().replace(/[^a-z0-9]/g, '_')}_blueprint.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onShowToast('Markdown Downloaded', 'Blueprint saved as .md file', 'success');
  };

  const handlePrint = () => {
    window.print();
  };

  const generateMarkdownText = () => {
    return `# ${blueprint.projectTitle || project.title} - Complete 26-Point Project Blueprint
*Generated by ProjectPilot AI*

## 1. Executive Summary
${blueprint.executiveSummary || 'N/A'}

## 2. Problem Statement
${blueprint.problemStatement || project.problem || 'N/A'}

## 3. Proposed Solution
${blueprint.proposedSolution || project.solution || 'N/A'}

## 4. Project Objectives & Target Audience
${projectObjectivesList.map((o) => `- Objective: ${o}`).join('\n')}
${targetAudienceList.map((a) => `- Audience: ${a}`).join('\n')}

## 5. Target User Personas
${userPersonasList.map((p) => `### ${p.name} (${p.role})\n- **Goal**: ${p.goal}\n- **Pain Point**: ${p.painPoint}`).join('\n\n')}

## 6. System Architecture Diagram
\`\`\`
${blueprint.systemArchitecture || 'System Architecture Diagram'}
\`\`\`

## 7. System Architecture Explanation & Data Flow
${blueprint.systemArchitectureExplanation || 'Three-tier decoupled architecture.'}

## 8. Recommended Tech Stack & Justifications
${recommendedTechList.map((t) => `### ${t.category}\n- **Technologies**: ${(t.technologies || []).join(', ')}\n- **Justification**: ${t.justification}`).join('\n\n')}

## 9. Frontend & Backend Technologies
- **Frontend**: ${frontendTechList.join('; ')}
- **Backend**: ${backendTechList.join('; ')}
- **Database Recommendation**: ${blueprint.databaseRecommendation || 'N/A'}

## 10. Hardware & Software Prerequisites
- **Hardware Requirements**:
${hardwareList.map((h) => `  - ${h}`).join('\n')}
- **Software Prerequisites**:
${softwareList.map((s) => `  - ${s}`).join('\n')}

## 11. Relational Database Schema
${databaseSchemaList.map((t) => `### Table: ${t.tableName}\n${(t.columns || []).map((c) => `- \`${c.name}\` (${c.type}) ${c.isPrimaryKey ? '[PK]' : ''} ${c.isForeignKey ? `[FK -> ${c.references}]` : ''} - ${c.description || ''}`).join('\n')}`).join('\n\n')}

## 12. REST API Endpoints Design
${apiEndpointsList.map((e) => `### ${e.method} ${e.path}\n- **Description**: ${e.description}\n- **Request**: \`${e.requestBody || 'None'}\`\n- **Response**: \`${e.responseBody || 'JSON'}\``).join('\n\n')}

## 13. Core MVP & Advanced Stretch Features
### Core MVP Features:
${coreFeaturesList.map((f) => `- ${f}`).join('\n')}
### Advanced Stretch Features:
${advancedFeaturesList.map((f) => `- ${f}`).join('\n')}

## 14. AI & Machine Learning Engineering Pipeline
- **Model Architecture**: ${blueprint.aiComponent?.modelArchitecture || 'N/A'}
- **Dataset Source**: ${blueprint.aiComponent?.datasetSource || 'N/A'}
- **Preprocessing Pipeline**: ${blueprint.aiComponent?.preprocessingPipeline || 'N/A'}
- **Training Strategy**: ${blueprint.aiComponent?.trainingStrategy || 'N/A'}
- **Evaluation Metrics**: ${(blueprint.aiComponent?.evaluationMetrics || []).join(', ')}
- **Deployment & Latency**: ${blueprint.aiComponent?.inferenceDeployment || 'N/A'}

## 15 & 16. Development Roadmap & Week-by-Week Milestones
- **Duration**: ${blueprint.roadmap?.duration || blueprint.timelineRecommendation || '8 weeks'}
${(blueprint.roadmap?.milestones || []).map((m) => `### ${m.week}: ${m.phase}\n- Deliverable: ${m.deliverable}\n- Team: ${m.teamAssignment || 'Team'}\n${(m.tasks || []).map((t) => `  - ${t}`).join('\n')}`).join('\n\n')}

## 17. Testing & Validation Strategy
${testingStrategyList.map((s) => `- **${s.type}**: ${s.description} (Tools: ${(s.tools || []).join(', ')})`).join('\n')}

## 18. Potential Technical Risks & Mitigations
${risksAndMitigationsList.map((r) => `- **Risk**: ${r.risk} (Severity: ${r.severity})\n  - **Mitigation**: ${r.mitigation}`).join('\n')}

## 19. Security, Privacy & Compliance Considerations
${securityList.map((sec) => `- ${sec}`).join('\n')}

## 20. Technical Challenges & Roadblock Solutions
${possibleChallengesList.map((c) => `- **Challenge**: ${c.challenge}\n  - **Solution**: ${c.solution}`).join('\n')}

## 21. Scalability & Cloud Architecture Ideas
${scalabilityList.map((sca) => `- ${sca}`).join('\n')}

## 22. Future Scope & Next-Phase Extensions
${futureScopeList.map((f) => `- ${f}`).join('\n')}

## 23. Expected Viva / Defense Questions & Model Answers
${vivaQuestionsList.map((q, i) => `### Q${i + 1}: ${q.question}\n**Answer**: ${q.modelAnswer}\n*Key Concept*: ${q.category}`).join('\n\n')}

## 24. Team Work Division & Responsibility Matrix
${teamWorkDivisionList.map((m) => `### ${m.role} (${m.member})\n${(m.responsibilities || []).map((r) => `- ${r}`).join('\n')}`).join('\n\n')}

## 25. Estimated Budget & Free Alternatives
${estimatedBudgetList.map((b) => `- **${b.item}**: ${b.cost} (Free Tier: ${b.freeAlternative})`).join('\n')}

## 26. GitHub Repository Structure & Resume Summary
\`\`\`
${blueprint.githubRepoStructure || 'repo/'}
\`\`\`

### Resume Summary:
${blueprint.resumeDescription?.shortSummary || ''}
${(blueprint.resumeDescription?.bulletPoints || []).map((b) => `- ${b}`).join('\n')}
`;
  };

  const sectionsNav = [
    { id: 'sec-overview', label: '1-5. Overview & Solution' },
    { id: 'sec-architecture', label: '6-10. Architecture & Stack' },
    { id: 'sec-schema-api', label: '11-12. Schema & APIs' },
    { id: 'sec-features', label: '13. Core & Advanced Features' },
    { id: 'sec-aiml', label: '14. AI & ML Pipeline' },
    { id: 'sec-roadmap', label: '15-16. Roadmap & Milestones' },
    { id: 'sec-reliability', label: '17-22. Testing, Risks & Security' },
    { id: 'sec-viva', label: '23. Viva Defense Q&A' },
    { id: 'sec-team-budget', label: '24-26. Team, Budget & Repo' },
  ];

  return (
    <div id="blueprint-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 print:p-0 print:m-0">
      {/* Top Banner & Control Bar */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl print:hidden">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-400 bg-teal-950/60 px-3 py-1 rounded-full border border-teal-800/50">
              Verified Project Blueprint
            </span>
            <span className="text-xs font-mono text-slate-400">
              26 Key Engineering Points
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
            {blueprint.projectTitle || project.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Complete architectural specification, database schemas, REST APIs, and examiner defense preparation.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            id="btn-blueprint-copy"
            type="button"
            onClick={handleCopyAll}
            className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 transition-colors flex items-center gap-1.5 shadow-sm"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
            <span>{copied ? 'Copied All' : 'Copy All'}</span>
          </button>

          <button
            id="btn-blueprint-download-md"
            type="button"
            onClick={handleDownloadMarkdown}
            className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <Download className="w-3.5 h-3.5 text-teal-400" />
            <span>Export .md</span>
          </button>

          <button
            id="btn-blueprint-print"
            type="button"
            onClick={handlePrint}
            className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <Printer className="w-3.5 h-3.5 text-slate-400" />
            <span>Print / PDF</span>
          </button>

          <button
            id="btn-blueprint-smart-actions"
            type="button"
            onClick={onOpenSmartActions}
            className="px-4 py-2 rounded-xl bg-indigo-950/80 hover:bg-indigo-900 border border-indigo-700 text-xs font-semibold text-indigo-200 transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-teal-300" />
            <span>Smart AI Actions</span>
          </button>

          <button
            id="btn-blueprint-open-mentor"
            type="button"
            onClick={onOpenMentorChat}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-1.5"
          >
            <Bot className="w-4 h-4" />
            <span>Ask AI Mentor</span>
          </button>
        </div>
      </div>

      {/* Quick Jump Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-800 text-xs scrollbar-thin print:hidden">
        {sectionsNav.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="px-3 py-1.5 rounded-lg bg-slate-900/60 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 whitespace-nowrap transition-colors"
          >
            {s.label}
          </a>
        ))}
      </div>

      {/* SECTION 1-5: EXECUTIVE, PROBLEM, SOLUTION, OBJECTIVES, TARGET USERS & PERSONAS */}
      <section id="sec-overview" className="space-y-6 scroll-mt-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3 md:col-span-3">
            <div className="flex items-center gap-2 text-indigo-400">
              <BookOpen className="w-5 h-5" />
              <h2 className="text-lg font-bold text-white">1. Executive Summary</h2>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              {blueprint.executiveSummary || 'A complete, high-density project blueprint prepared for faculty evaluation.'}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-400">2. Problem Statement</span>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {blueprint.problemStatement || project.problem}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-400">3. Proposed Solution</span>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {blueprint.proposedSolution || project.solution}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">4. Target Audience</span>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {targetAudienceList.map((aud, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                  <span>{aud}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 4b. Project Objectives */}
        {projectObjectivesList.length > 0 && (
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-teal-400">
              <Target className="w-4 h-4" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Project Objectives</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {projectObjectivesList.map((obj, i) => (
                <div key={i} className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-2 text-xs text-slate-300">
                  <span className="font-mono text-teal-400 font-bold">0{i + 1}.</span>
                  <span>{obj}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. User Personas */}
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">5. Target User Personas</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {userPersonasList.map((persona, i) => (
              <div key={i} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm text-white">{persona.name}</h4>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                    {persona.role}
                  </span>
                </div>
                <p className="text-xs text-slate-300">
                  <strong className="text-teal-400">Goal:</strong> {persona.goal}
                </p>
                <p className="text-xs text-slate-400">
                  <strong className="text-rose-400">Pain Point:</strong> {persona.painPoint}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6-10: ARCHITECTURE & TECH STACK */}
      <section id="sec-architecture" className="space-y-6 scroll-mt-20">
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-indigo-400">
              <Network className="w-5 h-5" />
              <h2 className="text-lg font-bold text-white">6. System Architecture Diagram</h2>
            </div>
            <span className="text-xs font-mono text-slate-500">ASCII Architecture Spec</span>
          </div>

          <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-400 overflow-x-auto leading-relaxed shadow-inner">
            {blueprint.systemArchitecture || 'Three-tier architecture diagram.'}
          </pre>
        </div>

        {/* 7. Architecture Explanation */}
        {blueprint.systemArchitectureExplanation && (
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">7. System Architecture Explanation & Data Flow</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {blueprint.systemArchitectureExplanation}
            </p>
          </div>
        )}

        {/* 8. Tech Stack & Justifications */}
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 text-indigo-400">
            <Layers className="w-5 h-5" />
            <h2 className="text-lg font-bold text-white">8. Recommended Tech Stack & Justifications</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendedTechList.map((stack, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm text-indigo-300">{stack.category}</h4>
                  <div className="flex flex-wrap gap-1">
                    {(stack.technologies || []).map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded text-[11px] bg-indigo-950 border border-indigo-800/50 text-indigo-200 font-mono">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong className="text-slate-300">Why Selected:</strong> {stack.justification}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 9. Frontend, Backend & Database Details */}
        {(frontendTechList.length > 0 || backendTechList.length > 0 || blueprint.databaseRecommendation) && (
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">9. Frontend & Backend Technology Breakdown</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <span className="font-bold text-indigo-400">Frontend Layer</span>
                <ul className="space-y-1 text-slate-300">
                  {frontendTechList.map((f, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-indigo-400">•</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <span className="font-bold text-teal-400">Backend Layer</span>
                <ul className="space-y-1 text-slate-300">
                  {backendTechList.map((b, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-teal-400">•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <span className="font-bold text-amber-400">Database Tradeoffs</span>
                <p className="text-slate-300 leading-relaxed">
                  {blueprint.databaseRecommendation || 'Relational PostgreSQL with JSONB schema flexibility.'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 10. Hardware & Software Prerequisites */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              10a. Hardware Requirements
            </span>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {hardwareList.map((h, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Cpu className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              10b. Software Prerequisites
            </span>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {softwareList.map((s, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 11-12: DATABASE SCHEMA & REST APIS */}
      <section id="sec-schema-api" className="space-y-6 scroll-mt-20">
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 text-indigo-400">
            <Database className="w-5 h-5" />
            <h2 className="text-lg font-bold text-white">11. Relational Database Schema</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {databaseSchemaList.map((table, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="font-mono text-sm font-bold text-teal-300">
                    table: {table.tableName}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">
                    {(table.columns || []).length} columns
                  </span>
                </div>

                <div className="space-y-1.5 text-xs">
                  {(table.columns || []).map((col, cIdx) => (
                    <div key={cIdx} className="flex items-center justify-between font-mono text-[11px] py-0.5">
                      <div className="flex items-center gap-1.5">
                        <span className={col.isPrimaryKey ? 'text-amber-400 font-bold' : col.isForeignKey ? 'text-indigo-400' : 'text-slate-300'}>
                          {col.name}
                        </span>
                        {col.isPrimaryKey && <span className="text-[9px] bg-amber-950 text-amber-300 px-1 rounded">PK</span>}
                        {col.isForeignKey && <span className="text-[9px] bg-indigo-950 text-indigo-300 px-1 rounded">FK</span>}
                      </div>
                      <span className="text-slate-500">{col.type}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 12. REST API Endpoints */}
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 text-indigo-400">
            <Network className="w-5 h-5" />
            <h2 className="text-lg font-bold text-white">12. REST API Endpoints Design</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-semibold uppercase text-[10px] tracking-wider">
                  <th className="py-2.5 px-3">Method</th>
                  <th className="py-2.5 px-3">Endpoint Path</th>
                  <th className="py-2.5 px-3">Description</th>
                  <th className="py-2.5 px-3">Request / Response</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300 font-mono">
                {apiEndpointsList.map((ep, i) => (
                  <tr key={i} className="hover:bg-slate-950/40">
                    <td className="py-2.5 px-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        ep.method === 'POST' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800/50' :
                        ep.method === 'GET' ? 'bg-indigo-950 text-indigo-300 border border-indigo-800/50' :
                        'bg-slate-800 text-slate-300'
                      }`}>
                        {ep.method}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-white font-semibold">{ep.path}</td>
                    <td className="py-2.5 px-3 font-sans text-slate-400">{ep.description}</td>
                    <td className="py-2.5 px-3 text-[11px] text-slate-400">
                      Req: {ep.requestBody || 'None'} <br />
                      Res: {ep.responseBody || 'JSON'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 13: CORE MVP & ADVANCED FEATURES */}
      <section id="sec-features" className="space-y-6 scroll-mt-20">
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 text-indigo-400">
            <Sliders className="w-5 h-5" />
            <h2 className="text-lg font-bold text-white">13. Core MVP & Advanced Features Specification</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-400 flex items-center gap-1.5">
                <Check className="w-4 h-4" />
                Core MVP Features (Phase 1)
              </span>
              <ul className="space-y-2 text-xs text-slate-300">
                {coreFeaturesList.map((f, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-teal-400 font-mono font-bold mt-0.5">{i + 1}.</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
                <Flame className="w-4 h-4" />
                Advanced Stretch Features (Phase 2)
              </span>
              <ul className="space-y-2 text-xs text-slate-300">
                {advancedFeaturesList.map((af, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-indigo-400 font-mono font-bold mt-0.5">{i + 1}.</span>
                    <span>{af}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 14: AI & MACHINE LEARNING PIPELINE */}
      <section id="sec-aiml" className="space-y-6 scroll-mt-20">
        <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-950/40 via-slate-900 to-slate-950 border border-indigo-800/50 space-y-6">
          <div className="flex items-center gap-2 text-teal-400">
            <BrainCircuit className="w-6 h-6" />
            <h2 className="text-xl font-bold text-white">
              14. AI & Machine Learning Engineering Pipeline
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">Model Architecture</span>
              <p className="text-sm font-semibold text-white">{blueprint.aiComponent?.modelArchitecture || 'Convolutional & Recurrent Architecture'}</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-teal-400">Dataset Source & Format</span>
              <p className="text-sm font-semibold text-white">{blueprint.aiComponent?.datasetSource || 'Open research benchmark dataset'}</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">Preprocessing & Feature Extraction</span>
              <p className="text-slate-300 leading-relaxed">{blueprint.aiComponent?.preprocessingPipeline || 'Normalization and noise reduction'}</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-teal-400">Training Strategy & Loss Functions</span>
              <p className="text-slate-300 leading-relaxed">{blueprint.aiComponent?.trainingStrategy || 'Supervised training with stratified cross-validation'}</p>
            </div>
          </div>

          {/* Metrics & Inference Deployment */}
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-300">Target Evaluation Metrics:</span>
              <div className="flex flex-wrap gap-1.5">
                {(blueprint.aiComponent?.evaluationMetrics || ['Accuracy: >92%', 'Latency: <20ms']).map((m, i) => (
                  <span key={i} className="px-2.5 py-1 rounded bg-teal-950 border border-teal-800/40 text-teal-300 text-xs font-semibold">
                    {m}
                  </span>
                ))}
              </div>
            </div>
            <p className="text-xs text-slate-400 pt-1 border-t border-slate-800">
              <strong className="text-slate-300">Deployment & Latency Goal:</strong> {blueprint.aiComponent?.inferenceDeployment || 'Quantized model on containerized CPU'}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 15 & 16: ROADMAP & TIMELINE */}
      <section id="sec-roadmap" className="space-y-6 scroll-mt-20">
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-white">15 & 16. Development Roadmap & Week-by-Week Milestones</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Full timeline breakdown with interactive task completion tracking ({blueprint.roadmap?.duration || blueprint.timelineRecommendation || '8 weeks'}).
              </p>
            </div>
          </div>

          {blueprint.roadmap && <RoadmapTimeline roadmap={blueprint.roadmap} />}
        </div>
      </section>

      {/* SECTION 17-22: TESTING, RISKS, SECURITY & SCALABILITY */}
      <section id="sec-reliability" className="space-y-6 scroll-mt-20">
        {/* 17. Testing & Validation Strategy */}
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 text-indigo-400">
            <ShieldCheck className="w-5 h-5" />
            <h2 className="text-lg font-bold text-white">17. Testing & Validation Strategy</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {testingStrategyList.map((test, i) => (
              <div key={i} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <span className="font-bold text-sm text-indigo-300">{test.type}</span>
                <p className="text-xs text-slate-300 leading-relaxed">{test.description}</p>
                <div className="pt-2 border-t border-slate-800/80 flex flex-wrap gap-1">
                  {(test.tools || []).map((tool) => (
                    <span key={tool} className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 18 & 19. Risks & Mitigations / Security */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-400">
              18. Potential Technical Risks & Mitigations
            </span>
            <div className="space-y-2 text-xs">
              {risksAndMitigationsList.map((r, i) => (
                <div key={i} className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white">{r.risk}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${r.severity === 'High' ? 'bg-rose-950 text-rose-300' : 'bg-amber-950 text-amber-300'}`}>
                      {r.severity}
                    </span>
                  </div>
                  <p className="text-slate-400"><strong className="text-teal-400">Mitigation:</strong> {r.mitigation}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-400">
              19. Security & Compliance Considerations
            </span>
            <ul className="space-y-2 text-xs text-slate-300">
              {securityList.map((s, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 20, 21 & 22. Challenges, Scalability & Future Scope */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
            <span className="font-bold text-amber-400 uppercase tracking-wider block">20. Technical Challenges</span>
            <ul className="space-y-1.5 text-slate-300">
              {possibleChallengesList.map((c, i) => (
                <li key={i} className="space-y-0.5">
                  <span className="text-white font-semibold">• {c.challenge}</span>
                  <p className="text-slate-400 pl-3 text-[11px]">{c.solution}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
            <span className="font-bold text-indigo-400 uppercase tracking-wider block">21. Scalability Strategies</span>
            <ul className="space-y-1.5 text-slate-300">
              {scalabilityList.map((sc, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="text-indigo-400">•</span>
                  <span>{sc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
            <span className="font-bold text-teal-400 uppercase tracking-wider block">22. Future Improvements</span>
            <ul className="space-y-1.5 text-slate-300">
              {futureScopeList.map((f, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="text-teal-400">•</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 23: VIVA DEFENSE QUESTIONS */}
      <section id="sec-viva" className="space-y-6 scroll-mt-20">
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-amber-400">
              <HelpCircle className="w-5 h-5" />
              <h2 className="text-lg font-bold text-white">
                23. Expected Viva / Defense Questions & Model Answers
              </h2>
            </div>
            <span className="text-xs font-semibold text-amber-400 bg-amber-950/60 px-2.5 py-1 rounded-full border border-amber-800/40">
              Examiner High-Yield
            </span>
          </div>

          <div className="space-y-3">
            {vivaQuestionsList.map((viva, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm font-bold text-white">
                    Q{idx + 1}: {viva.question}
                  </h4>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 shrink-0">
                    {viva.category}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong className="text-teal-400">Model Answer:</strong> {viva.modelAnswer}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 23b. Capstone Presentation Talking Points */}
        {presentationPointsList.length > 0 && (
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-teal-400">
              <Award className="w-4 h-4" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Final Capstone Presentation Talking Points</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {presentationPointsList.map((point, i) => (
                <div key={i} className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-2 text-xs text-slate-300">
                  <span className="text-teal-400 font-bold">•</span>
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* SECTION 24-26: TEAM WORK DIVISION, BUDGET, GITHUB REPO & RESUME */}
      <section id="sec-team-budget" className="space-y-6 scroll-mt-20">
        {/* 24. Team Work Division */}
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 text-indigo-400">
            <Users className="w-5 h-5" />
            <h2 className="text-lg font-bold text-white">24. Team Work Division & Responsibility Matrix</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {teamWorkDivisionList.map((member, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <h4 className="font-bold text-sm text-indigo-300">{member.role}</h4>
                  <span className="text-[11px] font-mono text-slate-400">{member.member}</span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {(member.responsibilities || []).map((r, rIdx) => (
                    <li key={rIdx} className="flex items-start gap-1.5">
                      <Check className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* 25. Budget & GitHub Repo */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-emerald-400">
              <DollarSign className="w-5 h-5" />
              <h3 className="text-base font-bold text-white">25. Estimated Budget / Free Alternatives</h3>
            </div>
            <div className="space-y-2 text-xs">
              {estimatedBudgetList.map((b, i) => (
                <div key={i} className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <div>
                    <span className="font-semibold text-white block">{b.item}</span>
                    <span className="text-[11px] text-teal-400">Free tier: {b.freeAlternative}</span>
                  </div>
                  <span className="font-mono font-bold text-slate-300">{b.cost}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-indigo-400">
              <GitBranch className="w-5 h-5" />
              <h3 className="text-base font-bold text-white">26. GitHub Repository Directory Tree</h3>
            </div>
            <pre className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-indigo-300 overflow-x-auto leading-relaxed shadow-inner">
              {blueprint.githubRepoStructure || 'src/\n├── api/\n└── client/'}
            </pre>
          </div>
        </div>

        {/* 26b. Resume & LinkedIn Summary */}
        {blueprint.resumeDescription && (
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-indigo-400">
              <Briefcase className="w-5 h-5" />
              <h3 className="text-base font-bold text-white">Resume & Portfolio Bullets</h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {blueprint.resumeDescription.shortSummary}
            </p>
            <div className="space-y-1.5 pt-2 border-t border-slate-800">
              {(blueprint.resumeDescription.bulletPoints || []).map((bullet, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                  <Check className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
