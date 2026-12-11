import React from 'react';
import {
  BookOpen,
  BookText,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FileCheck2,
  LayoutGrid,
  RotateCcw,
  Search,
  SearchCheck,
  Timer,
  X,
} from 'lucide-react';
import {
  CURRICULUM_UNITS,
  LEARNING_MODULES,
  LearningModule,
  ModuleId,
} from '../data/modules';

export type ActiveView = 'overview' | ModuleId;

interface SidebarProps {
  activeView: ActiveView;
  completedIds: ModuleId[];
  onSelectView: (view: ActiveView) => void;
  onResetProgress: () => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

const MODULE_ICONS: Record<ModuleId, React.ComponentType<{ className?: string }>> = {
  'pre-assessment': ClipboardCheck,
  'intervention-activity': SearchCheck,
  'detective-academy': Compass,
  'time-challenge': Timer,
  'post-assessment': BookOpen,
  'context-clues-pre-test': BookText,
  'word-detective-lexicon': Search,
  'context-clues-post-test': FileCheck2,
};

export function Sidebar({
  activeView,
  completedIds,
  onSelectView,
  onResetProgress,
  isMobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const completedCount = completedIds.length;
  const totalCount = LEARNING_MODULES.length;
  const progressPct = Math.round((completedCount / totalCount) * 100);

  const handleSelect = (view: ActiveView) => {
    onSelectView(view);
    onCloseMobile();
  };

  return (
    <>
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[1px] lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Junior High School Learning Modules"
        className={`fixed inset-y-0 left-0 z-50 flex w-76 shrink-0 flex-col border-r border-slate-200 bg-white transition-transform duration-200 ease-out lg:static lg:translate-x-0 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <button
              type="button"
              onClick={() => handleSelect('overview')}
              className="text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <span className="block font-display text-lg font-bold tracking-tight text-slate-900">
                JHS Reading Hub
              </span>
              <span className="block text-xs text-slate-500">
                Grades 7–10 · Literacy Intervention
              </span>
            </button>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <div className="mb-5">
            <button
              type="button"
              onClick={() => handleSelect('overview')}
              aria-current={activeView === 'overview' ? 'page' : undefined}
              className={`flex min-h-[44px] w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                activeView === 'overview'
                  ? 'border-blue-200 bg-blue-50 text-blue-950'
                  : 'border-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <LayoutGrid
                className={`h-4 w-4 shrink-0 ${
                  activeView === 'overview' ? 'text-blue-700' : 'text-slate-500'
                }`}
              />
              <span className="truncate">Program Overview</span>
            </button>
          </div>

          <div className="space-y-6">
            {CURRICULUM_UNITS.map((unit) => {
              const unitModules = LEARNING_MODULES.filter(
                (mod) => mod.unitId === unit.id
              );

              return (
                <div key={unit.id}>
                  <div className="px-3 pb-2 text-xs font-semibold text-slate-500">
                    {unit.title}
                  </div>

                  <ul className="space-y-1">
                    {unitModules.map((mod: LearningModule) => {
                      const Icon = MODULE_ICONS[mod.id];
                      const isActive = activeView === mod.id;
                      const isDone = completedIds.includes(mod.id);

                      return (
                        <li key={mod.id}>
                          <button
                            type="button"
                            onClick={() => handleSelect(mod.id)}
                            aria-current={isActive ? 'page' : undefined}
                            className={`group flex min-h-[48px] w-full items-start gap-3 rounded-lg border px-3 py-2 text-left transition-colors ${
                              isActive
                                ? 'border-blue-200 bg-blue-50 text-blue-950'
                                : 'border-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                            }`}
                          >
                            <div
                              className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border text-xs font-semibold tabular-nums ${
                                isActive
                                  ? 'border-blue-300 bg-white text-blue-700'
                                  : 'border-slate-200 bg-slate-50 text-slate-600 group-hover:bg-white'
                              }`}
                            >
                              <Icon className="h-3.5 w-3.5" />
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <span className="truncate text-sm font-semibold">
                                  {mod.order}. {mod.shortTitle}
                                </span>
                                {isDone && (
                                  <CheckCircle2
                                    className="h-4 w-4 shrink-0 text-emerald-600"
                                    aria-label="Completed"
                                  />
                                )}
                              </div>
                              <div
                                className={`mt-0.5 truncate text-xs tabular-nums ${
                                  isActive ? 'text-blue-800' : 'text-slate-500'
                                }`}
                              >
                                {mod.stageLabel} · {mod.itemCount} items
                              </div>
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </nav>

        <div className="border-t border-slate-200 bg-slate-50/70 px-4 py-4">
          <div className="flex items-center justify-between text-xs font-medium text-slate-600">
            <span>Class Progress</span>
            <span className="font-mono tabular-nums text-slate-900">
              {completedCount} / {totalCount} completed
            </span>
          </div>
          <div
            className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200"
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Module completion progress"
          >
            <div
              className="h-full origin-left bg-blue-600 transition-transform duration-200 ease-out"
              style={{ transform: `scaleX(${completedCount / totalCount})` }}
            />
          </div>
          {completedCount > 0 && (
            <button
              type="button"
              onClick={onResetProgress}
              className="mt-3 inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Checklist</span>
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
