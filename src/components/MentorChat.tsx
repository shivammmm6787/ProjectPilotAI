import React, { useState, useRef, useEffect } from 'react';
import { MentorMessage, ProjectIdea, ProjectBlueprint } from '../types';
import { apiService } from '../services/api';
import Markdown from 'react-markdown';
import { Card3D } from './Card3D';
import { CyberCanvas3D } from './CyberCanvas3D';
import { 
  Bot, 
  Send, 
  User, 
  Sparkles, 
  Copy, 
  Check, 
  Trash2, 
  HelpCircle, 
  AlertTriangle,
  Code2,
  GraduationCap,
  Users,
  Terminal,
  X,
  Bug,
  Lightbulb,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  Box,
  Layers
} from 'lucide-react';

interface MentorChatProps {
  project: ProjectIdea | null;
  blueprint: ProjectBlueprint | null;
  onOpenSmartActions: () => void;
  onShowToast: (title: string, desc?: string, type?: 'success' | 'error' | 'info') => void;
  initialQuery?: string | null;
}

type PromptCategory = 'general' | 'errors' | 'tech' | 'viva' | 'team';

const PROMPT_CATEGORIES: Record<PromptCategory, { label: string; icon: any; prompts: string[] }> = {
  general: {
    label: 'Ask Any Question',
    icon: Sparkles,
    prompts: [
      "Explain Quicksort algorithm & Big-O with TypeScript & Python code",
      "Explain Docker containers vs Virtual Machines (VMs)",
      "How do React hooks work under the hood and how to avoid infinite re-renders?",
      "Explain Neural Networks, Transformers, and Self-Attention like ChatGPT/Gemini",
    ],
  },
  errors: {
    label: 'Debug Errors',
    icon: Bug,
    prompts: [
      "Fix TypeError: Cannot read properties of undefined (reading 'map')",
      "Fix CORS policy blocked by Access-Control-Allow-Origin error",
      "Fix Error: listen EADDRINUSE: address already in use :::3000",
      "Fix ModuleNotFoundError: No module named in Python/FastAPI",
    ],
  },
  tech: {
    label: 'Architecture & Stack',
    icon: Lightbulb,
    prompts: [
      "Explain how WebSockets work compared to HTTP polling in this project",
      "What database should I use (SQL vs NoSQL) and how do I design the schema?",
      "How do I implement secure JWT authentication with role-based access?",
      "How do I write unit and integration tests with Jest or PyTest?",
    ],
  },
  viva: {
    label: 'Viva & Defense',
    icon: GraduationCap,
    prompts: [
      "What are the 8 toughest technical questions the external examiner will ask?",
      "How do I justify our chosen architectural trade-offs in 60 seconds?",
      "What is our system's biggest weakness and how do we defend it?",
      "How do we structure our 7-minute presentation slide deck for top marks?",
    ],
  },
  team: {
    label: 'Team & Roadmap',
    icon: Users,
    prompts: [
      "How can a 3-person team divide responsibilities to complete in 8 weeks?",
      "What deliverables should be completed in Sprint 1 vs Sprint 2?",
      "What Git branching and PR review strategy should our team follow?",
      "How do we prevent frontend and backend members from blocking each other?",
    ],
  },
};

