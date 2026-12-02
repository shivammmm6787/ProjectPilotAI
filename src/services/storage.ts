import { SavedProject, ProjectIdea, ProjectBlueprint } from '../types';

const STORAGE_KEY = 'projectpilot_saved_projects_v1';
const RECENT_INPUT_KEY = 'projectpilot_recent_input_v1';

export function getSavedProjects(): SavedProject[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load saved projects from localStorage:', e);
    return [];
  }
}

export function saveProject(idea: ProjectIdea, blueprint?: ProjectBlueprint, notes?: string): SavedProject {
  const existing = getSavedProjects();
  const existingIndex = existing.findIndex((p) => p.id === idea.id || p.title === idea.title);
  
  const savedItem: SavedProject = {
    id: idea.id,
    title: idea.title,
    domain: idea.domain,
    difficulty: idea.difficulty,
    technologies: idea.recommendedTechnologies,
    dateCreated: new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }),
    idea,
    blueprint,
    notes
  };

  if (existingIndex >= 0) {
    existing[existingIndex] = savedItem;
  } else {
    existing.unshift(savedItem);
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
  } catch (e) {
    console.error('Failed to save project to localStorage:', e);
  }

  return savedItem;
}

export function removeSavedProject(id: string): void {
  const existing = getSavedProjects();
  const filtered = existing.filter((p) => p.id !== id);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (e) {
    console.error('Failed to remove project from localStorage:', e);
  }
}

export function isProjectSaved(id: string): boolean {
  const existing = getSavedProjects();
  return existing.some((p) => p.id === id);
}

export function saveRecentInput(input: any): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(RECENT_INPUT_KEY, JSON.stringify(input));
  } catch (e) {
    console.error('Failed to save recent input:', e);
  }
}

export function getRecentInput(): any | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(RECENT_INPUT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export const storageService = {
  getSavedProjects: (): ProjectIdea[] => {
    const saved = getSavedProjects();
    return saved.map((sp) => sp.idea || {
      id: sp.id,
      title: sp.title,
      domain: sp.domain,
      difficulty: sp.difficulty,
      recommendedTechnologies: sp.technologies,
      tagline: sp.title,
      problem: '',
      solution: '',
      targetUsers: '',
      estimatedDuration: '8 weeks',
      aiUsage: '',
      mainFeatures: [],
      whyMatchesSkills: '',
      innovationScore: 90,
      practicalityScore: 90,
      createdAt: sp.dateCreated,
    });
  },
  saveProject: (idea: ProjectIdea, blueprint?: ProjectBlueprint) => saveProject(idea, blueprint),
  removeSavedProject: (id: string) => removeSavedProject(id),
  isProjectSaved: (id: string) => isProjectSaved(id),
  toggleSavedProject: (idea: ProjectIdea, blueprint?: ProjectBlueprint): boolean => {
    if (isProjectSaved(idea.id)) {
      removeSavedProject(idea.id);
      return false;
    } else {
      saveProject(idea, blueprint);
      return true;
    }
  },
};
