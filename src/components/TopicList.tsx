'use client';

import { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import { mockTopics } from '@/lib/mock-data';
import { useKeyboard } from '@/hooks/useKeyboard';
import { LocaleContext, useLocaleProvider, useLocale } from '@/hooks/useLocale';
import Header from './Header';
import SearchBar from './SearchBar';
import TopicItem from './TopicItem';
import TopicDetail from './TopicDetail';

export default function TopicList() {
  const localeCtx = useLocaleProvider();

  return (
    <LocaleContext.Provider value={localeCtx}>
      <TopicListInner />
    </LocaleContext.Provider>
  );
}

function TopicListInner() {
  const { t, toggleLocale } = useLocale();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [modalTopicId, setModalTopicId] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const filteredTopics = useMemo(() => {
    if (!searchQuery) return mockTopics;
    const q = searchQuery.toLowerCase();
    return mockTopics.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const getTopicId = useCallback(
    (index: number) => filteredTopics[index]?.id ?? '',
    [filteredTopics]
  );

  useKeyboard({
    totalItems: filteredTopics.length,
    selectedIndex,
    setSelectedIndex,
    expandedId,
    setExpandedId,
    isSearchActive,
    activateSearch: () => setIsSearchActive(true),
    getTopicId,
    toggleLocale,
  });

  // Scroll selected item into view
  useEffect(() => {
    const el = listRef.current?.querySelector(`[data-index="${selectedIndex}"]`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [selectedIndex]);

  // Reset selection when search changes
  useEffect(() => {
    setSelectedIndex(0);
    setExpandedId(null);
  }, [searchQuery]);

  const modalTopic = modalTopicId ? filteredTopics.find((t) => t.id === modalTopicId) : null;

  return (
    <div className="flex flex-col h-screen">
      <Header topicCount={filteredTopics.length} />
      <SearchBar
        query={searchQuery}
        onChange={setSearchQuery}
        isActive={isSearchActive}
        onActivate={() => setIsSearchActive(true)}
        onDeactivate={() => setIsSearchActive(false)}
      />
      <div ref={listRef} className="flex-1 overflow-y-auto">
        {filteredTopics.length === 0 ? (
          <div className="p-8 text-center text-[#333] text-sm font-mono">
            {t.noTopicsFound(searchQuery)}
          </div>
        ) : (
          filteredTopics.map((topic, i) => (
            <div key={topic.id} data-index={i}>
              <TopicItem
                topic={topic}
                index={i}
                isSelected={i === selectedIndex}
                isExpanded={expandedId === topic.id}
                onClick={() => {
                  setSelectedIndex(i);
                  setExpandedId(expandedId === topic.id ? null : topic.id);
                }}
              />
            </div>
          ))
        )}
      </div>
      <footer className="border-t border-[#1a1a1a] px-4 py-2">
        <div className="mx-auto flex max-w-5xl items-center justify-between text-xs text-[#333] font-mono">
          <span>
            {selectedIndex + 1}/{filteredTopics.length}
          </span>
          <span className="hidden sm:inline">
            {t.footerShortcuts}
          </span>
          <span>onchain-game-terminal</span>
        </div>
      </footer>

      {modalTopic && (
        <TopicDetail topic={modalTopic} onClose={() => setModalTopicId(null)} />
      )}
    </div>
  );
}
