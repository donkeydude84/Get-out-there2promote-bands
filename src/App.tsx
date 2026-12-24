import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArtworkTab } from './components/ArtworkTab';
import { BlueprintTab } from './components/BlueprintTab';
import { DirectionTab } from './components/DirectionTab';
import { ExportTab } from './components/ExportTab';
import { FooterNav } from './components/FooterNav';
import { Header } from './components/Header';
import { NotebookDrawer } from './components/NotebookDrawer';
import { TAB_ITEMS, TabBar } from './components/TabBar';
import { DEFAULT_DRAFT, DIRECTION_MAP } from './data/directions';
import type { ReleaseDraft, TabId, ThemeMode } from './types';
import { copyToClipboard } from './utils/clipboard';
import { buildMarkdownReleaseKit } from './utils/generators';

const THEME_STORAGE_KEY = 'afterglow-theme';
const DRAFT_STORAGE_KEY = 'afterglow-release-draft-v1';
const TAB_STORAGE_KEY = 'afterglow-active-tab';

function loadInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

function loadInitialDraft(): ReleaseDraft {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return DEFAULT_DRAFT;
    const parsed = JSON.parse(raw) as Partial<ReleaseDraft> | null;
    if (!parsed || typeof parsed !== 'object') return DEFAULT_DRAFT;
    const validDirection =
      parsed.directionId && parsed.directionId in DIRECTION_MAP
        ? parsed.directionId
        : DEFAULT_DRAFT.directionId;
    const validFormat =
      parsed.format === 'Single' || parsed.format === 'EP' || parsed.format === 'LP'
        ? parsed.format
        : DEFAULT_DRAFT.format;
    const validComposition =
      parsed.composition === 'horizon-mist' ||
      parsed.composition === 'architectural-void' ||
      parsed.composition === 'macro-object' ||
      parsed.composition === 'silhouette-study'
        ? parsed.composition
        : DEFAULT_DRAFT.composition;
    return {
      artist: typeof parsed.artist === 'string' ? parsed.artist : DEFAULT_DRAFT.artist,
      title: typeof parsed.title === 'string' ? parsed.title : DEFAULT_DRAFT.title,
      format: validFormat,
      catalogId:
        typeof parsed.catalogId === 'string' ? parsed.catalogId : DEFAULT_DRAFT.catalogId,
      anchor: typeof parsed.anchor === 'string' ? parsed.anchor : DEFAULT_DRAFT.anchor,
      directionId: validDirection,
      composition: validComposition,
      includeFilmGrain:
        typeof parsed.includeFilmGrain === 'boolean'
          ? parsed.includeFilmGrain
          : DEFAULT_DRAFT.includeFilmGrain,
      includeNegativePrompt:
        typeof parsed.includeNegativePrompt === 'boolean'
          ? parsed.includeNegativePrompt
          : DEFAULT_DRAFT.includeNegativePrompt,
    };
  } catch {
    return DEFAULT_DRAFT;
  }
}

function loadInitialTab(): TabId {
  try {
    const raw = localStorage.getItem(TAB_STORAGE_KEY);
    if (
      raw === 'direction' ||
      raw === 'blueprint' ||
      raw === 'artwork' ||
      raw === 'export'
    ) {
      return raw;
    }
    return 'direction';
  } catch {
    return 'direction';
  }
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(loadInitialTheme);
  const [draft, setDraft] = useState<ReleaseDraft>(loadInitialDraft);
  const [activeTab, setActiveTab] = useState<TabId>(loadInitialTab);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [kitCopied, setKitCopied] = useState(false);
  const mainScrollRef = useRef<HTMLElement>(null);

  const activeDirection = useMemo(
    () => DIRECTION_MAP[draft.directionId] ?? DIRECTION_MAP['nocturne-shoegaze'],
    [draft.directionId]
  );

  // Sync theme class on <html> and persist under exact key "afterglow-theme"
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage quota / privacy mode failures
    }
  }, [theme]);

  // Persist release draft locally
  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Ignore storage quota failures
    }
  }, [draft]);

  // Persist active tab locally
  useEffect(() => {
    try {
      localStorage.setItem(TAB_STORAGE_KEY, activeTab);
    } catch {
      // Ignore storage quota failures
    }
  }, [activeTab]);

  // Close drawer on Escape key
  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const handleChangeTab = useCallback((tab: TabId) => {
    setActiveTab(tab);
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const handleUpdateDraft = useCallback((patch: Partial<ReleaseDraft>) => {
    setDraft((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleResetDraft = useCallback(() => {
    setDraft(DEFAULT_DRAFT);
  }, []);

  const handleBack = useCallback(() => {
    const idx = TAB_ITEMS.findIndex((t) => t.id === activeTab);
    if (idx > 0) {
      handleChangeTab(TAB_ITEMS[idx - 1].id);
    }
  }, [activeTab, handleChangeTab]);

  const handleNext = useCallback(() => {
    const idx = TAB_ITEMS.findIndex((t) => t.id === activeTab);
    if (idx < TAB_ITEMS.length - 1) {
      handleChangeTab(TAB_ITEMS[idx + 1].id);
    }
  }, [activeTab, handleChangeTab]);

  const handleCopyReleaseKit = useCallback(async () => {
    const markdown = buildMarkdownReleaseKit(draft, activeDirection);
    const ok = await copyToClipboard(markdown);
    if (ok) {
      setKitCopied(true);
      window.setTimeout(() => setKitCopied(false), 2000);
    }
  }, [draft, activeDirection]);

  return (
    <div className="h-dvh w-full overflow-hidden flex flex-col bg-canvas text-ink">
      <Header
        catalogId={draft.catalogId}
        theme={theme}
        drawerOpen={drawerOpen}
        onToggleDrawer={() => setDrawerOpen((prev) => !prev)}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      <TabBar activeTab={activeTab} onChangeTab={handleChangeTab} />

      <div className="flex-1 min-h-0 flex overflow-hidden relative">
        <main
          ref={mainScrollRef}
          className="flex-1 min-w-0 h-full overflow-y-auto ag-scroll bg-canvas"
        >
          {activeTab === 'direction' && (
            <DirectionTab
              draft={draft}
              onUpdateDraft={handleUpdateDraft}
              onResetDraft={handleResetDraft}
            />
          )}

          {activeTab === 'blueprint' && (
            <BlueprintTab draft={draft} direction={activeDirection} />
          )}

          {activeTab === 'artwork' && (
            <ArtworkTab
              draft={draft}
              direction={activeDirection}
              onUpdateDraft={handleUpdateDraft}
            />
          )}

          {activeTab === 'export' && (
            <ExportTab
              draft={draft}
              direction={activeDirection}
              onCopyKit={handleCopyReleaseKit}
              kitCopied={kitCopied}
            />
          )}
        </main>

        <NotebookDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          draft={draft}
          direction={activeDirection}
        />
      </div>

      <FooterNav
        activeTab={activeTab}
        onBack={handleBack}
        onNext={handleNext}
        onCopyKit={handleCopyReleaseKit}
        kitCopied={kitCopied}
      />
    </div>
  );
}
