import React from 'react';
import { ActivePage } from '../types';
import { Sparkles, ShieldCheck, Heart, Github, Terminal } from 'lucide-react';

interface FooterProps {
  setActivePage: (page: ActivePage) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActivePage }) => {
  return (
    <footer id="main-footer" className="border-t border-slate-800/80 bg-slate-950 py-12 mt-20 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="text-base font-extrabold text-white tracking-tight">
                ProjectPilot <span className="text-indigo-400">AI</span>
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                v1.0 Capstone Edition
              </span>
            </div>
            <p className="text-slate-400 max-w-sm leading-relaxed">
              &ldquo;From Idea to Implementation — Your AI Project Mentor&rdquo;. Helping university students construct rigorous, defense-ready capstones.
            </p>
          </div>

          {/* Quick nav links */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs">
            <div className="space-y-2">
              <span className="font-bold text-slate-200 uppercase tracking-wider text-[10px]">
                Product
              </span>
              <ul className="space-y-1.5">
                <li>
                  <button onClick={() => setActivePage('landing')} className="hover:text-indigo-400 transition-colors">
                    Overview & Features
                  </button>
                </li>
                <li>
                  <button onClick={() => setActivePage('generator')} className="hover:text-indigo-400 transition-colors">
                    Project Generator
                  </button>
                </li>
                <li>
                  <button onClick={() => setActivePage('ideas')} className="hover:text-indigo-400 transition-colors">
                    Idea Comparison
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <span className="font-bold text-slate-200 uppercase tracking-wider text-[10px]">
                Execution
              </span>
              <ul className="space-y-1.5">
                <li>
                  <button onClick={() => setActivePage('blueprint')} className="hover:text-indigo-400 transition-colors">
                    26-Point Blueprint
                  </button>
                </li>
                <li>
                  <button onClick={() => setActivePage('roadmap')} className="hover:text-indigo-400 transition-colors">
                    Adaptive Roadmap
                  </button>
                </li>
                <li>
                  <button onClick={() => setActivePage('mentor')} className="hover:text-indigo-400 transition-colors">
                    AI Mentor Chat
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <span className="font-bold text-slate-200 uppercase tracking-wider text-[10px]">
                Standards
              </span>
              <ul className="space-y-1.5 text-slate-400">
                <li className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
                  <span>Defense-Ready Specifications</span>
                </li>
                <li className="flex items-center gap-1">
                  <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Gemini 4 Hydrogen API</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <p>
            &copy; {new Date().getFullYear()} ProjectPilot AI. All rights reserved. University Capstone Engineering Platform.
          </p>
          <div className="flex items-center gap-1">
            <span>Powered by</span>
            <span className="text-slate-300 font-semibold">Google Gemini</span>
            <span className="mx-1">&bull;</span>
            <span>Zero-latency Fallback Architecture</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
