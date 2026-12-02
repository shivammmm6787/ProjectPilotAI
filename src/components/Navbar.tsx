import React, { useState } from 'react';
import { ActivePage, ProjectIdea } from '../types';
import { 
  Compass, 
  Sparkles, 
  FileText, 
  Bot, 
  Bookmark, 
  Layers, 
  Menu, 
  X, 
  CheckCircle2,
  Calendar
} from 'lucide-react';

interface NavbarProps {
  activePage: ActivePage;
  setActivePage: (page: ActivePage) => void;
  selectedProject: ProjectIdea | null;
  savedCount: number;
  hasGeminiKey: boolean;
  isCheckingGemini?: boolean;
  geminiError?: string | null;
  onOpenDemo: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  setActivePage,
  selectedProject,
  savedCount,
  hasGeminiKey,
  isCheckingGemini = false,
  geminiError,
  onOpenDemo,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'landing' as ActivePage, label: 'Overview', icon: Compass },
    { id: 'generator' as ActivePage, label: 'Generator', icon: Sparkles },
    { id: 'ideas' as ActivePage, label: 'Ideas', icon: Layers },
    { id: 'blueprint' as ActivePage, label: 'Blueprint', icon: FileText },
    { id: 'roadmap' as ActivePage, label: 'Roadmap', icon: Calendar },
    { id: 'mentor' as ActivePage, label: 'AI Mentor', icon: Bot },
    { id: 'saved' as ActivePage, label: 'Saved', icon: Bookmark, badge: savedCount },
  ];

  const handleNavClick = (page: ActivePage) => {
    setActivePage(page);
    setMobileMenuOpen(false);
  };

  return (
    <header id="main-navbar" className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Logo & Brand */}
        <div 
          id="navbar-brand"
          onClick={() => handleNavClick('landing')}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-teal-400 p-0.5 shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/30 transition-all">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-indigo-400 group-hover:scale-110 transition-transform" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                ProjectPilot <span className="text-indigo-400">AI</span>
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-indigo-950/60 text-indigo-300 border border-indigo-700/40">
                Capstone Edition
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block -mt-0.5">
              From Idea to Implementation
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav id="desktop-nav" className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-3.5 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                  isActive
                    ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="ml-0.5 px-1.5 py-0.2 text-[10px] font-bold rounded-full bg-indigo-500 text-white">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Action & Context Pill */}
        <div className="hidden sm:flex items-center gap-2.5">
          {/* Gemini API Status Badge */}
          <div
            id="navbar-gemini-status"
            className={`text-xs px-2.5 py-1.5 rounded-full border flex items-center gap-1.5 transition-colors ${
              isCheckingGemini
                ? 'bg-slate-900/90 border-slate-700 text-slate-300'
                : geminiError
                  ? 'bg-rose-950/60 border-rose-600/40 text-rose-300'
                  : hasGeminiKey
                    ? 'bg-emerald-950/60 border-emerald-600/40 text-emerald-300'
                    : 'bg-slate-900/90 border-slate-800 text-slate-300'
            }`}
            title={
              isCheckingGemini
                ? 'Verifying Gemini API connection...'
                : geminiError
                  ? geminiError
                  : hasGeminiKey
                    ? 'Gemini 4 Hydrogen API Connected & Verified'
                    : 'GEMINI_API_KEY not configured. Add GEMINI_API_KEY in Vercel Environment Variables or Settings > Secrets for live generation.'
            }
          >
            <Sparkles
              className={`w-3.5 h-3.5 ${
                isCheckingGemini
                  ? 'text-indigo-400 animate-pulse'
                  : geminiError
                    ? 'text-rose-400'
                    : hasGeminiKey
                      ? 'text-emerald-400'
                      : 'text-indigo-400'
              }`}
            />
            <span className="text-[11px] font-medium hidden md:inline">
              {isCheckingGemini
                ? 'Connecting...'
                : geminiError
                  ? 'API Key Issue'
                  : hasGeminiKey
                    ? 'Gemini 4 Hydrogen'
                    : 'Offline Mode'}
            </span>
          </div>

          {selectedProject ? (
            <div 
              id="navbar-active-project-pill"
              onClick={() => handleNavClick('blueprint')}
              className="cursor-pointer max-w-[210px] truncate text-xs px-3 py-1.5 rounded-full bg-slate-900 border border-slate-700/80 text-slate-300 hover:border-indigo-500/60 transition-colors flex items-center gap-1.5 shadow-sm"
              title={selectedProject.title}
            >
              <div className="w-2 h-2 rounded-full bg-emerald-400 shrink-0 animate-pulse" />
              <span className="truncate">Active: <strong className="text-white font-medium">{selectedProject.title.split('—')[0]}</strong></span>
            </div>
          ) : (
            <button
              id="navbar-quick-demo-btn"
              onClick={onOpenDemo}
              className="text-xs px-3 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-700/50 text-indigo-300 hover:bg-indigo-900/50 transition-colors flex items-center gap-1.5 font-medium"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />
              <span>Load Demo Flow</span>
            </button>
          )}

          <button
            id="navbar-cta-generate"
            onClick={() => handleNavClick('generator')}
            className="text-xs sm:text-sm font-medium px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white shadow-md shadow-indigo-600/25 transition-all flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>New Project</span>
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-menu-drawer" className="lg:hidden border-b border-slate-800 bg-slate-950/95 backdrop-blur-xl px-4 pt-2 pb-6 space-y-2 animate-in slide-in-from-top-4">
          {selectedProject && (
            <div className="p-3 mb-3 rounded-lg bg-slate-900/80 border border-slate-800 text-xs text-slate-300">
              <span className="text-slate-400 block mb-0.5">Active Project</span>
              <p className="font-semibold text-white truncate">{selectedProject.title}</p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  id={`mobile-nav-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`p-3 rounded-xl text-left text-sm font-medium flex items-center gap-2.5 transition-all ${
                    isActive
                      ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40'
                      : 'bg-slate-900/60 text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                  <span className="flex-1">{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-indigo-500 text-white">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="pt-3 flex gap-2">
            <button
              onClick={onOpenDemo}
              className="flex-1 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-medium text-slate-200 text-center"
            >
              Load Demo Flow
            </button>
            <button
              onClick={() => handleNavClick('generator')}
              className="flex-1 py-2.5 rounded-lg bg-indigo-600 text-xs font-semibold text-white text-center shadow-lg shadow-indigo-600/30"
            >
              Generate Project
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
