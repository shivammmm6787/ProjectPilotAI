import React from 'react';
import { Card3D } from './Card3D';
import { CyberCanvas3D } from './CyberCanvas3D';
import { 
  Sparkles, 
  ArrowRight, 
  Compass, 
  Terminal, 
  Bot, 
  ShieldCheck, 
  Cpu, 
  HeartPulse, 
  CheckCircle2 
} from 'lucide-react';

interface HeroProps {
  onGenerateClick: () => void;
  onExploreClick: () => void;
  onDemoClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onGenerateClick,
  onExploreClick,
  onDemoClick,
}) => {
  return (
    <section id="hero-section" className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-28">
      {/* 3D Ambient Perspective Cyber Canvas */}
      <div className="absolute inset-0 pointer-events-none opacity-40 overflow-hidden">
        <CyberCanvas3D density={24} />
      </div>

      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-600/15 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[250px] bg-teal-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          {/* Tag badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/60 shadow-inner">
            <span className="flex h-2 w-2 rounded-full bg-teal-400 animate-ping" />
            <span className="text-xs font-semibold tracking-wide text-slate-300">
              University Capstone & Final Year Project Architecture
            </span>
          </div>

          {/* Main Hero Typography */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight">
            PROJECTPILOT <span className="bg-gradient-to-r from-indigo-400 via-indigo-200 to-teal-300 bg-clip-text text-transparent">AI</span>
          </h1>

          <p className="text-xl sm:text-2xl font-semibold text-indigo-300/90 tracking-normal">
            &ldquo;From Idea to Implementation — Your AI Project Mentor&rdquo;
          </p>

          <p className="text-base sm:text-lg text-slate-300/90 max-w-2xl mx-auto leading-relaxed">
            An AI-powered project mentor that helps final-year students discover practical project ideas and guides them from concept to implementation.
          </p>

          {/* CTAs */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              id="hero-cta-generate"
              onClick={onGenerateClick}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-semibold shadow-lg shadow-indigo-600/30 hover:shadow-indigo-500/40 transition-all flex items-center justify-center gap-2 text-base group"
            >
              <Sparkles className="w-5 h-5 text-indigo-200 group-hover:rotate-12 transition-transform" />
              <span>Generate My Project</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              id="hero-cta-explore"
              onClick={onExploreClick}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 font-medium border border-slate-700/80 transition-all flex items-center justify-center gap-2 text-base"
            >
              <Compass className="w-4 h-4 text-slate-400" />
              <span>Explore How It Works</span>
            </button>

            <button
              id="hero-cta-demo"
              onClick={onDemoClick}
              className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-indigo-950/40 hover:bg-indigo-900/50 text-indigo-300 font-medium border border-indigo-800/40 transition-all flex items-center justify-center gap-2 text-sm"
              title="Pre-fills: C++, Python, React, Healthcare domain with a complete capstone project"
            >
              <CheckCircle2 className="w-4 h-4 text-teal-400" />
              <span>Load Sample Project</span>
            </button>
          </div>

          {/* Quick Metrics Bar */}
          <div className="pt-8 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto border-t border-slate-800/80 text-left">
            <div className="p-3">
              <div className="text-2xl font-bold text-white">5 Tailored</div>
              <div className="text-xs text-slate-400 mt-0.5">Custom project ideas per run</div>
            </div>
            <div className="p-3">
              <div className="text-2xl font-bold text-teal-400">26 Points</div>
              <div className="text-xs text-slate-400 mt-0.5">Deep blueprint specification</div>
            </div>
            <div className="p-3">
              <div className="text-2xl font-bold text-indigo-400">Adaptive</div>
              <div className="text-xs text-slate-400 mt-0.5">4 to 16-week visual roadmaps</div>
            </div>
            <div className="p-3">
              <div className="text-2xl font-bold text-amber-300">Contextual</div>
              <div className="text-xs text-slate-400 mt-0.5">Project-aware AI mentor chat</div>
            </div>
          </div>
        </div>

        {/* Visual Pipeline Interactive Preview Card */}
        <div className="mt-14 max-w-5xl mx-auto">
          <Card3D maxTilt={4} depth={16}>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-7 shadow-2xl backdrop-blur-md relative">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-5">
              <div className="flex items-center gap-2.5">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5 ml-2">
                  <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                  projectpilot-engine // student-journey.flow
                </span>
              </div>
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-700/40 text-emerald-300 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Judge-Verified Architecture
              </span>
            </div>

            {/* Step-by-Step Interactive Workflow */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Step 1</span>
                  <div className="font-semibold text-sm text-white mt-1">Student Profile</div>
                  <p className="text-xs text-slate-400 mt-1">Skills: C++, Python, React. Domain: Healthcare.</p>
                </div>
                <div className="mt-3 flex gap-1 flex-wrap">
                  <span className="px-1.5 py-0.5 rounded text-[10px] bg-indigo-950/60 text-indigo-300">C++</span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] bg-indigo-950/60 text-indigo-300">Python</span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] bg-indigo-950/60 text-indigo-300">React</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Step 2</span>
                  <div className="font-semibold text-sm text-white mt-1">AI Project Ideas</div>
                  <p className="text-xs text-slate-400 mt-1">5 calibrated ideas scored on innovation & practicality.</p>
                </div>
                <div className="mt-3 text-xs text-indigo-400 flex items-center gap-1 font-mono">
                  <Cpu className="w-3 h-3" />
                  Gemini 4 Hydrogen
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-indigo-950/30 border border-indigo-700/50 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-8 h-8 bg-indigo-500/20 rounded-bl-xl" />
                <div>
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">Step 3</span>
                  <div className="font-semibold text-sm text-white mt-1">Select Project</div>
                  <p className="text-xs text-slate-300 mt-1">PulseSense AI — Real-Time Cardiac Arrhythmia Screener.</p>
                </div>
                <div className="mt-3 flex items-center gap-1 text-[11px] font-medium text-teal-300">
                  <HeartPulse className="w-3.5 h-3.5" />
                  94% Match
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Step 4</span>
                  <div className="font-semibold text-sm text-white mt-1">26-Pt Blueprint</div>
                  <p className="text-xs text-slate-400 mt-1">Architecture, APIs, Schemas, Personas & Security.</p>
                </div>
                <div className="mt-3 text-xs text-slate-400 font-mono">
                  Full Tech Stack
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Step 5</span>
                  <div className="font-semibold text-sm text-white mt-1">Adaptive Roadmap</div>
                  <p className="text-xs text-slate-400 mt-1">8-Week timeline with task deliverables & team sprints.</p>
                </div>
                <div className="mt-3 text-xs text-slate-400 font-mono">
                  W1 to W8 Milestones
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-gradient-to-b from-indigo-950/50 to-slate-950 border border-indigo-500/40 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-teal-400 uppercase tracking-wider">Step 6</span>
                  <div className="font-semibold text-sm text-white mt-1">AI Mentor Chat</div>
                  <p className="text-xs text-slate-300 mt-1">Live contextual Q&A + 9 smart AI defense actions.</p>
                </div>
                <div className="mt-3 flex items-center gap-1 text-xs text-indigo-300 font-medium">
                  <Bot className="w-3.5 h-3.5 text-indigo-400" />
                  Ready to Defend
                </div>
              </div>
            </div>
          </div>
          </Card3D>
        </div>
      </div>
    </section>
  );
};
