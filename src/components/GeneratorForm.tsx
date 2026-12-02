import React, { useState } from 'react';
import { ProjectGeneratorInput } from '../types';
import { DEFAULT_SAMPLE_INPUT } from '../data/demoData';
import { 
  Sparkles, 
  Plus, 
  X, 
  Layers, 
  Clock, 
  Users, 
  Flame, 
  Lightbulb, 
  CheckCircle2, 
  AlertCircle,
  Cpu,
  Brain,
  Zap
} from 'lucide-react';

interface GeneratorFormProps {
  onSubmit: (input: ProjectGeneratorInput) => void;
  isLoading: boolean;
  initialValues?: ProjectGeneratorInput;
}

const COMMON_SKILLS = ['C++', 'Python', 'React', 'Java', 'Node.js', 'SQL', 'AI/ML', 'TypeScript', 'PyTorch', 'OpenCV', 'Docker', 'Go'];
const COMMON_INTERESTS = ['Artificial Intelligence', 'Healthcare', 'Cybersecurity', 'Finance & Fintech', 'Education', 'Smart City & IoT', 'Environment & Climate', 'Social Impact'];
const DOMAINS = ['Healthcare', 'Education', 'Finance', 'Agriculture', 'Cybersecurity', 'Smart City', 'Environment', 'Social Impact', 'Entertainment', 'Other'];
const PROJECT_TYPES = ['Web Application', 'Mobile Application', 'AI/ML', 'IoT', 'Data Science', 'Cybersecurity', 'Full Stack', 'Other'];
const TEAM_SIZES = ['Individual', '2 members', '3 members', '4+ members'];
const DURATIONS = ['4 weeks', '8 weeks', '12 weeks', '16+ weeks'];
const DIFFICULTIES: Array<'Beginner' | 'Intermediate' | 'Advanced'> = ['Beginner', 'Intermediate', 'Advanced'];

