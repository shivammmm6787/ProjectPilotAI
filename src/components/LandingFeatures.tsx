import React from 'react';
import { 
  Sparkles, 
  Layers, 
  FileText, 
  Calendar, 
  Bot, 
  Check, 
  X, 
  Award, 
  Zap, 
  Target, 
  ShieldCheck, 
  Users, 
  ArrowRight,
  TrendingUp,
  Cpu,
  BrainCircuit
} from 'lucide-react';

interface LandingFeaturesProps {
  onStartGenerator: () => void;
  onOpenDemo: () => void;
}

export const LandingFeatures: React.FC<LandingFeaturesProps> = ({
  onStartGenerator,
  onOpenDemo,
}) => {
  return (
    <div id="landing-features" className="space-y-24 py-12">
      {/* SECTION 1: HOW IT WORKS */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 bg-indigo-950/60 px-3 py-1 rounded-full border border-indigo-800/40">
            System Architecture
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight">
            How ProjectPilot AI Works
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            A continuous, state-aware pipeline engineered to bridge the gap between academic theory and deployable engineering capstones.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-indigo-500/40 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-5">
                <Target className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-indigo-400">Phase 01</span>
              <h3 className="text-lg font-bold text-white mt-1">Multi-Factor Skill Profile</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Enter your exact programming skills, technical domains, team size, and timeline constraints.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-800/80 text-[11px] font-mono text-slate-500">
              Input Validation & Weighting
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-indigo-500/40 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-teal-600/20 border border-teal-500/30 flex items-center justify-center text-teal-400 mb-5">
                <Sparkles className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-teal-400">Phase 02</span>
              <h3 className="text-lg font-bold text-white mt-1">AI Idea Generation & Scoring</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Gemini generates 5 tailored ideas scored on innovation, real-world practicality, and difficulty match.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-800/80 text-[11px] font-mono text-slate-500">
              Structured JSON Synthesis
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-indigo-500/40 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-5">
                <FileText className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-indigo-400">Phase 03</span>
              <h3 className="text-lg font-bold text-white mt-1">26-Section Deep Blueprint</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Auto-generate system architecture diagrams, database schemas, REST APIs, and testing matrix.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-800/80 text-[11px] font-mono text-slate-500">
              Engineering Specs + Viva Prep
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-indigo-500/40 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-600/20 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-5">
                <Bot className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-amber-400">Phase 04</span>
              <h3 className="text-lg font-bold text-white mt-1">Project-Aware AI Mentor</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Ask architectural questions and execute smart actions with persistent knowledge of your specific project.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-800/80 text-[11px] font-mono text-slate-500">
              Continuous Capstone Advisory
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: WHY PROJECTPILOT AI (Comparison Table) */}
      <section id="why-projectpilot" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-teal-400 bg-teal-950/60 px-3 py-1 rounded-full border border-teal-800/40">
            Rigorous Engineering
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight">
            Why ProjectPilot AI Stands Out
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Generic chatbots produce vague toy projects. ProjectPilot AI crafts verifiable, defense-ready software engineering capstones.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse border border-slate-800 rounded-2xl overflow-hidden bg-slate-900/40">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/90 text-xs font-semibold text-slate-300 uppercase tracking-wider">
                <th className="p-4 sm:p-5">Capability / Requirement</th>
                <th className="p-4 sm:p-5 text-indigo-300 bg-indigo-950/40 border-x border-indigo-700/30">
                  <div className="flex items-center gap-1.5 font-bold">
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                    ProjectPilot AI
                  </div>
                </th>
                <th className="p-4 sm:p-5 text-slate-400">Generic Chatbot (ChatGPT / Claude)</th>
                <th className="p-4 sm:p-5 text-slate-400">Random Project Blog / Listicle</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 text-sm">
              <tr>
                <td className="p-4 sm:p-5 font-medium text-white">
                  Multi-Skill Matching (e.g. C++ DSP + Python ML + React UI)
                </td>
                <td className="p-4 sm:p-5 bg-indigo-950/20 border-x border-indigo-700/30 text-emerald-400 font-semibold">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    Exact cross-layer synergy
                  </div>
                </td>
                <td className="p-4 sm:p-5 text-slate-400">Rarely handles multi-language stacks</td>
                <td className="p-4 sm:p-5 text-rose-400">
                  <div className="flex items-center gap-2">
                    <X className="w-4 h-4" />
                    Fixed single-language ideas
                  </div>
                </td>
              </tr>

              <tr>
                <td className="p-4 sm:p-5 font-medium text-white">
                  Complete 26-Point Project Blueprint
                </td>
                <td className="p-4 sm:p-5 bg-indigo-950/20 border-x border-indigo-700/30 text-emerald-400 font-semibold">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    Complete system specs & schemas
                  </div>
                </td>
                <td className="p-4 sm:p-5 text-slate-400">Requires 10+ separate follow-up prompts</td>
                <td className="p-4 sm:p-5 text-rose-400">
                  <div className="flex items-center gap-2">
                    <X className="w-4 h-4" />
                    Only a 2-sentence summary
                  </div>
                </td>
              </tr>

              <tr>
                <td className="p-4 sm:p-5 font-medium text-white">
                  Adaptive Timeline Roadmap (4, 8, 12, 16 wks)
                </td>
                <td className="p-4 sm:p-5 bg-indigo-950/20 border-x border-indigo-700/30 text-emerald-400 font-semibold">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    Sprint deliverables by week
                  </div>
                </td>
                <td className="p-4 sm:p-5 text-slate-400">Generic unstructured bullet points</td>
                <td className="p-4 sm:p-5 text-rose-400">
                  <div className="flex items-center gap-2">
                    <X className="w-4 h-4" />
                    No timeline guidance
                  </div>
                </td>
              </tr>

              <tr>
                <td className="p-4 sm:p-5 font-medium text-white">
                  Contextual AI Mentor with Project State
                </td>
                <td className="p-4 sm:p-5 bg-indigo-950/20 border-x border-indigo-700/30 text-emerald-400 font-semibold">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    Remembers architecture & tech
                  </div>
                </td>
                <td className="p-4 sm:p-5 text-slate-400">Context resets or hallucinates stack</td>
                <td className="p-4 sm:p-5 text-rose-400">
                  <div className="flex items-center gap-2">
                    <X className="w-4 h-4" />
                    No interactive mentor
                  </div>
                </td>
              </tr>

              <tr>
                <td className="p-4 sm:p-5 font-medium text-white">
                  Viva & Evaluation Defense Prep
                </td>
                <td className="p-4 sm:p-5 bg-indigo-950/20 border-x border-indigo-700/30 text-emerald-400 font-semibold">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    1-Click Viva & presentation questions
                  </div>
                </td>
                <td className="p-4 sm:p-5 text-slate-400">Must manually construct prompts</td>
                <td className="p-4 sm:p-5 text-rose-400">
                  <div className="flex items-center gap-2">
                    <X className="w-4 h-4" />
                    None
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 3: KEY PRODUCT MODULES */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 bg-indigo-950/60 px-3 py-1 rounded-full border border-indigo-800/40">
            Core Modules
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight">
            Engineered for Capstone Finalists
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Every feature has been meticulously shaped to satisfy university project coordinators, external examiners, and faculty evaluation panels.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-4">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Comparative Idea Grid</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Compare 5 generated concepts side-by-side on innovation rating, practicality score, tech prerequisites, and problem complexity.
            </p>
            <ul className="mt-4 space-y-1.5 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-teal-400" />
                Innovation & Practicality meters
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-teal-400" />
                One-click Blueprint generation
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-teal-400" />
                Save to localStorage anytime
              </li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all">
            <div className="w-10 h-10 rounded-xl bg-teal-600/20 border border-teal-500/30 flex items-center justify-center text-teal-400 mb-4">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">9 Smart AI Action Triggers</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Instant strategic actions to adapt ideas on the fly: &ldquo;Make It More Innovative&rdquo;, &ldquo;Generate Viva Questions&rdquo;, and &ldquo;Resume Bullets&rdquo;.
            </p>
            <ul className="mt-4 space-y-1.5 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-teal-400" />
                3-Person Team allocation guide
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-teal-400" />
                Complexity reduction for tight deadlines
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-teal-400" />
                Google X-Y-Z Resume bullets
              </li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all">
            <div className="w-10 h-10 rounded-xl bg-amber-600/20 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-4">
              <Calendar className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Visual Timeline Roadmap</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Auto-calculated sprint milestones from 4 to 16 weeks with concrete deliverables, checklists, and testing phases.
            </p>
            <ul className="mt-4 space-y-1.5 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-teal-400" />
                Sprint deliverables for every week
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-teal-400" />
                Integrated testing & validation phase
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-teal-400" />
                Presentation rehearsal milestones
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 4: BENEFITS FOR STUDENTS */}
      <section id="benefits" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-indigo-950/40 via-slate-900 to-slate-950 p-8 sm:p-12 relative overflow-hidden">
          <div className="max-w-3xl space-y-6 relative z-10">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 bg-indigo-950 px-3 py-1 rounded-full border border-indigo-800/60">
              Student Value Proposition
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Move from Project Confusion to Defense-Ready in Minutes.
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              No more guessing what professors want, no more picking overused toy projects, and no more panic during viva defense. ProjectPilot AI gives you the complete blueprint and mentor support to build something truly exceptional.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="font-semibold text-sm text-white flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-400" />
                  Top Grades & Viva Confidence
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Anticipate tough professor questions on architecture, security, and edge cases before presentation day.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="font-semibold text-sm text-white flex items-center gap-2">
                  <Users className="w-4 h-4 text-indigo-400" />
                  Fair Team Task Division
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Decouple frontend, backend, and AI responsibilities so team members can code in parallel without blocking each other.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="font-semibold text-sm text-white flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-teal-400" />
                  Resume & Career Impact
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Pre-crafted resume bullet points formatted with the Google X-Y-Z formula ready for recruiters.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="font-semibold text-sm text-white flex items-center gap-2">
                  <Zap className="w-4 h-4 text-rose-400" />
                  Fast Execution & No Dead Ends
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Avoid choosing projects that hit impossible hardware or licensing roadblocks midway through the semester.
                </p>
              </div>
            </div>

            <div className="pt-6 flex flex-wrap items-center gap-4">
              <button
                onClick={onStartGenerator}
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-2 text-sm"
              >
                <span>Launch Project Generator</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenDemo}
                className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-sm font-medium transition-colors"
              >
                Load Sample Project Profile
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
