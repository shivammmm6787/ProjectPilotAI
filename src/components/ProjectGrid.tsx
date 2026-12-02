import React, { useState, useMemo } from 'react';
import { ProjectIdea } from '../types';
import { ProjectCard } from './ProjectCard';
import { ComparisonModal } from './ComparisonModal';
import { 
  Sparkles, 
  ArrowUpDown, 
  Filter, 
  Layers, 
  ArrowRight, 
  CheckCircle2,
  RefreshCw,
  Compass,
  Flame,
  Check
} from 'lucide-react';

interface ProjectGridProps {
  ideas: ProjectIdea[];
  selectedProject: ProjectIdea | null;
  savedIds: string[];
  onSelectProject: (idea: ProjectIdea) => void;
  onSaveProject: (idea: ProjectIdea) => void;
  onGenerateBlueprint: (idea: ProjectIdea) => void;
  onNewGenerator: () => void;
  onSelectDomain?: (domain: string) => void;
  onRegenerateBatch?: () => void;
  currentDomain?: string;
  isLoading?: boolean;
}

const AVAILABLE_DOMAINS = [
  'All Domains',
  'Healthcare',
  'Finance',
  'Cybersecurity',
  'Education',
  'Agriculture',
  'Smart City',
  'Environment'
];

export const ProjectGrid: React.FC<ProjectGridProps> = ({
  ideas,
  selectedProject,
  savedIds,
  onSelectProject,
  onSaveProject,
  onGenerateBlueprint,
  onNewGenerator,
  onSelectDomain,
  onRegenerateBatch,
  currentDomain,
  isLoading = false,
}) => {
  const [sortBy, setSortBy] = useState<'default' | 'innovation' | 'practicality'>('default');
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | 'Beginner' | 'Intermediate' | 'Advanced'>('All');
  const [selectedDomainTab, setSelectedDomainTab] = useState<string>(currentDomain || 'All Domains');
  const [comparingIds, setComparingIds] = useState<string[]>([]);
  const [showComparisonModal, setShowComparisonModal] = useState(false);

  const toggleCompare = (idea: ProjectIdea) => {
    if (comparingIds.includes(idea.id)) {
      setComparingIds(comparingIds.filter((id) => id !== idea.id));
    } else {
      if (comparingIds.length >= 3) {
        setComparingIds([...comparingIds.slice(1), idea.id]);
      } else {
        setComparingIds([...comparingIds, idea.id]);
      }
    }
  };

  const handleDomainChange = (domain: string) => {
    setSelectedDomainTab(domain);
    if (domain !== 'All Domains' && onSelectDomain) {
      onSelectDomain(domain);
    }
  };

  const filteredAndSortedIdeas = useMemo(() => {
    let list = [...ideas];

    // Filter by difficulty if not 'All'
    if (difficultyFilter !== 'All') {
      list = list.filter((idea) => idea.difficulty === difficultyFilter);
    }

    // Filter by domain if 'All Domains' is not selected and ideas contain multiple domains
    if (selectedDomainTab !== 'All Domains') {
      const matched = list.filter((idea) => idea.domain?.toLowerCase() === selectedDomainTab.toLowerCase());
      if (matched.length > 0) {
        list = matched;
      }
    }

    // Sort list
    if (sortBy === 'innovation') {
      list.sort((a, b) => b.innovationScore - a.innovationScore);
    } else if (sortBy === 'practicality') {
      list.sort((a, b) => b.practicalityScore - a.practicalityScore);
    }

    return list;
  }, [ideas, difficultyFilter, selectedDomainTab, sortBy]);

  const comparedIdeas = useMemo(() => {
    return ideas.filter((idea) => comparingIds.includes(idea.id));
  }, [ideas, comparingIds]);

  if (ideas.length === 0 && !isLoading) {
    return (
      <div id="ideas-empty-state" className="max-w-3xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-indigo-950/60 border border-indigo-800/40 flex items-center justify-center text-indigo-400 mx-auto">
          <Layers className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white">No Project Ideas Generated Yet</h2>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            Input your technical skills and domain preferences to generate tailored, defense-ready final-year capstone ideas.
          </p>
        </div>
        <button
          onClick={onNewGenerator}
          className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition-all inline-flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          <span>Open Project Generator</span>
        </button>
      </div>
    );
  }

  return (
    <div id="ideas-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Header & Action Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-900/60 border border-slate-800 p-6 rounded-2xl">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Step 02</span>
          <div className="flex flex-wrap items-center gap-3 mt-1">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              AI Generated Project Ideas
            </h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-950 border border-indigo-700/50 text-indigo-300">
              {filteredAndSortedIdeas.length} Distinct Projects
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Diverse capstone projects calibrated to your exact skills. Select any project to build a complete 26-point blueprint.
          </p>
        </div>

        {/* Global Toolbar */}
        <div className="flex flex-wrap items-center gap-2.5">
          {onRegenerateBatch && (
            <button
              id="btn-regenerate-diverse-batch"
              onClick={onRegenerateBatch}
              disabled={isLoading}
              className="px-3.5 py-2 rounded-xl bg-indigo-600/90 hover:bg-indigo-500 text-white border border-indigo-500/50 text-xs font-semibold shadow-md transition-all flex items-center gap-1.5 disabled:opacity-50"
              title="Generate a fresh, completely different batch of projects"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              <span>Get Different Projects</span>
            </button>
          )}

          <button
            onClick={onNewGenerator}
            className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs font-medium transition-colors flex items-center gap-1.5"
          >
            <Compass className="w-3.5 h-3.5 text-indigo-400" />
            <span>Customize Input</span>
          </button>
        </div>
      </div>

      {/* Domain Quick-Switcher Bar */}
      <div className="bg-slate-900/40 border border-slate-800/80 p-3.5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider shrink-0 flex items-center gap-1 mr-1">
            <Compass className="w-3.5 h-3.5 text-indigo-400" />
            Domain:
          </span>
          {AVAILABLE_DOMAINS.map((dom) => {
            const isActive = selectedDomainTab.toLowerCase() === dom.toLowerCase();
            return (
              <button
                key={dom}
                onClick={() => handleDomainChange(dom)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'bg-slate-950/70 text-slate-400 hover:text-slate-200 border border-slate-800/80 hover:border-slate-700'
                }`}
              >
                {dom}
              </button>
            );
          })}
        </div>

        {/* Secondary Filter & Sort Options */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {/* Difficulty Filter */}
          <div className="flex items-center bg-slate-950 border border-slate-800 rounded-xl p-1 text-xs font-medium">
            <span className="px-2 text-slate-500 flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              Level:
            </span>
            {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
              <button
                key={lvl}
                onClick={() => setDifficultyFilter(lvl)}
                className={`px-2.5 py-1 rounded-lg transition-colors ${
                  difficultyFilter === lvl
                    ? 'bg-slate-800 text-white font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>

          {/* Sorting Controls */}
          <div className="flex items-center bg-slate-950 border border-slate-800 rounded-xl p-1 text-xs font-medium">
            <span className="px-2 text-slate-500 flex items-center gap-1">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
              Sort:
            </span>
            <button
              onClick={() => setSortBy('default')}
              className={`px-2.5 py-1 rounded-lg transition-colors ${
                sortBy === 'default'
                  ? 'bg-slate-800 text-white font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Default
            </button>
            <button
              onClick={() => setSortBy('innovation')}
              className={`px-2.5 py-1 rounded-lg transition-colors ${
                sortBy === 'innovation'
                  ? 'bg-indigo-600 text-white font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Innovation
            </button>
            <button
              onClick={() => setSortBy('practicality')}
              className={`px-2.5 py-1 rounded-lg transition-colors ${
                sortBy === 'practicality'
                  ? 'bg-teal-600 text-white font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Practicality
            </button>
          </div>
        </div>
      </div>

      {/* Floating Compare Drawer (if any checked) */}
      {comparingIds.length > 0 && (
        <div id="compare-banner" className="p-4 rounded-xl bg-indigo-950/90 border border-indigo-700/60 shadow-xl flex items-center justify-between gap-4 animate-in slide-in-from-top-3">
          <div className="flex items-center gap-2 text-sm text-indigo-200">
            <CheckCircle2 className="w-4 h-4 text-teal-400" />
            <span>
              <strong>{comparingIds.length}</strong> project{comparingIds.length > 1 ? 's' : ''} selected for comparison
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setComparingIds([])}
              className="text-xs text-slate-400 hover:text-slate-200 px-2 py-1"
            >
              Clear
            </button>
            <button
              onClick={() => setShowComparisonModal(true)}
              className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md flex items-center gap-1.5"
            >
              <span>Compare Side-by-Side</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Cards Grid */}
      {filteredAndSortedIdeas.length === 0 ? (
        <div className="py-16 text-center space-y-4 bg-slate-900/30 border border-dashed border-slate-800 rounded-2xl">
          <p className="text-slate-400 text-sm">
            No projects found matching current filter ({difficultyFilter} difficulty).
          </p>
          <button
            onClick={() => setDifficultyFilter('All')}
            className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-semibold text-indigo-300 hover:bg-slate-700"
          >
            Show All Difficulties
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredAndSortedIdeas.map((idea) => (
            <ProjectCard
              key={idea.id}
              idea={idea}
              isSaved={savedIds.includes(idea.id)}
              isSelected={selectedProject?.id === idea.id}
              onSelect={onSelectProject}
              onSave={onSaveProject}
              onGenerateBlueprint={onGenerateBlueprint}
              isComparing={comparingIds.includes(idea.id)}
              onToggleCompare={toggleCompare}
            />
          ))}
        </div>
      )}

      {/* Comparison Modal */}
      {showComparisonModal && (
        <ComparisonModal
          ideas={comparedIdeas}
          onClose={() => setShowComparisonModal(false)}
          onSelectBlueprint={onGenerateBlueprint}
        />
      )}
    </div>
  );
};
