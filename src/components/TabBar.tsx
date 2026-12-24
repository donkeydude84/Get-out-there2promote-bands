import type { TabId } from '../types';

export const TAB_ITEMS: { id: TabId; index: string; label: string }[] = [
  { id: 'direction', index: '01', label: 'Direction' },
  { id: 'blueprint', index: '02', label: 'Blueprint' },
  { id: 'artwork', index: '03', label: 'Artwork' },
  { id: 'export', index: '04', label: 'Export' },
];

interface TabBarProps {
  activeTab: TabId;
  onChangeTab: (tab: TabId) => void;
}

export function TabBar({ activeTab, onChangeTab }: TabBarProps) {
  return (
    <nav
      aria-label="Release kit sections"
      className="shrink-0 w-full bg-surface border-b border-rule px-2 sm:px-6 overflow-x-auto"
    >
      <div
        role="tablist"
        aria-label="Studio workflow steps"
        className="max-w-5xl mx-auto flex items-stretch gap-1 sm:gap-6 min-w-max"
      >
        {TAB_ITEMS.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              id={`tab-${tab.id}`}
              onClick={() => onChangeTab(tab.id)}
              className={`ag-focus relative h-11 px-3 sm:px-2 inline-flex items-center gap-2 text-[13px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'text-ink font-medium'
                  : 'text-ink-muted hover:text-ink font-normal'
              }`}
            >
              <span
                className={`font-mono text-[11px] tabular-nums ${
                  isActive ? 'text-accent' : 'text-ink-muted/75'
                }`}
              >
                {tab.index}
              </span>
              <span>{tab.label}</span>
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 bottom-0 h-[2px] transition-opacity duration-150 ${
                  isActive ? 'bg-accent opacity-100' : 'opacity-0'
                }`}
              />
            </button>
          );
        })}
      </div>
    </nav>
  );
}
