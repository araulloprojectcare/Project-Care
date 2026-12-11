/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import { ModuleViewer } from './components/ModuleViewer';
import { OverviewStage } from './components/OverviewStage';
import { ActiveView, Sidebar } from './components/Sidebar';
import { LEARNING_MODULES, ModuleId } from './data/modules';

const STORAGE_COMPLETED_KEY = 'jhs_reading_hub_completed_modules';
const STORAGE_ACTIVE_VIEW_KEY = 'jhs_reading_hub_active_view';

function loadCompletedModules(): ModuleId[] {
  try {
    const raw = localStorage.getItem(STORAGE_COMPLETED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(LEARNING_MODULES.map((m) => m.id));
    return parsed.filter((id): id is ModuleId => validIds.has(id));
  } catch {
    return [];
  }
}

function loadActiveView(): ActiveView {
  try {
    const raw = localStorage.getItem(STORAGE_ACTIVE_VIEW_KEY);
    if (raw === 'overview') return 'overview';
    const match = LEARNING_MODULES.find((m) => m.id === raw);
    return match ? match.id : 'overview';
  } catch {
    return 'overview';
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>(loadActiveView);
  const [completedIds, setCompletedIds] = useState<ModuleId[]>(loadCompletedModules);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ACTIVE_VIEW_KEY, activeView);
    } catch {
      // Ignore storage quota errors
    }
  }, [activeView]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_COMPLETED_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedIds]);

  const handleSelectView = (view: ActiveView) => {
    try {
      window.speechSynthesis?.cancel();
    } catch {
      // Ignore speech synthesis errors
    }
    setActiveView(view);
  };

  const handleToggleComplete = (id: ModuleId) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleResetProgress = () => {
    setCompletedIds([]);
  };

  const activeModule = LEARNING_MODULES.find((m) => m.id === activeView) ?? null;

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50 text-slate-900">
      <Sidebar
        activeView={activeView}
        completedIds={completedIds}
        onSelectView={handleSelectView}
        onResetProgress={handleResetProgress}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 py-2.5 lg:hidden">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open module selection panel"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <Menu className="h-4 w-4" />
            <span>Modules</span>
          </button>

          <span className="truncate font-display text-sm font-bold text-slate-900">
            {activeModule ? activeModule.shortTitle : 'JHS Reading Hub'}
          </span>
        </header>

        <main className="flex min-h-0 flex-1 flex-col overflow-y-auto">
          {activeModule ? (
            <ModuleViewer
              module={activeModule}
              isCompleted={completedIds.includes(activeModule.id)}
              onToggleComplete={handleToggleComplete}
              onSelectModule={handleSelectView}
            />
          ) : (
            <OverviewStage
              completedIds={completedIds}
              onSelectModule={handleSelectView}
            />
          )}
        </main>
      </div>
    </div>
  );
}
