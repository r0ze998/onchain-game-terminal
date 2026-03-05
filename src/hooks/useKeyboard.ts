'use client';

import { useEffect, useCallback } from 'react';

interface UseKeyboardOptions {
  totalItems: number;
  selectedIndex: number;
  setSelectedIndex: (index: number) => void;
  expandedId: string | null;
  setExpandedId: (id: string | null) => void;
  isSearchActive: boolean;
  activateSearch: () => void;
  getTopicId: (index: number) => string;
  toggleLocale: () => void;
}

export function useKeyboard({
  totalItems,
  selectedIndex,
  setSelectedIndex,
  expandedId,
  setExpandedId,
  isSearchActive,
  activateSearch,
  getTopicId,
  toggleLocale,
}: UseKeyboardOptions) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (isSearchActive) return;

      switch (e.key) {
        case 'j':
          e.preventDefault();
          setSelectedIndex(Math.min(selectedIndex + 1, totalItems - 1));
          break;
        case 'k':
          e.preventDefault();
          setSelectedIndex(Math.max(selectedIndex - 1, 0));
          break;
        case 'Enter':
          e.preventDefault();
          if (totalItems > 0) {
            const id = getTopicId(selectedIndex);
            setExpandedId(expandedId === id ? null : id);
          }
          break;
        case 'Escape':
          e.preventDefault();
          setExpandedId(null);
          break;
        case 'g':
          e.preventDefault();
          setSelectedIndex(0);
          break;
        case 'G':
          e.preventDefault();
          setSelectedIndex(totalItems - 1);
          break;
        case '/':
          e.preventDefault();
          activateSearch();
          break;
        case 'L':
          e.preventDefault();
          toggleLocale();
          break;
      }
    },
    [totalItems, selectedIndex, setSelectedIndex, expandedId, setExpandedId, isSearchActive, activateSearch, getTopicId, toggleLocale]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
}
