'use client';

import { useState, useEffect, useCallback, createContext, useContext } from 'react';

export type Locale = 'en' | 'ja';

const dict = {
  en: {
    headerTitle: '> ONCHAIN_GAME_TERMINAL',
    topics: 'topics',
    shortcutGuide: 'j/k:nav enter:open /:search g:top L:lang',
    searchPlaceholder: 'search topics...',
    clear: '[clear]',
    noTopicsFound: (q: string) => `no topics found for "${q}"`,
    footerShortcuts: 'j:down k:up enter:expand g:top G:bottom /:search L:lang esc:close',
    source: 'source',
    posted: 'posted',
    escClose: '[esc] close',
    openSourceLink: '> open source link',
    justNow: 'just now',
    hoursAgo: (h: number) => `${h}h`,
    daysAgo: (d: number) => `${d}d`,
    sourceType: {
      twitter: 'tw',
      github_release: 'gh',
      mirror: 'mr',
      paragraph: 'pg',
      blog_rss: 'rs',
    } as Record<string, string>,
    category: {
      starknet: 'starknet',
      dojo: 'dojo',
      realms: 'realms',
      cartridge: 'cartridge',
      autonomous_worlds: 'autonomous worlds',
      onchain_game: 'onchain game',
      defi_gaming: 'defi gaming',
      mud: 'mud',
      dark_forest: 'dark forest',
    } as Record<string, string>,
  },
  ja: {
    headerTitle: '> ONCHAIN_GAME_TERMINAL',
    topics: '件',
    shortcutGuide: 'j/k:移動 enter:開く /:検索 g:先頭 L:言語',
    searchPlaceholder: 'トピックを検索...',
    clear: '[クリア]',
    noTopicsFound: (q: string) => `"${q}" に一致するトピックはありません`,
    footerShortcuts: 'j:下 k:上 enter:展開 g:先頭 G:末尾 /:検索 L:言語 esc:閉じる',
    source: 'ソース',
    posted: '投稿日',
    escClose: '[esc] 閉じる',
    openSourceLink: '> ソースリンクを開く',
    justNow: 'たった今',
    hoursAgo: (h: number) => `${h}時間前`,
    daysAgo: (d: number) => `${d}日前`,
    sourceType: {
      twitter: 'tw',
      github_release: 'gh',
      mirror: 'mr',
      paragraph: 'pg',
      blog_rss: 'rs',
    } as Record<string, string>,
    category: {
      starknet: 'starknet',
      dojo: 'dojo',
      realms: 'realms',
      cartridge: 'cartridge',
      autonomous_worlds: '自律世界',
      onchain_game: 'オンチェーンゲーム',
      defi_gaming: 'DeFiゲーミング',
      mud: 'mud',
      dark_forest: 'dark forest',
    } as Record<string, string>,
  },
};

export type Dict = {
  headerTitle: string;
  topics: string;
  shortcutGuide: string;
  searchPlaceholder: string;
  clear: string;
  noTopicsFound: (q: string) => string;
  footerShortcuts: string;
  source: string;
  posted: string;
  escClose: string;
  openSourceLink: string;
  justNow: string;
  hoursAgo: (h: number) => string;
  daysAgo: (d: number) => string;
  sourceType: Record<string, string>;
  category: Record<string, string>;
};

interface LocaleContextValue {
  locale: Locale;
  t: Dict;
  toggleLocale: () => void;
}

export const LocaleContext = createContext<LocaleContextValue>({
  locale: 'en',
  t: dict.en,
  toggleLocale: () => {},
});

export function useLocaleProvider(): LocaleContextValue {
  const [locale, setLocale] = useState<Locale>('en');

  useEffect(() => {
    const saved = localStorage.getItem('locale') as Locale | null;
    if (saved === 'en' || saved === 'ja') {
      setLocale(saved);
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale((prev) => {
      const next = prev === 'en' ? 'ja' : 'en';
      localStorage.setItem('locale', next);
      return next;
    });
  }, []);

  return { locale, t: dict[locale], toggleLocale };
}

export function useLocale(): LocaleContextValue {
  return useContext(LocaleContext);
}
