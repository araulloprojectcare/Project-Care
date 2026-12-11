import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  CURRICULUM_UNITS,
  LEARNING_MODULES,
  ModuleId,
  TOTAL_PROGRAM_ITEMS,
  UnitId,
} from '../data/modules';

interface OverviewStageProps {
  completedIds: ModuleId[];
  onSelectModule: (id: ModuleId) => void;
}

export function OverviewStage({
  completedIds,
  onSelectModule,
}: OverviewStageProps) {
  const [unitFilter, setUnitFilter] = useState<'all' | UnitId>('all');

  const nextPendingModule =
    LEARNING_MODULES.find((mod) => !completedIds.includes(mod.id)) ??
    LEARNING_MODULES[0];

  const visibleUnits =
    unitFilter === 'all'
      ? CURRICULUM_UNITS
      : CURRICULUM_UNITS.filter((unit) => unit.id === unitFilter);

  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-8 lg:px-10 lg:py-10">
      <section className="border-b border-slate-200 pb-8">
        <p className="text-xs font-medium text-slate-500">
          Junior High School English · Reading &amp; Vocabulary Intervention ·{' '}
          <span className="tabular-nums">
            {LEARNING_MODULES.length} Modules · {TOTAL_PROGRAM_ITEMS} Total Items
          </span>
        </p>

        <h1 className="mt-2 max-w-2xl text-balance font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Main Idea &amp; Context Clues Mastery Suite
        </h1>

        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
          A unified classroom portal for Junior High School learners (Grades 7–10)
          combining diagnostic pre-tests, targeted reading practice, interactive
          detective quests, timed fluency challenges, and post-assessments.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => onSelectModule(nextPendingModule.id)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 whitespace-nowrap shrink-0"
          >
            <span>
              {completedIds.length > 0 && completedIds.length < LEARNING_MODULES.length
                ? `Continue: ${nextPendingModule.shortTitle}`
                : `Launch ${nextPendingModule.shortTitle}`}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <span className="text-sm text-slate-500">
            Select any module from the left side panel or filter by unit below.
          </span>
        </div>
      </section>

      <section className="py-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-slate-900">
              Curriculum Modules
            </h2>
            <p className="mt-0.5 font-mono text-xs tabular-nums text-slate-500">
              {completedIds.length} of {LEARNING_MODULES.length} modules completed
            </p>
          </div>

          <div
            className="flex items-center gap-1 rounded-lg bg-slate-100 p-1"
            role="group"
            aria-label="Filter modules by curriculum unit"
          >
            <button
              type="button"
              onClick={() => setUnitFilter('all')}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                unitFilter === 'all'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Units
            </button>
            <button
              type="button"
              onClick={() => setUnitFilter('main-idea')}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                unitFilter === 'main-idea'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Main Idea
            </button>
            <button
              type="button"
              onClick={() => setUnitFilter('context-clues')}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                unitFilter === 'context-clues'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Context Clues
            </button>
          </div>
        </div>

        <div className="space-y-8">
          {visibleUnits.map((unit) => {
            const unitModules = LEARNING_MODULES.filter(
              (mod) => mod.unitId === unit.id
            );

            return (
              <div key={unit.id}>
                <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-slate-900">
                    {unit.title}
                  </h3>
                  <span className="text-xs text-slate-500">{unit.subtitle}</span>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {unitModules.map((mod) => {
                    const isDone = completedIds.includes(mod.id);

                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => onSelectModule(mod.id)}
                        className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-blue-300 hover:bg-slate-50/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                            <span className="font-mono tabular-nums">
                              Module {mod.order} · {mod.stageLabel} ·{' '}
                              {mod.itemCount} items
                            </span>
                            {isDone && (
                              <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                Done
                              </span>
                            )}
                          </div>

                          <h4 className="mt-2 font-display text-lg font-semibold text-slate-900 group-hover:text-blue-800">
                            {mod.title}
                          </h4>

                          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                            {mod.summary}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                          <span className="text-slate-500">
                            {mod.supports.join(' · ')}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-blue-700 whitespace-nowrap shrink-0">
                            Open
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-t border-slate-200 pt-8">
        <h2 className="font-display text-xl font-semibold text-slate-900">
          Junior High Strategy Reference
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">
          Core reading comprehension techniques reinforced across both curriculum units.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="font-mono text-xs font-semibold tabular-nums text-blue-700">
              01 · Main Idea vs. Detail
            </div>
            <h3 className="mt-1.5 font-display text-base font-semibold text-slate-900">
              Test the Umbrella Claim
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              The main idea covers the whole paragraph, whereas single-detail
              choices describe only one narrow fact or example.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="font-mono text-xs font-semibold tabular-nums text-amber-700">
              02 · Context Clue Signals
            </div>
            <h3 className="mt-1.5 font-display text-base font-semibold text-slate-900">
              Spot Clue Connectors
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              Watch for restatements (<span className="italic">or</span>,{' '}
              <span className="italic">meaning</span>), contrasts (
              <span className="italic">unlike</span>,{' '}
              <span className="italic">but</span>), and examples (
              <span className="italic">such as</span>,{' '}
              <span className="italic">including</span>).
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="font-mono text-xs font-semibold tabular-nums text-emerald-700">
              03 · Evidence &amp; Reports
            </div>
            <h3 className="mt-1.5 font-display text-base font-semibold text-slate-900">
              Track Mastery Growth
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              Compare Pre-Test and Post-Test scores, export CSV/PDF summaries,
              and check off each completed module in the left panel.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
