import React, { useState, useEffect } from 'react';
import { 
  ActivePage, 
  ProjectIdea, 
  ProjectBlueprint, 
  ProjectGeneratorInput 
} from './types';
import { 
  DEMO_PROJECT_IDEAS, 
  DEMO_BLUEPRINT, 
  DEMO_PULSESENSE_IDEA,
  DEFAULT_SAMPLE_INPUT 
} from './data/demoData';
import { apiService } from './services/api';
import { storageService } from './services/storage';

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LandingFeatures } from './components/LandingFeatures';
import { GeneratorForm } from './components/GeneratorForm';
import { ProjectGrid } from './components/ProjectGrid';
import { BlueprintView } from './components/BlueprintView';
import { RoadmapTimeline } from './components/RoadmapTimeline';
import { MentorChat } from './components/MentorChat';
import { SmartActionsModal } from './components/SmartActionsModal';
import { SavedProjects } from './components/SavedProjects';
import { Footer } from './components/Footer';
import { ToastContainer, ToastMessage } from './components/Toast';

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('landing');
  const [ideas, setIdeas] = useState<ProjectIdea[]>(() => {
    // Start pre-populated with calibrated reference dataset so users immediately have content to explore
    return DEMO_PROJECT_IDEAS;
  });
  const [selectedProject, setSelectedProject] = useState<ProjectIdea | null>(DEMO_PULSESENSE_IDEA);
  const [blueprint, setBlueprint] = useState<ProjectBlueprint | null>(DEMO_BLUEPRINT);
  const [blueprintError, setBlueprintError] = useState<string | null>(null);
  const [savedProjects, setSavedProjects] = useState<ProjectIdea[]>([]);
  const [generatorInput, setGeneratorInput] = useState<ProjectGeneratorInput>(DEFAULT_SAMPLE_INPUT);
  const [hasGeminiKey, setHasGeminiKey] = useState<boolean>(false);
  const [isCheckingGemini, setIsCheckingGemini] = useState<boolean>(true);
  const [geminiError, setGeminiError] = useState<string | null>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [showSmartActions, setShowSmartActions] = useState(false);
  const [mentorQuery, setMentorQuery] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Load saved projects and verify Gemini API status on mount
  useEffect(() => {
    const saved = storageService.getSavedProjects();
    setSavedProjects(saved);

    apiService.getGeminiStatus(true).then((status) => {
      setHasGeminiKey(status.isConfigured && status.isValid !== false);
      if (status.isConfigured && status.isValid === false) {
        setGeminiError(status.message);
      } else {
        setGeminiError(null);
      }
    }).catch(() => {
      setHasGeminiKey(false);
    }).finally(() => {
      setIsCheckingGemini(false);
    });
  }, []);

  const addToast = (title: string, description?: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
    setToasts((prev) => [...prev, { id, title, description, type }]);

    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Generate Ideas Handler
  const handleGenerateIdeas = async (input: ProjectGeneratorInput) => {
    setIsLoading(true);
    setGeneratorInput(input);
    try {
      addToast('Generating Project Ideas', `Analyzing skill synergy and synthesizing diverse projects for ${input.domain}...`, 'info');
      const generatedIdeas = await apiService.generateIdeas(input);
      setIdeas(generatedIdeas);
      if (generatedIdeas.length > 0) {
        setSelectedProject(generatedIdeas[0]);
      }
      setActivePage('ideas');
      addToast('Success!', `Generated ${generatedIdeas.length} distinct ideas in ${input.domain} for ${input.difficulty} level.`, 'success');
    } catch (err: any) {
      const msg = err?.message || 'Could not generate ideas with Gemini API.';
      setGeminiError(msg);
      addToast('Gemini API Error', msg, 'error');
      setActivePage('ideas');
    } finally {
      setIsLoading(false);
    }
  };

  // Quick Domain Switcher Handler
  const handleSelectDomain = async (domain: string) => {
    const updatedInput: ProjectGeneratorInput = {
      ...generatorInput,
      domain: domain,
    };
    setGeneratorInput(updatedInput);
    setIsLoading(true);
    try {
      addToast('Switching Domain', `Loading specialized ${domain} projects...`, 'info');
      const newIdeas = await apiService.generateIdeas(updatedInput);
      setIdeas(newIdeas);
      if (newIdeas.length > 0) {
        setSelectedProject(newIdeas[0]);
      }
      addToast('Domain Updated', `Loaded ${newIdeas.length} distinct projects for ${domain}.`, 'success');
    } catch (err: any) {
      console.error('Failed to switch domain:', err);
      addToast('Gemini API Error', err?.message || 'Failed to switch domain.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  // Regenerate Fresh Diverse Batch Handler
  const handleRegenerateBatch = async () => {
    setIsLoading(true);
    try {
      addToast('Generating Diverse Ideas', `Synthesizing a fresh batch of distinct ideas for ${generatorInput.domain || 'selected domain'}...`, 'info');
      const newIdeas = await apiService.generateIdeas(generatorInput);
      setIdeas(newIdeas);
      if (newIdeas.length > 0) {
        setSelectedProject(newIdeas[0]);
      }
      addToast('Fresh Batch Ready', `Generated ${newIdeas.length} new distinct projects.`, 'success');
    } catch (err: any) {
      console.error('Failed to regenerate batch:', err);
      addToast('Gemini API Error', err?.message || 'Failed to regenerate batch.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  // Select Project Handler
  const handleSelectProject = (idea: ProjectIdea) => {
    setSelectedProject(idea);
    addToast('Project Selected', `Active project set to ${idea.title.split('—')[0]}`, 'info');
  };

  // Generate Blueprint Handler
  const handleGenerateBlueprint = async (idea: ProjectIdea) => {
    setSelectedProject(idea);
    setBlueprintError(null);
    setIsLoading(true);
    setActivePage('blueprint');
    addToast('Synthesizing 26-Point Blueprint', `Generating complete architecture and schemas for ${idea.title}...`, 'info');

    try {
      const generatedBp = await apiService.generateBlueprint(idea, generatorInput);
      if (generatedBp && (generatedBp.projectTitle || (generatedBp as any).title)) {
        setBlueprint(generatedBp);
        setBlueprintError(null);
        addToast('Blueprint Ready', '26-section project specification compiled successfully.', 'success');
      } else {
        throw new Error('Incomplete blueprint data received from generator.');
      }
    } catch (err: any) {
      console.error('Failed to generate blueprint:', err);
      setBlueprintError(err?.message || 'Could not synthesize complete blueprint. You can retry with Gemini or load the verified blueprint.');
      addToast('Synthesis Notice', 'Generation encountered an issue. You can retry or explore the verified reference.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  // Save Project Toggle
  const handleSaveProject = (idea: ProjectIdea) => {
    const isNowSaved = storageService.toggleSavedProject(idea);
    setSavedProjects(storageService.getSavedProjects());

    if (isNowSaved) {
      addToast('Project Saved', `"${idea.title}" is saved in your local storage.`, 'success');
    } else {
      addToast('Removed', `"${idea.title}" removed from saved library.`, 'info');
    }
  };

  // Remove Saved Project directly
  const handleRemoveSaved = (id: string) => {
    storageService.removeSavedProject(id);
    setSavedProjects(storageService.getSavedProjects());
    addToast('Removed', 'Project removed from saved list', 'info');
  };

  // Sample Project Demo Flow pre-loader
  const handleLoadDemoFlow = () => {
    setIdeas(DEMO_PROJECT_IDEAS);
    setSelectedProject(DEMO_PULSESENSE_IDEA);
    setBlueprint(DEMO_BLUEPRINT);
    setGeneratorInput(DEFAULT_SAMPLE_INPUT);
    setActivePage('ideas');
    addToast('Sample Project Loaded', 'C++, Python, React, Healthcare domain (3 members, 8 weeks) pre-loaded!', 'success');
  };

  // Open Mentor with specific project
  const handleOpenMentor = (idea?: ProjectIdea) => {
    if (idea) {
      setSelectedProject(idea);
    }
    setActivePage('mentor');
  };

  // Send query from Smart Actions or cards into Mentor
  const handleSendToMentor = (query: string) => {
    setMentorQuery(query);
    setActivePage('mentor');
  };

  const savedIds = savedProjects.map((p) => p.id);

  return (
    <div id="projectpilot-app" className="min-h-screen flex flex-col bg-slate-950 text-slate-100 selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />

      {/* Global Navigation Bar */}
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        selectedProject={selectedProject}
        savedCount={savedProjects.length}
        hasGeminiKey={hasGeminiKey}
        isCheckingGemini={isCheckingGemini}
        geminiError={geminiError}
        onOpenDemo={handleLoadDemoFlow}
      />

      {/* Main Page Routing */}
      <main className="flex-1">
        {activePage === 'landing' && (
          <div className="animate-in fade-in-50 duration-300">
            <Hero
              onGenerateClick={() => setActivePage('generator')}
              onExploreClick={() => {
                const el = document.getElementById('how-it-works');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              onDemoClick={handleLoadDemoFlow}
            />
            <LandingFeatures
              onStartGenerator={() => setActivePage('generator')}
              onOpenDemo={handleLoadDemoFlow}
            />
          </div>
        )}

        {activePage === 'generator' && (
          <div className="animate-in fade-in-50 duration-300">
            <GeneratorForm
              onSubmit={handleGenerateIdeas}
              isLoading={isLoading}
              initialValues={generatorInput}
            />
          </div>
        )}

        {activePage === 'ideas' && (
          <div className="animate-in fade-in-50 duration-300">
            <ProjectGrid
              ideas={ideas}
              selectedProject={selectedProject}
              savedIds={savedIds}
              onSelectProject={handleSelectProject}
              onSaveProject={handleSaveProject}
              onGenerateBlueprint={handleGenerateBlueprint}
              onNewGenerator={() => setActivePage('generator')}
              onSelectDomain={handleSelectDomain}
              onRegenerateBatch={handleRegenerateBatch}
              currentDomain={generatorInput.domain}
              isLoading={isLoading}
            />
          </div>
        )}

        {activePage === 'blueprint' && (
          <div className="animate-in fade-in-50 duration-300">
            {isLoading ? (
              <div className="max-w-xl mx-auto py-20 px-4 text-center space-y-6">
                <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin" />
                  <div className="w-12 h-12 rounded-xl bg-indigo-950 border border-indigo-700/50 flex items-center justify-center text-indigo-400 font-bold text-lg shadow-inner">
                    26
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white">Synthesizing 26-Point Blueprint...</h3>
                  <p className="text-sm text-slate-400 max-w-md mx-auto">
                    Synthesizing architecture, database schemas, REST APIs, and examiner viva defense questions for{' '}
                    <strong className="text-indigo-300">{selectedProject?.title || 'your selected project'}</strong>...
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-400 max-w-md mx-auto space-y-2 text-left">
                  <div className="flex items-center gap-2 text-teal-400 font-mono text-[11px]">
                    <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                    <span>Compiling 26-point engineering specification...</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-indigo-500 h-1.5 rounded-full animate-pulse w-3/4" />
                  </div>
                </div>
              </div>
            ) : selectedProject ? (
              <BlueprintView
                blueprint={blueprint!}
                project={selectedProject}
                onOpenMentorChat={() => setActivePage('mentor')}
                onOpenSmartActions={() => setShowSmartActions(true)}
                onShowToast={addToast}
                onRetry={() => handleGenerateBlueprint(selectedProject)}
                isRetrying={isLoading}
                error={blueprintError}
                onLoadReference={() => {
                  setBlueprint(DEMO_BLUEPRINT);
                  setBlueprintError(null);
                  addToast('Reference Blueprint Loaded', 'Loaded verified reference blueprint.', 'info');
                }}
              />
            ) : (
              <div className="max-w-xl mx-auto py-20 px-4 text-center space-y-6">
                <div className="w-16 h-16 rounded-2xl bg-indigo-950/60 border border-indigo-800/40 flex items-center justify-center text-indigo-400 mx-auto">
                  <span className="text-2xl font-bold">26</span>
                </div>
                <h3 className="text-xl font-bold text-white">No Blueprint Selected Yet</h3>
                <p className="text-sm text-slate-400">
                  Select any project from your ideas list to generate the full 26-section architectural blueprint.
                </p>
                <div className="flex justify-center gap-3">
                  <button
                    onClick={handleLoadDemoFlow}
                    className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md transition-all"
                  >
                    Load PulseSense AI Blueprint
                  </button>
                  <button
                    onClick={() => setActivePage('ideas')}
                    className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs font-semibold transition-colors"
                  >
                    View Ideas List
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {activePage === 'roadmap' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in-50 duration-300 space-y-6">
            <div className="flex items-center justify-between bg-slate-900/60 border border-slate-800 p-6 rounded-2xl">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-teal-400">Execution</span>
                <h2 className="text-2xl font-extrabold text-white mt-1">Adaptive Timeline Roadmap</h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Active Project: <strong className="text-indigo-300">{selectedProject?.title || 'PulseSense AI'}</strong>
                </p>
              </div>
            </div>

            <RoadmapTimeline roadmap={blueprint?.roadmap || DEMO_BLUEPRINT.roadmap} />
          </div>
        )}

        {activePage === 'mentor' && (
          <div className="animate-in fade-in-50 duration-300">
            <MentorChat
              project={selectedProject}
              blueprint={blueprint}
              onOpenSmartActions={() => setShowSmartActions(true)}
              onShowToast={addToast}
              initialQuery={mentorQuery}
            />
          </div>
        )}

        {activePage === 'saved' && (
          <div className="animate-in fade-in-50 duration-300">
            <SavedProjects
              savedProjects={savedProjects}
              onSelectProject={handleSelectProject}
              onGenerateBlueprint={handleGenerateBlueprint}
              onOpenMentor={handleOpenMentor}
              onRemoveSaved={handleRemoveSaved}
              onLoadDemo={() => {
                // Save sample ideas
                DEMO_PROJECT_IDEAS.slice(0, 3).forEach((p) => storageService.saveProject(p));
                setSavedProjects(storageService.getSavedProjects());
                addToast('Sample Projects Saved', 'Loaded 3 healthcare projects into saved library', 'success');
              }}
              onShowToast={addToast}
            />
          </div>
        )}
      </main>

      {/* Global Smart Actions Modal */}
      {showSmartActions && selectedProject && (
        <SmartActionsModal
          project={selectedProject}
          blueprint={blueprint}
          onClose={() => setShowSmartActions(false)}
          onSendToMentor={handleSendToMentor}
          onShowToast={addToast}
        />
      )}

      {/* Global Footer */}
      <Footer setActivePage={setActivePage} />
    </div>
  );
}
