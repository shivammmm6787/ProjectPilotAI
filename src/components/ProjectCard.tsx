import React, { useState } from 'react';
import { ProjectIdea } from '../types';
import { Card3D } from './Card3D';
import { 
  Sparkles, 
  Bookmark, 
  FileText, 
  Eye, 
  Flame, 
  Clock, 
  BrainCircuit, 
  Check, 
  ChevronDown, 
  ChevronUp,
  Cpu,
  ArrowRight
} from 'lucide-react';

interface ProjectCardProps {
  idea: ProjectIdea;
  isSaved: boolean;
  isSelected: boolean;
  onSelect: (idea: ProjectIdea) => void;
  onSave: (idea: ProjectIdea) => void;
  onGenerateBlueprint: (idea: ProjectIdea) => void;
  isComparing?: boolean;
  onToggleCompare?: (idea: ProjectIdea) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  idea,
  isSaved,
  isSelected,
  onSelect,
  onSave,
  onGenerateBlueprint,
  isComparing = false,
  onToggleCompare,
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <Card3D
      id={`project-card-3d-${idea.id}`}
      maxTilt={6}
      depth={14}
      className="h-full"
    >
      <div
        id={`project-card-${idea.id}`}
        className={`rounded-2xl border transition-all duration-300 flex flex-col justify-between overflow-hidden relative group h-full ${
          isSelected
            ? 'bg-slate-900 border-indigo-500 shadow-xl shadow-indigo-950/60 ring-1 ring-indigo-500'
            : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900/80 shadow-lg'
        }`}
      >
      {/* Top Banner Accent */}
      <div className="h-1.5 w-full bg-gradient-to-r from-indigo-500 via-teal-400 to-indigo-600 opacity-70 group-hover:opacity-100 transition-opacity" />

      <div className="p-5 sm:p-6 flex-1 space-y-4">
        {/* Header Badges & Actions */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-950/80 border border-indigo-700/50 text-indigo-300">
              {idea.domain}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800 text-slate-300 flex items-center gap-1">
              <Flame className="w-3 h-3 text-amber-400" />
              {idea.difficulty}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800 text-slate-300 flex items-center gap-1">
              <Clock className="w-3 h-3 text-teal-400" />
              {idea.estimatedDuration}
            </span>
          </div>

          {/* Top Quick Actions */}
          <div className="flex items-center gap-1.5 shrink-0">
            {onToggleCompare && (
              <button
                type="button"
                id={`btn-compare-${idea.id}`}
                onClick={() => onToggleCompare(idea)}
                className={`p-2 rounded-lg text-xs font-medium border transition-colors ${
                  isComparing
                    ? 'bg-indigo-600 border-indigo-500 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
                title="Toggle compare"
              >
                Compare
              </button>
            )}

            <button
              type="button"
              id={`btn-save-${idea.id}`}
              onClick={() => onSave(idea)}
              className={`p-2 rounded-lg border transition-colors ${
                isSaved
                  ? 'bg-amber-950/70 border-amber-600/60 text-amber-300'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
              }`}
              title={isSaved ? 'Saved in local storage' : 'Save project'}
              aria-label="Save project"
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Title & Tagline */}
        <div>
          <h3 
            className="text-lg sm:text-xl font-bold text-white hover:text-indigo-300 transition-colors cursor-pointer leading-snug"
            onClick={() => onSelect(idea)}
          >
            {idea.title}
          </h3>
          <p className="text-xs text-indigo-300/80 font-medium mt-1 leading-relaxed">
            {idea.tagline}
          </p>
        </div>

        {/* Scores Meter */}
        <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-slate-950/70 border border-slate-800/80">
          <div>
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-400 mb-1">
              <span>Innovation Score</span>
              <span className="text-indigo-300 font-bold font-mono">{idea.innovationScore}/100</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-indigo-500 to-teal-400 rounded-full"
                style={{ width: `${idea.innovationScore}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-400 mb-1">
              <span>Practicality Score</span>
              <span className="text-teal-300 font-bold font-mono">{idea.practicalityScore}/100</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 rounded-full"
                style={{ width: `${idea.practicalityScore}%` }}
              />
            </div>
          </div>
        </div>

        {/* Problem & Solution Summary */}
        <div className="space-y-2 text-xs">
          <div>
            <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px] block">
              The Real Problem:
            </span>
            <p className="text-slate-300 mt-0.5 line-clamp-2 leading-relaxed">
              {idea.problem}
            </p>
          </div>

          <div>
            <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px] block">
              Proposed Solution:
            </span>
            <p className="text-slate-300 mt-0.5 line-clamp-2 leading-relaxed">
              {idea.solution}
            </p>
          </div>
        </div>

        {/* AI & ML Component Callout */}
        <div className="p-3 rounded-xl bg-indigo-950/30 border border-indigo-800/40 flex items-start gap-2.5">
          <BrainCircuit className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
          <div className="min-w-0">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300">
              AI / Model Component
            </span>
            <p className="text-xs text-slate-300 mt-0.5 line-clamp-2">
              {idea.aiUsage}
            </p>
          </div>
        </div>

        {/* Recommended Tech Tags */}
        <div>
          <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider block mb-1.5">
            Recommended Tech Stack:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {idea.recommendedTechnologies.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded bg-slate-800/90 text-slate-300 text-[11px] font-mono border border-slate-700/50"
              >
                {tech}
              </span>
            ))}
            {idea.recommendedTechnologies.length > 5 && (
              <span className="px-1.5 py-0.5 text-[10px] text-slate-500 font-mono">
                +{idea.recommendedTechnologies.length - 5} more
              </span>
            )}
          </div>
        </div>

        {/* Collapsible Details */}
        {expanded && (
          <div className="pt-3 border-t border-slate-800/80 space-y-3 text-xs animate-in fade-in-50">
            <div>
              <span className="font-semibold text-slate-400 uppercase text-[10px] tracking-wider block">
                Target Users:
              </span>
              <p className="text-slate-300 mt-0.5">{idea.targetUsers}</p>
            </div>

            <div>
              <span className="font-semibold text-slate-400 uppercase text-[10px] tracking-wider block">
                Why This Matches Your Skills:
              </span>
              <p className="text-slate-300 mt-0.5 leading-relaxed">{idea.whyMatchesSkills}</p>
            </div>

            <div>
              <span className="font-semibold text-slate-400 uppercase text-[10px] tracking-wider block mb-1">
                Main Features to Implement:
              </span>
              <ul className="space-y-1 text-slate-300">
                {idea.mainFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <Check className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Expand/Collapse Toggle */}
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-medium transition-colors"
        >
          {expanded ? (
            <>
              <span>Show Less Details</span>
              <ChevronUp className="w-3.5 h-3.5" />
            </>
          ) : (
            <>
              <span>Show All Features & Skill Match</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </div>

      {/* Card Action Footer */}
      <div className="p-4 bg-slate-950/80 border-t border-slate-800/90 flex items-center justify-between gap-2">
        <button
          type="button"
          id={`btn-view-project-${idea.id}`}
          onClick={() => onSelect(idea)}
          className="px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-medium border border-slate-800 transition-colors flex items-center gap-1.5"
        >
          <Eye className="w-3.5 h-3.5 text-slate-400" />
          <span>View Project</span>
        </button>

        <button
          type="button"
          id={`btn-generate-blueprint-${idea.id}`}
          onClick={() => onGenerateBlueprint(idea)}
          className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/30 transition-all flex items-center gap-1.5"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Generate Blueprint</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
    </Card3D>
  );
};
