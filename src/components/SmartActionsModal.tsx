import React, { useState } from 'react';
import { ProjectIdea, ProjectBlueprint } from '../types';
import { apiService } from '../services/api';
import Markdown from 'react-markdown';
import { 
  Sparkles, 
  X, 
  Copy, 
  Check, 
  Bot, 
  HelpCircle, 
  Users, 
  Flame, 
  Scissors, 
  Database, 
  Network, 
  FileText, 
  Briefcase, 
  Calendar,
  AlertCircle
} from 'lucide-react';

interface SmartActionsModalProps {
  project: ProjectIdea;
  blueprint?: ProjectBlueprint | null;
  onClose: () => void;
  onSendToMentor: (query: string) => void;
  onShowToast: (title: string, desc?: string, type?: 'success' | 'error' | 'info') => void;
}

const ACTION_CARDS = [
  {
    action: 'viva_questions',
    title: 'Generate Viva Defense Questions',
    desc: 'Top 10 hard questions examiners will ask with model answers.',
    icon: HelpCircle,
    color: 'text-amber-400',
  },
  {
    action: 'team_division',
    title: '3-Person Team Task Division',
    desc: 'Exact role assignment: Frontend, Backend, AI/Data lead.',
    icon: Users,
    color: 'text-indigo-400',
  },
  {
    action: 'more_innovative',
    title: 'Make Project More Innovative',
    desc: 'Elevate with edge ML, zero-knowledge proofs, or low-latency DSP.',
    icon: Flame,
    color: 'text-rose-400',
  },
  {
    action: 'reduce_complexity',
    title: 'Reduce Complexity for 4-Week Deadline',
    desc: 'Streamline to bulletproof MVP without sacrificing core grade.',
    icon: Scissors,
    color: 'text-teal-400',
  },
  {
    action: 'full_database_schema',
    title: 'PostgreSQL / SQL DDL Schema',
    desc: 'Complete normalized CREATE TABLE scripts with indexes & constraints.',
    icon: Database,
    color: 'text-emerald-400',
  },
  {
    action: 'system_architecture_ascii',
    title: 'System Architecture (ASCII Diagram)',
    desc: 'Copy-pasteable ASCII flowchart for reports and presentations.',
    icon: Network,
    color: 'text-cyan-400',
  },
  {
    action: 'research_paper_summary',
    title: 'Research Paper Summary & Abstract',
    desc: 'IEEE conference format abstract, novelty claims, and methodology.',
    icon: FileText,
    color: 'text-violet-400',
  },
  {
    action: 'resume_bullets',
    title: 'Google X-Y-Z Resume Bullets',
    desc: 'Recruiter-ready bullet points showing quantified engineering impact.',
    icon: Briefcase,
    color: 'text-blue-400',
  },
  {
    action: 'development_plan_8w',
    title: '8-Week Sprint Plan',
    desc: 'Detailed weekly sprints, acceptance criteria, and demo dates.',
    icon: Calendar,
    color: 'text-pink-400',
  },
];

export const SmartActionsModal: React.FC<SmartActionsModalProps> = ({
  project,
  blueprint,
  onClose,
  onSendToMentor,
  onShowToast,
}) => {
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleRunAction = async (action: string) => {
    setSelectedAction(action);
    setLoading(true);
    setResult(null);

    try {
      const res = await apiService.runSmartAction(
        project,
        action,
        blueprint || undefined
      );
      setResult(res.markdown);
      onShowToast('Action Completed', `Generated output for ${action.replace(/_/g, ' ')}`, 'success');
    } catch (err: any) {
      onShowToast('Execution Issue', err?.message || 'Failed to run action', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    setCopied(true);
    onShowToast('Copied to Clipboard', 'You can paste this directly into your report or presentation.', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="smart-actions-modal-backdrop" className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div id="smart-actions-card" className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in zoom-in-95">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 bg-slate-950/60 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Smart AI Defense & Engineering Actions</h2>
              <p className="text-xs text-slate-400">
                Contextual execution for: <strong className="text-indigo-300 font-medium">{project.title}</strong>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content area: Grid on left/top, Output on right/bottom */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* 9 Action Buttons Grid */}
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-3">
              Select an AI Action to Execute:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {ACTION_CARDS.map((card) => {
                const Icon = card.icon;
                const isCurrent = selectedAction === card.action;
                return (
                  <button
                    key={card.action}
                    id={`btn-action-${card.action}`}
                    onClick={() => handleRunAction(card.action)}
                    disabled={loading}
                    className={`p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between ${
                      isCurrent
                        ? 'bg-indigo-950/60 border-indigo-500 ring-1 ring-indigo-500'
                        : 'bg-slate-950/70 border-slate-800 hover:border-slate-700 hover:bg-slate-950'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <Icon className={`w-4 h-4 ${card.color}`} />
                        <span className="text-xs font-bold text-white">{card.title}</span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-snug">{card.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="p-8 rounded-2xl bg-slate-950 border border-slate-800 text-center space-y-3">
              <div className="w-7 h-7 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-xs font-medium text-indigo-300">
                Gemini AI is analyzing project requirements & generating strategic response...
              </p>
            </div>
          )}

          {/* Output Display Area */}
          {result && !loading && (
            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 animate-in fade-in-50">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-teal-400" />
                  <h4 className="text-sm font-bold text-white">
                    Generated Result
                  </h4>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopy}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-medium text-slate-200 transition-colors flex items-center gap-1.5"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>

                  <button
                    onClick={() => {
                      onSendToMentor(`Regarding the ${selectedAction?.replace(/_/g, ' ')} output, can you give me more specific implementation tips?`);
                      onClose();
                    }}
                    className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition-colors flex items-center gap-1.5"
                  >
                    <Bot className="w-3.5 h-3.5" />
                    <span>Discuss in Mentor Chat</span>
                  </button>
                </div>
              </div>

              {/* Rendered Markdown Output */}
              <div className="markdown-body prose prose-invert max-w-none text-xs sm:text-sm text-slate-200 space-y-3 leading-relaxed">
                <Markdown>{result}</Markdown>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/60 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