export const GeneratorForm: React.FC<GeneratorFormProps> = ({
  onSubmit,
  isLoading,
  initialValues,
}) => {
  const [name, setName] = useState(initialValues?.name || '');
  const [skills, setSkills] = useState<string[]>(initialValues?.skills || ['C++', 'Python', 'React']);
  const [customSkill, setCustomSkill] = useState('');
  
  const [interests, setInterests] = useState<string[]>(initialValues?.interests || ['Artificial Intelligence', 'Healthcare']);
  const [customInterest, setCustomInterest] = useState('');

  const [domain, setDomain] = useState(initialValues?.domain || 'Healthcare');
  const [preferredTech, setPreferredTech] = useState<string[]>(initialValues?.preferredTech || ['Python', 'React', 'FastAPI']);
  const [customTech, setCustomTech] = useState('');

  const [difficulty, setDifficulty] = useState<'Beginner' | 'Intermediate' | 'Advanced'>(initialValues?.difficulty || 'Intermediate');
  const [projectType, setProjectType] = useState(initialValues?.projectType || 'AI/ML');
  const [teamSize, setTeamSize] = useState(initialValues?.teamSize || '3 members');
  const [duration, setDuration] = useState(initialValues?.duration || '8 weeks');
  const [notes, setNotes] = useState(initialValues?.notes || '');

  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const toggleSkill = (skill: string) => {
    if (skills.includes(skill)) {
      setSkills(skills.filter((s) => s !== skill));
    } else {
      setSkills([...skills, skill]);
    }
  };

  const addCustomSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (customSkill.trim() && !skills.includes(customSkill.trim())) {
      setSkills([...skills, customSkill.trim()]);
      setCustomSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter((s) => s !== skill));
  };

  const toggleInterest = (interest: string) => {
    if (interests.includes(interest)) {
      setInterests(interests.filter((i) => i !== interest));
    } else {
      setInterests([...interests, interest]);
    }
  };

  const addCustomInterest = (e: React.FormEvent) => {
    e.preventDefault();
    if (customInterest.trim() && !interests.includes(customInterest.trim())) {
      setInterests([...interests, customInterest.trim()]);
      setCustomInterest('');
    }
  };

  const removeInterest = (interest: string) => {
    setInterests(interests.filter((i) => i !== interest));
  };

  const addCustomTech = (e: React.FormEvent) => {
    e.preventDefault();
    if (customTech.trim() && !preferredTech.includes(customTech.trim())) {
      setPreferredTech([...preferredTech, customTech.trim()]);
      setCustomTech('');
    }
  };

  const removeTech = (tech: string) => {
    setPreferredTech(preferredTech.filter((t) => t !== tech));
  };

  const handleLoadDemoProfile = () => {
    setName(DEFAULT_SAMPLE_INPUT.name || 'Alex Chen');
    setSkills(DEFAULT_SAMPLE_INPUT.skills);
    setInterests(DEFAULT_SAMPLE_INPUT.interests);
    setDomain(DEFAULT_SAMPLE_INPUT.domain);
    setPreferredTech(DEFAULT_SAMPLE_INPUT.preferredTech);
    setDifficulty(DEFAULT_SAMPLE_INPUT.difficulty);
    setProjectType(DEFAULT_SAMPLE_INPUT.projectType);
    setTeamSize(DEFAULT_SAMPLE_INPUT.teamSize);
    setDuration(DEFAULT_SAMPLE_INPUT.duration);
    setNotes(DEFAULT_SAMPLE_INPUT.notes || '');
    setErrorMsg(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (skills.length === 0) {
      setErrorMsg('Please select or add at least one technical skill.');
      return;
    }
    if (interests.length === 0) {
      setErrorMsg('Please select or add at least one topic interest.');
      return;
    }
    setErrorMsg(null);

    onSubmit({
      name: name.trim() || undefined,
      skills,
      interests,
      domain,
      preferredTech,
      difficulty,
      projectType,
      teamSize,
      duration,
      notes: notes.trim() || undefined,
    });
  };

  return (
    <div id="project-generator-container" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header card */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 bg-slate-900/60 border border-slate-800 p-6 rounded-2xl">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Step 01</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">Project Generator</h2>
          <p className="text-slate-400 text-sm mt-1">
            Configure your technical profile and project preferences to receive 5 tailored, practical project ideas.
          </p>
        </div>

        <button
          type="button"
          id="btn-load-sample-preset"
          onClick={handleLoadDemoProfile}
          className="shrink-0 px-4 py-2.5 rounded-xl bg-indigo-950/80 hover:bg-indigo-900/80 border border-indigo-700/60 text-indigo-300 hover:text-indigo-200 text-xs font-semibold flex items-center gap-2 transition-all shadow-sm"
        >
          <Zap className="w-4 h-4 text-teal-400" />
          <span>Load Sample Profile</span>
        </button>
      </div>

      {errorMsg && (
        <div id="form-error-alert" className="mb-6 p-4 rounded-xl bg-rose-950/80 border border-rose-500/50 text-rose-200 text-sm flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Info */}
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/90 space-y-4">
          <label htmlFor="input-student-name" className="block text-sm font-semibold text-slate-200">
            Student / Team Name <span className="text-xs font-normal text-slate-500">(Optional)</span>
          </label>
          <input
            id="input-student-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Alex Chen, Team NeuralPulse"
            className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm transition-colors"
          />
        </div>

        {/* Technical Skills */}
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/90 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <label className="block text-sm font-semibold text-slate-200">
                Core Technical Skills <span className="text-indigo-400">*</span>
              </label>
              <p className="text-xs text-slate-400 mt-0.5">
                Select your programming languages, libraries, or frameworks.
              </p>
            </div>
            <span className="text-xs font-mono text-indigo-400 bg-indigo-950/60 px-2 py-0.5 rounded">
              {skills.length} selected
            </span>
          </div>

          {/* Quick chips */}
          <div className="flex flex-wrap gap-2">
            {COMMON_SKILLS.map((skill) => {
              const isSelected = skills.includes(skill);
              return (
                <button
                  type="button"
                  key={skill}
                  id={`skill-chip-${skill.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                  onClick={() => toggleSkill(skill)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    isSelected
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  {skill}
                </button>
              );
            })}
          </div>

          {/* Selected custom chips */}
          {skills.length > 0 && (
            <div className="pt-2 border-t border-slate-800/70 flex flex-wrap gap-1.5 items-center">
              <span className="text-[11px] text-slate-500 mr-2">Active:</span>
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-indigo-950/80 border border-indigo-700/50 text-indigo-200 text-xs"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkill(skill)}
                    className="hover:text-rose-400 text-slate-400 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            </div>
          )}

          {/* Custom skill adder */}
          <div className="flex gap-2 pt-1">
            <input
              type="text"
              value={customSkill}
              onChange={(e) => setCustomSkill(e.target.value)}
              placeholder="Add another skill (e.g. Flutter, Rust, ROS)..."
              className="flex-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-indigo-500"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addCustomSkill(e);
                }
              }}
            />
            <button
              type="button"
              onClick={addCustomSkill}
              className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium flex items-center gap-1 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </div>
        </div>

        {/* Interests & Domains */}
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/90 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <label className="block text-sm font-semibold text-slate-200">
                Topic Interests <span className="text-indigo-400">*</span>
              </label>
              <p className="text-xs text-slate-400 mt-0.5">
                What areas excite you most? (e.g., Healthcare, AI, Climate, Fintech)
              </p>
            </div>
            <span className="text-xs font-mono text-teal-400 bg-teal-950/60 px-2 py-0.5 rounded">
              {interests.length} selected
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {COMMON_INTERESTS.map((interest) => {
              const isSelected = interests.includes(interest);
              return (
                <button
                  type="button"
                  key={interest}
                  id={`interest-chip-${interest.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                  onClick={() => toggleInterest(interest)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    isSelected
                      ? 'bg-teal-600 text-white shadow-md shadow-teal-600/30'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  {interest}
                </button>
              );
            })}
          </div>

          {interests.length > 0 && (
            <div className="pt-2 border-t border-slate-800/70 flex flex-wrap gap-1.5 items-center">
              <span className="text-[11px] text-slate-500 mr-2">Active:</span>
              {interests.map((interest) => (
                <span
                  key={interest}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-teal-950/80 border border-teal-700/50 text-teal-200 text-xs"
                >
                  {interest}
                  <button
                    type="button"
                    onClick={() => removeInterest(interest)}
                    className="hover:text-rose-400 text-slate-400 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            </div>
          )}

          <div className="flex gap-2 pt-1">
            <input
              type="text"
              value={customInterest}
              onChange={(e) => setCustomInterest(e.target.value)}
              placeholder="Add custom interest (e.g. Brain-Computer Interfaces, Space Tech)..."
              className="flex-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-indigo-500"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addCustomInterest(e);
                }
              }}
            />
            <button
              type="button"
              onClick={addCustomInterest}
              className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium flex items-center gap-1 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </div>
        </div>

        {/* Target Domain & Project Type Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Preferred Domain */}
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/90 space-y-3">
            <label htmlFor="select-domain" className="block text-sm font-semibold text-slate-200">
              Preferred Domain <span className="text-indigo-400">*</span>
            </label>
            <p className="text-xs text-slate-400">
              Select primary industry or research sphere.
            </p>
            <select
              id="select-domain"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700/80 text-white text-sm focus:outline-none focus:border-indigo-500 cursor-pointer"
            >
              {DOMAINS.map((d) => (
                <option key={d} value={d} className="bg-slate-950 text-white">
                  {d}
                </option>
              ))}
            </select>
          </div>

          {/* Project Type */}
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/90 space-y-3">
            <label htmlFor="select-project-type" className="block text-sm font-semibold text-slate-200">
              Project Architecture / Type
            </label>
            <p className="text-xs text-slate-400">
              What kind of software system will this be?
            </p>
            <select
              id="select-project-type"
              value={projectType}
              onChange={(e) => setProjectType(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700/80 text-white text-sm focus:outline-none focus:border-indigo-500 cursor-pointer"
            >
              {PROJECT_TYPES.map((pt) => (
                <option key={pt} value={pt} className="bg-slate-950 text-white">
                  {pt}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Difficulty, Team Size, Duration Triad */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Difficulty */}
          <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800/90 space-y-3">
            <label className="block text-sm font-semibold text-slate-200 flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-amber-400" />
              Difficulty Level
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {DIFFICULTIES.map((d) => (
                <button
                  type="button"
                  key={d}
                  id={`btn-difficulty-${d.toLowerCase()}`}
                  onClick={() => setDifficulty(d)}
                  className={`py-2 px-1 text-center rounded-lg text-xs font-semibold transition-all ${
                    difficulty === d
                      ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                      : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Team Size */}
          <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800/90 space-y-3">
            <label className="block text-sm font-semibold text-slate-200 flex items-center gap-1.5">
              <Users className="w-4 h-4 text-indigo-400" />
              Team Size
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {TEAM_SIZES.map((ts) => (
                <button
                  type="button"
                  key={ts}
                  id={`btn-team-${ts.replace(/\s+/g, '-').toLowerCase()}`}
                  onClick={() => setTeamSize(ts)}
                  className={`py-2 px-2 text-center rounded-lg text-xs font-semibold transition-all ${
                    teamSize === ts
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                      : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {ts}
                </button>
              ))}
            </div>
          </div>

          {/* Project Duration */}
          <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800/90 space-y-3">
            <label className="block text-sm font-semibold text-slate-200 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-teal-400" />
              Project Duration
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {DURATIONS.map((dur) => (
                <button
                  type="button"
                  key={dur}
                  id={`btn-duration-${dur.replace(/\s+/g, '-').toLowerCase()}`}
                  onClick={() => setDuration(dur)}
                  className={`py-2 px-2 text-center rounded-lg text-xs font-semibold transition-all ${
                    duration === dur
                      ? 'bg-teal-600 text-white shadow-md shadow-teal-600/30'
                      : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {dur}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Notes */}
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/90 space-y-3">
          <label htmlFor="textarea-notes" className="block text-sm font-semibold text-slate-200">
            Special Requirements / Notes <span className="text-xs font-normal text-slate-500">(Optional)</span>
          </label>
          <textarea
            id="textarea-notes"
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g., Must have low-latency inference, want to use WebSockets, preference for healthcare signal datasets..."
            className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm transition-colors resize-none"
          />
        </div>

        {/* Submit Button & Loading State */}
        <div className="pt-2">
          <button
            type="submit"
            id="btn-generate-ideas-submit"
            disabled={isLoading}
            className={`w-full py-4 rounded-xl font-bold text-base flex items-center justify-center gap-3 transition-all ${
              isLoading
                ? 'bg-indigo-900/50 text-indigo-300 cursor-not-allowed border border-indigo-700/40'
                : 'bg-gradient-to-r from-indigo-600 via-indigo-500 to-teal-500 hover:from-indigo-500 hover:to-teal-400 text-white shadow-xl shadow-indigo-600/30 hover:shadow-indigo-500/40 active:scale-[0.99]'
            }`}
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-indigo-300 border-t-transparent rounded-full animate-spin" />
                <span>Gemini AI is analyzing skills & generating 5 tailored projects...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-indigo-200" />
                <span>Generate Project Ideas</span>
              </>
            )}
          </button>
          <p className="text-center text-xs text-slate-500 mt-2">
            Generates 5 distinct final-year project ideas with innovation & practicality scores.
          </p>
        </div>
      </form>
    </div>
  );
};
