import React, { useState } from 'react';
import { ProjectRoadmap, RoadmapMilestone } from '../types';
import { 
  Calendar, 
  CheckCircle2, 
  Circle, 
  Users, 
  AlertTriangle, 
  Clock, 
  ChevronRight, 
  Layers 
} from 'lucide-react';

interface RoadmapTimelineProps {
  roadmap: ProjectRoadmap;
}

export const RoadmapTimeline: React.FC<RoadmapTimelineProps> = ({ roadmap }) => {
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({});

  const toggleTask = (taskId: string) => {
    setCompletedTasks((prev) => ({
      ...prev,
      [taskId]: !prev[taskId],
    }));
  };

  const totalTasks = roadmap.milestones.reduce((acc, m) => acc + m.tasks.length, 0);
  const completedCount = Object.values(completedTasks).filter(Boolean).length;
  const progressPercent = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

  return (
    <div id="roadmap-timeline" className="space-y-6">
      {/* Progress & Overview Bar */}
      <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-indigo-400" />
            <h3 className="text-base font-bold text-white">
              {roadmap.duration} Milestone Execution Roadmap
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Track weekly sprint deliverables, engineering validation, and viva defense rehearsals.
          </p>
        </div>

        <div className="w-full sm:w-64 bg-slate-950 p-3 rounded-xl border border-slate-800">
          <div className="flex justify-between items-center text-xs mb-1.5">
            <span className="text-slate-400 font-medium">Sprint Completion</span>
            <span className="text-teal-400 font-bold font-mono">
              {completedCount} / {totalTasks} ({progressPercent}%)
            </span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-teal-400 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Week-by-Week Milestone Cards */}
      <div className="relative border-l-2 border-slate-800 ml-4 sm:ml-6 pl-6 sm:pl-8 space-y-8">
        {roadmap.milestones.map((milestone, idx) => (
          <div key={idx} className="relative group">
            {/* Timeline Dot */}
            <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 rounded-full bg-slate-950 border-2 border-indigo-500 flex items-center justify-center text-[10px] font-bold text-indigo-300 group-hover:scale-110 group-hover:border-teal-400 transition-all">
              {idx + 1}
            </div>

            {/* Milestone Card */}
            <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800/90 hover:border-slate-700 transition-all space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[11px] font-bold font-mono bg-indigo-950 text-indigo-300 border border-indigo-800/50">
                      {milestone.week}
                    </span>
                    <h4 className="text-base font-bold text-white">
                      {milestone.phase}
                    </h4>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-400">
                  {milestone.deliverable && (
                    <span className="font-medium text-teal-300 flex items-center gap-1 bg-teal-950/40 px-2 py-0.5 rounded border border-teal-800/40">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {milestone.deliverable}
                    </span>
                  )}
                </div>
              </div>

              {/* Tasks with Checkboxes */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                  Weekly Sprint Tasks:
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {milestone.tasks.map((task, tIdx) => {
                    const taskId = `m-${idx}-t-${tIdx}`;
                    const isDone = !!completedTasks[taskId];
                    return (
                      <div
                        key={tIdx}
                        onClick={() => toggleTask(taskId)}
                        className={`p-2.5 rounded-xl border text-xs cursor-pointer flex items-start gap-2.5 transition-all select-none ${
                          isDone
                            ? 'bg-slate-950/40 border-slate-800/60 text-slate-500 line-through'
                            : 'bg-slate-950 border-slate-800 text-slate-200 hover:border-indigo-500/50 hover:bg-slate-900/70'
                        }`}
                      >
                        <button
                          type="button"
                          className="mt-0.5 shrink-0 text-slate-400 hover:text-indigo-400"
                        >
                          {isDone ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <Circle className="w-4 h-4 text-slate-500" />
                          )}
                        </button>
                        <span className="leading-relaxed">{task}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Team Assignment breakdown if present */}
              {milestone.teamAssignment && (
                <div className="pt-2 border-t border-slate-800/60 flex items-center gap-2 text-xs text-slate-400">
                  <Users className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span>
                    <strong className="text-slate-300">Team Roles:</strong> {milestone.teamAssignment}
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