export const MentorChat: React.FC<MentorChatProps> = ({
  project,
  blueprint,
  onOpenSmartActions,
  onShowToast,
  initialQuery,
}) => {
  const [messages, setMessages] = useState<MentorMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: project
        ? `Hello! I'm your dedicated **ProjectPilot AI Senior Mentor & Debugging Specialist**. I am actively synchronized with **"${project.title}"**.\n\n### What I can do for you:\n- 🐛 **Debug Any Error or Bug**: Paste any terminal crash, stack trace, or compiler error for an instant root-cause fix.\n- 💡 **Answer Any Technical Question**: Ask about algorithms, APIs, database schemas, or frameworks.\n- 🎓 **Viva & Defense Preparation**: Get tough questions examiners will ask and high-scoring model answers.\n- 👥 **Team Sprints & Planning**: Step-by-step 8-week task allocation for your team.\n\nHow can I help you right now?`
        : `Hello! I'm your **ProjectPilot AI Senior Mentor & Debugging Specialist**.\n\nI can help you troubleshoot **any programming error**, answer technical questions across Python, TypeScript, React, Express, C++, or SQL, and guide your capstone engineering defense.\n\n*Tip: Select any project from the Ideas tab to give me full architectural context!*`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedFollowUps: [
        "How can a 3-person team divide this in 8 weeks?",
        "What are the hardest technical challenges and how to solve them?",
        "What questions will the external examiner ask in our viva defense?",
      ],
    },
  ]);

  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<PromptCategory>('general');
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [is3DMode, setIs3DMode] = useState(true);

  // Error modal fields
  const [errorInput, setErrorInput] = useState('');
  const [codeSnippet, setCodeSnippet] = useState('');
  const [techEnvironment, setTechEnvironment] = useState('TypeScript / React / Vite');

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // If initialQuery is passed, trigger it automatically
  useEffect(() => {
    if (initialQuery && initialQuery.trim()) {
      handleSendMessage(initialQuery);
    }
  }, [initialQuery]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || isLoading) return;

    const userMessage: MentorMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: query.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await apiService.sendMentorMessage(
        query.trim(),
        project || undefined,
        blueprint || undefined,
        messages.slice(-6)
      );

      const assistantMessage: MentorMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: response.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedFollowUps: response.suggestedFollowUps || [],
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err: any) {
      onShowToast('Mentor Response Issue', err?.message || 'Failed to receive mentor advice', 'error');
    } finally {
      setIsLoading(false);
      setTimeout(() => textareaRef.current?.focus(), 100);
    }
  };

  const handleCopyMessage = (id: string, text?: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    onShowToast('Copied', 'Message content copied to clipboard', 'success');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: 'welcome-reset',
        role: 'assistant',
        content: `Chat history cleared. I'm ready for your next engineering question or error diagnosis${project ? ` regarding **${project.title}**` : ''}!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedFollowUps: [
          'How do I test this component with unit tests?',
          'What are the most common viva questions on this topic?',
          'How can a 3-person team divide this in 8 weeks?'
        ]
      },
    ]);
  };

  const handleSubmitErrorModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!errorInput.trim()) return;

    let debugPrompt = `### 🐛 Debugging Request\n**Environment / Stack**: ${techEnvironment}\n\n**Error Message / Stack Trace**:\n\`\`\`\n${errorInput.trim()}\n\`\`\``;
    
    if (codeSnippet.trim()) {
      debugPrompt += `\n\n**Relevant Code Snippet**:\n\`\`\`\n${codeSnippet.trim()}\n\`\`\``;
    }

    debugPrompt += `\n\nPlease provide:\n1. Root Cause Analysis\n2. Exact Code Fix with Before vs After\n3. Terminal troubleshooting steps\n4. Prevention tip for viva defense.`;

    setShowErrorModal(false);
    setErrorInput('');
    setCodeSnippet('');
    handleSendMessage(debugPrompt);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div id="mentor-chat-container" className="relative max-w-5xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 h-[calc(100vh-5rem)] flex flex-col">
      {/* Ambient 3D Cyber Depth Canvas */}
      {is3DMode && (
        <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none opacity-60">
          <CyberCanvas3D density={28} />
        </div>
      )}

      {/* Header bar with project status & quick tools */}
      <div className={`p-3.5 sm:p-4 rounded-2xl bg-slate-900/90 border flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0 mb-3 z-10 transition-all ${
        is3DMode 
          ? 'border-indigo-500/40 shadow-2xl shadow-indigo-950/50 backdrop-blur-md' 
          : 'border-slate-800 shadow-lg'
      }`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-teal-500 to-emerald-400 p-0.5 shadow-md shadow-indigo-600/20 shrink-0">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Bot className="w-5 h-5 text-teal-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-sm sm:text-base font-bold text-white">
                ProjectPilot AI Mentor
              </h2>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950/80 border border-emerald-700/50 text-emerald-300 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Universal Q&A & Debugger
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-indigo-950/80 border border-indigo-700/50 text-indigo-300">
                <Sparkles className="w-2.5 h-2.5 text-teal-300" />
                Gemini 4 Hydrogen
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {project ? (
                <span>
                  Active Context: <strong className="text-indigo-300">{project.title.split('—')[0]}</strong>
                </span>
              ) : (
                'Universal Senior Engineering Mentor & Troubleshooter (Answers ANY question)'
              )}
            </p>
          </div>
        </div>

        {/* Quick action triggers */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* 3D Hologram Toggle */}
          <button
            id="toggle-3d-mode-btn"
            type="button"
            onClick={() => setIs3DMode(!is3DMode)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm ${
              is3DMode
                ? 'bg-indigo-600/30 border-indigo-500 text-indigo-200 shadow-indigo-500/20'
                : 'bg-slate-950 hover:bg-slate-800 border-slate-800 text-slate-400'
            }`}
            title="Toggle 3D Holographic Perspective and Depth Mesh"
          >
            <Box className="w-3.5 h-3.5 text-indigo-400" />
            <span className="hidden xs:inline">3D View</span>
          </button>

          <button
            id="open-error-debugger-btn"
            onClick={() => setShowErrorModal(true)}
            className="px-3 py-1.5 rounded-xl bg-rose-950/60 hover:bg-rose-900/60 border border-rose-700/50 text-rose-300 text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm"
            title="Paste and diagnose any error, bug, or stack trace"
          >
            <Bug className="w-3.5 h-3.5 text-rose-400" />
            <span>Debug Error</span>
          </button>

          {project && (
            <button
              onClick={onOpenSmartActions}
              className="px-3 py-1.5 rounded-xl bg-indigo-950/80 hover:bg-indigo-900/80 border border-indigo-700/50 text-indigo-300 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-teal-300" />
              <span className="hidden sm:inline">Smart Actions</span>
            </button>
          )}

          <button
            onClick={handleClearChat}
            className="p-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-rose-400 text-xs transition-colors"
            title="Clear chat history"
            aria-label="Clear chat history"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-3 sm:p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 space-y-4 mb-3">
        {messages.map((msg) => {
          const isAssistant = msg.role === 'assistant';
          const isErrorAnalysis = msg.content?.includes('🐛') || msg.content?.includes('Debugging');

          return (
            <div
              key={msg.id}
              id={`message-${msg.id}`}
              className={`flex gap-3 max-w-3xl ${isAssistant ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}
            >
              {/* Avatar */}
              <div
                className={`w-8 h-8 rounded-xl shrink-0 flex items-center justify-center text-xs font-bold ${
                  isAssistant
                    ? isErrorAnalysis
                      ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
                      : 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'bg-teal-600 text-white shadow-md shadow-teal-600/30'
                }`}
              >
                {isAssistant ? (
                  isErrorAnalysis ? <Bug className="w-4 h-4" /> : <Bot className="w-4 h-4" />
                ) : (
                  <User className="w-4 h-4" />
                )}
              </div>

              {/* Bubble Container */}
              <div className="space-y-2 flex-1 min-w-0">
                <div
                  className={`group relative p-4 sm:p-5 rounded-2xl text-xs sm:text-sm leading-relaxed border ${
                    isAssistant
                      ? isErrorAnalysis
                        ? 'bg-slate-950 border-rose-900/40 text-slate-200 shadow-lg'
                        : 'bg-slate-950 border-slate-800 text-slate-200'
                      : 'bg-indigo-600 text-white border-indigo-500 shadow-md'
                  }`}
                >
                  {/* Message Header / Timestamp */}
                  <div className="flex items-center justify-between gap-4 mb-2 opacity-60 text-[10px]">
                    <span className="font-semibold flex items-center gap-1.5">
                      {isAssistant ? (
                        isErrorAnalysis ? (
                          <>
                            <span className="px-1.5 py-0.5 rounded bg-rose-950 border border-rose-800 text-rose-300">
                              Error Diagnostic
                            </span>
                            AI Mentor
                          </>
                        ) : (
                          'AI Senior Mentor'
                        )
                      ) : (
                        'You'
                      )}
                    </span>
                    <span>{msg.timestamp}</span>
                  </div>

                  {/* Body with Markdown */}
                  {isAssistant ? (
                    <div className="markdown-body prose prose-invert max-w-none text-xs sm:text-sm space-y-2.5 overflow-x-auto">
                      <Markdown>{msg.content}</Markdown>
                    </div>
                  ) : (
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  )}

                  {/* Copy Button for Assistant */}
                  {isAssistant && (
                    <button
                      onClick={() => handleCopyMessage(msg.id, msg.content)}
                      className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-opacity"
                      title="Copy advice"
                    >
                      {copiedId === msg.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  )}
                </div>

                {/* Suggested Follow-up Prompts */}
                {isAssistant && msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && (
                  <div className="pl-1 pt-1 flex flex-wrap gap-1.5">
                    {msg.suggestedFollowUps.map((followUp, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSendMessage(followUp)}
                        disabled={isLoading}
                        className="px-2.5 py-1 rounded-lg bg-slate-900/80 hover:bg-indigo-950/80 border border-slate-800 hover:border-indigo-500/50 text-slate-300 hover:text-indigo-200 text-[11px] font-medium flex items-center gap-1 transition-all text-left"
                      >
                        <ChevronRight className="w-3 h-3 text-indigo-400 shrink-0" />
                        <span>{followUp}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex gap-3 max-w-xl mr-auto animate-in fade-in-50">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs text-indigo-300 flex items-center gap-2 shadow-lg">
              <div className="w-4 h-4 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
              <span>Analyzing your question & formulating architectural guidance...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Categorized Suggested Prompts Section */}
      <div className="mb-2 shrink-0 space-y-1.5">
        {/* Category Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none">
          {(Object.keys(PROMPT_CATEGORIES) as PromptCategory[]).map((catKey) => {
            const cat = PROMPT_CATEGORIES[catKey];
            const Icon = cat.icon;
            const isActive = activeCategory === catKey;
            return (
              <button
                key={catKey}
                onClick={() => setActiveCategory(catKey)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                <Icon className="w-3 h-3" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Prompts for Active Category */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {PROMPT_CATEGORIES[activeCategory].prompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(prompt)}
              disabled={isLoading}
              className="px-2.5 py-1 rounded-full bg-slate-900/90 hover:bg-slate-800 border border-slate-800 hover:border-indigo-500/50 text-slate-300 hover:text-white text-[11px] whitespace-nowrap transition-colors flex items-center gap-1"
            >
              <span>{prompt}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Input Form with Multi-line Textarea */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="flex items-end gap-2 shrink-0 bg-slate-900/90 border border-slate-800 p-2 rounded-2xl shadow-lg"
      >
        <div className="flex-1 min-w-0">
          <textarea
            ref={textareaRef}
            id="mentor-chat-input"
            rows={2}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              project
                ? `Ask anything about ${project.title.split('—')[0]}, paste an error, or ask any programming question... (Shift+Enter for newline)`
                : "Ask any programming question, paste an error stack trace, or request capstone guidance... (Shift+Enter for newline)"
            }
            disabled={isLoading}
            className="w-full px-3 py-2 bg-transparent text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none resize-none scrollbar-none"
          />
        </div>

        <div className="flex items-center gap-1.5 pb-1">
          <button
            type="button"
            onClick={() => setShowErrorModal(true)}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-rose-950/70 border border-slate-700 hover:border-rose-700 text-slate-400 hover:text-rose-300 transition-colors"
            title="Paste full error / stack trace"
          >
            <Bug className="w-4 h-4" />
          </button>

          <button
            type="submit"
            id="mentor-chat-send-btn"
            disabled={!input.trim() || isLoading}
            className={`px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all ${
              !input.trim() || isLoading
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30'
            }`}
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Ask AI</span>
          </button>
        </div>
      </form>

      {/* Error Debugger Modal */}
      {showErrorModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-5 sm:p-6 space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-rose-950 border border-rose-700/50 flex items-center justify-center text-rose-400">
                  <Bug className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">AI Error & Stack Trace Debugger</h3>
                  <p className="text-xs text-slate-400">Paste your error log or terminal output for an instant solution</p>
                </div>
              </div>
              <button
                onClick={() => setShowErrorModal(false)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitErrorModal} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Environment / Tech Stack:
                </label>
                <select
                  value={techEnvironment}
                  onChange={(e) => setTechEnvironment(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500"
                >
                  <option value="TypeScript / React 19 / Vite">TypeScript / React 19 / Vite</option>
                  <option value="Node.js / Express">Node.js / Express</option>
                  <option value="Python / PyTorch / FastApi">Python / PyTorch / FastAPI</option>
                  <option value="Python / Django / Flask">Python / Django / Flask</option>
                  <option value="C++ / Signal Processing / Embedded">C++ / Signal Processing / Embedded</option>
                  <option value="SQL / PostgreSQL / Database">SQL / PostgreSQL / Database</option>
                  <option value="Docker / Linux / DevOps">Docker / Linux / DevOps</option>
                  <option value="Other">Other Language or Framework</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Error Message or Terminal Stack Trace <span className="text-rose-400">*</span>:
                </label>
                <textarea
                  required
                  rows={4}
                  value={errorInput}
                  onChange={(e) => setErrorInput(e.target.value)}
                  placeholder="e.g. TypeError: Cannot read properties of undefined (reading 'map')&#10;or: RuntimeError: CUDA out of memory. Tried to allocate 2.00 GiB...&#10;or: Error: listen EADDRINUSE: address already in use :::3000"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-rose-300 placeholder-slate-600 text-xs font-mono focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Failing Code Snippet (Optional):
                </label>
                <textarea
                  rows={3}
                  value={codeSnippet}
                  onChange={(e) => setCodeSnippet(e.target.value)}
                  placeholder="Paste the 5-10 lines of code around where the error occurs..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-300 placeholder-slate-600 text-xs font-mono focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowErrorModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!errorInput.trim()}
                  className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:bg-slate-800 disabled:text-slate-600 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-lg shadow-rose-600/30"
                >
                  <Bug className="w-3.5 h-3.5" />
                  <span>Analyze & Fix Error with AI</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
