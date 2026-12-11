import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Maximize2,
  Minimize2,
  RotateCcw,
} from 'lucide-react';
import {
  CURRICULUM_UNITS,
  LEARNING_MODULES,
  LearningModule,
  ModuleId,
} from '../data/modules';

interface ModuleViewerProps {
  module: LearningModule;
  isCompleted: boolean;
  onToggleComplete: (id: ModuleId) => void;
  onSelectModule: (id: ModuleId) => void;
}

export function ModuleViewer({
  module,
  isCompleted,
  onToggleComplete,
  onSelectModule,
}: ModuleViewerProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const unit = CURRICULUM_UNITS.find((u) => u.id === module.unitId);
  const currentIndex = LEARNING_MODULES.findIndex((m) => m.id === module.id);
  const prevModule = currentIndex > 0 ? LEARNING_MODULES[currentIndex - 1] : null;
  const nextModule =
    currentIndex < LEARNING_MODULES.length - 1
      ? LEARNING_MODULES[currentIndex + 1]
      : null;

  const stopModuleSpeech = () => {
    try {
      window.speechSynthesis?.cancel();
      iframeRef.current?.contentWindow?.speechSynthesis?.cancel();
    } catch {
      // Ignore cross-context access errors if iframe is unloading
    }
  };

  useEffect(() => {
    setIsLoading(true);
    return () => {
      stopModuleSpeech();
    };
  }, [module.id, reloadKey]);

  useEffect(() => {
    if (!isFullscreen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen]);

  const handleRestart = () => {
    stopModuleSpeech();
    setIsLoading(true);
    setReloadKey((k) => k + 1);
  };

  const handleSwitchModule = (targetId: ModuleId) => {
    stopModuleSpeech();
    onSelectModule(targetId);
  };

  return (
    <div
      className={
        isFullscreen
          ? 'fixed inset-0 z-50 flex flex-col bg-slate-50'
          : 'flex h-full min-h-0 flex-1 flex-col'
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 sm:px-6">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            {unit && <span>{unit.title}</span>}
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">Module {module.order}</span>
            <span aria-hidden="true">·</span>
            <span>{module.stageLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{module.itemCount} items</span>
          </div>
          <h1 className="truncate font-display text-lg font-semibold text-slate-900">
            {module.title}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onToggleComplete(module.id)}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              isCompleted
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {isCompleted ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            ) : (
              <Circle className="h-4 w-4 text-slate-400" />
            )}
            <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
          </button>

          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
            title="Reset current module session"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Restart</span>
          </button>

          <button
            type="button"
            onClick={() => setIsFullscreen((prev) => !prev)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
            title={isFullscreen ? 'Exit Fullscreen (Esc)' : 'Expand Fullscreen'}
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">
              {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            </span>
          </button>

          <div className="hidden items-center gap-1 border-l border-slate-200 pl-2 sm:flex">
            <button
              type="button"
              disabled={!prevModule}
              onClick={() => prevModule && handleSwitchModule(prevModule.id)}
              aria-label={
                prevModule ? `Previous: ${prevModule.shortTitle}` : 'No previous module'
              }
              title={prevModule ? `Previous: ${prevModule.shortTitle}` : undefined}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              disabled={!nextModule}
              onClick={() => nextModule && handleSwitchModule(nextModule.id)}
              aria-label={
                nextModule ? `Next: ${nextModule.shortTitle}` : 'No next module'
              }
              title={nextModule ? `Next: ${nextModule.shortTitle}` : undefined}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="relative flex-1 min-h-0 bg-slate-100">
        {isLoading && (
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-slate-50/90">
            <div className="text-center">
              <p className="font-display text-sm font-semibold text-slate-800">
                Loading {module.title}...
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Preparing passages, audio controls, and scoring tools
              </p>
            </div>
          </div>
        )}

        <iframe
          key={`${module.id}-${reloadKey}`}
          ref={iframeRef}
          src={module.assetPath}
          title={module.title}
          onLoad={() => setIsLoading(false)}
          className="h-full w-full border-0 bg-white"
        />
      </div>
    </div>
  );
}
