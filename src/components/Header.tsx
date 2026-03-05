'use client';

import { useLocale } from '@/hooks/useLocale';

interface HeaderProps {
  topicCount: number;
}

export default function Header({ topicCount }: HeaderProps) {
  const { locale, t, toggleLocale } = useLocale();

  return (
    <header className="border-b border-[#1a1a1a] px-4 py-3">
      <div className="mx-auto flex max-w-5xl items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-[#00ff41] text-lg font-bold tracking-wider">
            {t.headerTitle}
          </h1>
          <span className="text-[#555] text-xs">v0.1.0</span>
        </div>
        <div className="flex items-center gap-4 text-xs text-[#555]">
          <span>{topicCount} {t.topics}</span>
          <span className="hidden sm:inline text-[#333]">
            {t.shortcutGuide}
          </span>
          <button
            onClick={toggleLocale}
            className="px-1.5 py-0.5 border border-[#333] text-[#999] hover:text-[#00ff41] hover:border-[#00ff41] transition-colors font-mono"
          >
            {locale === 'en' ? 'JP' : 'EN'}
          </button>
        </div>
      </div>
    </header>
  );
}
