import React, { useState } from 'react';
import { ProjectIdea } from '../types';
import { 
  Bookmark, 
  Trash2, 
  FileText, 
  Bot, 
  Download, 
  Search, 
  Sparkles, 
  Layers, 
  Flame, 
  Clock, 
  ArrowRight,
  Zap
} from 'lucide-react';

interface SavedProjectsProps {
  savedProjects: ProjectIdea[];
  onSelectProject: (idea: ProjectIdea) => void;
  onGenerateBlueprint: (idea: ProjectIdea) => void;
  onOpenMentor: (idea: ProjectIdea) => void;
  onRemoveSaved: (id: string) => void;
  onLoadDemo: () => void;
  onShowToast: (title: string, desc?: string, type?: 'success' | 'error' | 'info') => void;
}

export const SavedProjects: React.FC<SavedProjectsProps> = ({
  savedProjects,
  onSelectProject,
  onGenerateBlueprint,
  onOpenMentor,
  onRemoveSaved,
  onLoadDemo,
  onShowToast,
}) => {
  const [search, setSearch] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('All');

  const domains = ['All', ...Array.from(new Set(savedProjects.map((p) => p.domain)))];

  const filtered = savedProjects.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.tagline.toLowerCase().includes(search.toLowerCase()) ||
      p.problem.toLowerCase().includes(search.toLowerCase());
    const matchesDomain = selectedDomain === 'All' || p.domain === selectedDomain;
    return matchesSearch && matchesDomain;
  });

  const handleExportJSON = () => {
    const dataStr = JSON.stringify(savedProjects, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `projectpilot_saved_projects_${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    onShowToast('Export Complete', 'Saved projects downloaded as JSON', 'success');
  };

  return (
    <div id="saved-projects-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/60 border border-slate-800 p-6 rounded-2xl">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Library</span>
          <div className="flex items-center gap-3 mt-1">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Saved Project Concepts
            </h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-950/80 border border-amber-700/50 text-amber-300">
              {savedProjects.length} Saved
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Projects preserved in your local browser storage. Access blueprints and mentors anytime.
          </p>
        </div>

        {savedProjects.length > 0 && (
          <div className="flex items-center gap-2">
            <button
              onClick={handleExportJSON}
              className="px-4 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5 text-teal-400" />
              <span>Export JSON</span>
            </button>
          </div>
        )}
      </div>

      {savedProjects.length === 0 ? (
        <div className="max-w-xl mx-auto py-16 text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 mx-auto">
            <Bookmark className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">No Saved Projects Yet</h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1.5">
              Bookmark ideas from the Project Generator or load sample projects to test the complete workflow.
            </p>
          </div>
          <button
            onClick={onLoadDemo}
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-indigo-600/30 transition-all inline-flex items-center gap-2"
          >
            <Zap className="w-4 h-4 text-teal-300" />
            <span>Load Sample Healthcare Projects</span>
          </button>
        </div>
      ) : (
        <>
          {/* Search & Domain Filters */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search saved projects by title, keywords or problem..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>

            {domains.length > 2 && (
              <div className="flex items-center gap-1 overflow-x-auto pb-1">
                {domains.map((d) => (
                  <button
                    key={d}
                    onClick={() => setSelectedDomain(d)}
                    className={`px-3 py-2 rounded-xl text-xs font-medium transition-colors whitespace-nowrap ${
                      selectedDomain === d
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((idea) => (
              <div
                key={idea.id}
                className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-950/80 border border-indigo-700/40 text-indigo-300">
                        {idea.domain}
                      </span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Flame className="w-3.5 h-3.5 text-amber-400" />
                        {idea.difficulty}
                      </span>
                    </div>

                    <button
                      onClick={() => onRemoveSaved(idea.id)}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-950/40 transition-colors"
                      title="Remove from saved"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <h3 className="text-lg font-bold text-white leading-snug">
                    {idea.title}
                  </h3>
                  <p className="text-xs text-indigo-300/80 font-medium mt-1">
                    {idea.tagline}
                  </p>

                  <p className="text-xs text-slate-300 mt-3 line-clamp-2 leading-relaxed">
                    {idea.problem}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1">
                    {idea.recommendedTechnologies.slice(0, 4).map((tech) => (
                      <span key={tech} className="px-2 py-0.5 rounded bg-slate-950 text-slate-300 text-[10px] font-mono border border-slate-800">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onOpenMentor(idea)}
                    className="px-3 py-2 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-xs font-medium text-slate-300 hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <Bot className="w-3.5 h-3.5 text-indigo-400" />
                    <span>AI Mentor</span>
                  </button>

                  <button
                    onClick={() => onGenerateBlueprint(idea)}
                    className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition-all flex items-center gap-1.5 shadow-md"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>View Blueprint</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
