'use client';

import { useRef, useEffect } from 'react';
import { useLocale } from '@/hooks/useLocale';

interface SearchBarProps {
  query: string;
  onChange: (query: string) => void;
  isActive: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
}

export default function SearchBar({ query, onChange, isActive, onActivate, onDeactivate }: SearchBarProps) {
  const { t } = useLocale();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isActive) {
      inputRef.current?.focus();
    }
  }, [isActive]);

  return (
    <div className={`border-b px-4 py-2 transition-colors ${isActive ? 'border-[#00ff41] bg-[#0a0f0a]' : 'border-[#1a1a1a]'}`}>
      <div className="mx-auto flex max-w-5xl items-center gap-2">
        <span className={`text-sm ${isActive ? 'text-[#00ff41]' : 'text-[#333]'}`}>/</span>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => onChange(e.target.value)}
          onFocus={onActivate}
          onBlur={onDeactivate}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              onChange('');
              onDeactivate();
              inputRef.current?.blur();
            }
          }}
          placeholder={t.searchPlaceholder}
          className="w-full bg-transparent text-sm text-[#ccc] placeholder-[#333] outline-none font-mono"
        />
        {query && (
          <button
            onClick={() => { onChange(''); inputRef.current?.focus(); }}
            className="text-[#555] text-xs hover:text-[#00ff41]"
          >
            {t.clear}
          </button>
        )}
      </div>
    </div>
  );
}
