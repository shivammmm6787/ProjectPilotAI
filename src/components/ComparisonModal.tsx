import React from 'react';
import { ProjectIdea } from '../types';
import { X, Check, ArrowRight, Sparkles, Flame, Clock } from 'lucide-react';

interface ComparisonModalProps {
  ideas: ProjectIdea[];
  onClose: () => void;
  onSelectBlueprint: (idea: ProjectIdea) => void;
}

export const ComparisonModal: React.FC<ComparisonModalProps> = ({
  ideas,
  onClose,
  onSelectBlueprint,
}) => {
  if (ideas.length === 0) return null;

  return (
    <div id="comparison-modal-backdrop" className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div id="comparison-modal-card" className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-5xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in zoom-in-95">
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-400" />
              <h2 className="text-lg font-bold text-white">Compare Project Concepts</h2>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Evaluating {ideas.length} candidate projects side-by-side on architecture, novelty, and feasibility.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body / Comparison Matrix */}
        <div className="p-6 overflow-x-auto flex-1 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {ideas.map((idea) => (
              <div
                key={idea.id}
                className="p-5 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-950 text-indigo-300 border border-indigo-800/40">
                      {idea.domain}
                    </span>
                    <span className="text-xs text-slate-400 flex items-center gap-1 font-medium">
                      <Flame className="w-3 h-3 text-amber-400" />
                      {idea.difficulty}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white leading-snug">
                    {idea.title}
                  </h3>
                  <p className="text-xs text-indigo-300/80 font-medium mt-1">
                    {idea.tagline}
                  </p>
                </div>

                {/* Score Comparison */}
                <div className="space-y-2 p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Innovation Score:</span>
                    <span className="text-indigo-300 font-bold font-mono">{idea.innovationScore}/100</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Practicality Score:</span>
                    <span className="text-teal-300 font-bold font-mono">{idea.practicalityScore}/100</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Estimated Duration:</span>
                    <span className="text-slate-200 font-medium">{idea.estimatedDuration}</span>
                  </div>
                </div>

                {/* Problem & AI Model */}
                <div className="space-y-3 text-xs">
                  <div>
                    <span className="text-slate-400 font-semibold block text-[10px] uppercase">
                      Problem Solved:
                    </span>
                    <p className="text-slate-300 mt-0.5 line-clamp-3 leading-relaxed">
                      {idea.problem}
                    </p>
                  </div>

                  <div>
                    <span className="text-indigo-400 font-semibold block text-[10px] uppercase">
                      AI Component:
                    </span>
                    <p className="text-slate-300 mt-0.5 line-clamp-2">
                      {idea.aiUsage}
                    </p>
                  </div>

                  <div>
                    <span className="text-slate-400 font-semibold block text-[10px] uppercase mb-1">
                      Tech Stack:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {idea.recommendedTechnologies.map((t) => (
                        <span key={t} className="px-1.5 py-0.5 rounded text-[10px] bg-slate-800 text-slate-300 font-mono">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Select Blueprint Button */}
                <button
                  type="button"
                  onClick={() => {
                    onSelectBlueprint(idea);
                    onClose();
                  }}
                  className="w-full py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md transition-all flex items-center justify-center gap-1.5"
                >
                  <span>Select & Generate Blueprint</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/60 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors"
          >
            Close Comparison
          </button>
        </div>
      </div>
    </div>
  );
};
