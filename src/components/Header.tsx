import { BookOpen, Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../types';

interface HeaderProps {
  catalogId: string;
  theme: ThemeMode;
  drawerOpen: boolean;
  onToggleDrawer: () => void;
  onToggleTheme: () => void;
}

export function Header({
  catalogId,
  theme,
  drawerOpen,
  onToggleDrawer,
  onToggleTheme,
}: HeaderProps) {
  const displayCatalog = catalogId.trim() || 'AFG-000';

  return (
    <header className="h-[56px] shrink-0 w-full flex items-center justify-between gap-4 px-4 sm:px-6 bg-canvas border-b border-rule">
      <div className="flex items-center gap-3 min-w-0">
        <span
          className="h-2 w-2 rounded-full bg-accent shrink-0"
          aria-hidden="true"
        />
        <span className="font-serif text-[21px] sm:text-[23px] font-medium tracking-[0.14em] text-ink leading-none whitespace-nowrap shrink-0">
          AFTERGLOW
        </span>
        <span className="hidden sm:inline-block h-3.5 w-px bg-rule-strong shrink-0" aria-hidden="true" />
        <span
          className="font-mono text-[11px] tabular-nums tracking-[0.06em] px-2 py-0.5 border border-rule-strong bg-surface text-ink whitespace-nowrap truncate max-w-[110px] sm:max-w-[150px]"
          title={`Catalog ID: ${displayCatalog}`}
        >
          {displayCatalog}
        </span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onToggleDrawer}
          aria-expanded={drawerOpen}
          aria-controls="notebook-sources-drawer"
          className={`ag-focus h-9 px-3 inline-flex items-center gap-2 text-[12px] font-medium border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
            drawerOpen
              ? 'bg-accent text-[var(--ag-accent-ink)] border-accent'
              : 'bg-surface text-ink border-rule hover:border-rule-strong'
          }`}
        >
          <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Notebook</span>
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          className="ag-focus h-9 w-9 inline-flex items-center justify-center bg-surface text-ink border border-rule hover:border-rule-strong transition-colors duration-150 shrink-0 cursor-pointer"
        >
          {theme === 'dark' ? (
            <Sun className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Moon className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  );
}
