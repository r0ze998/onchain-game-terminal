'use client';

import { Topic } from '@/types/topic';
import { useLocale } from '@/hooks/useLocale';

interface TopicItemProps {
  topic: Topic;
  index: number;
  isSelected: boolean;
  isExpanded: boolean;
  onClick: () => void;
}

const categoryColor: Record<string, string> = {
  starknet: '#e5a0ff',
  dojo: '#ff6b6b',
  realms: '#ffd93d',
  cartridge: '#6bcb77',
  autonomous_worlds: '#00ff41',
  onchain_game: '#4d96ff',
  defi_gaming: '#ff922b',
  mud: '#c084fc',
  dark_forest: '#22d3ee',
};

export default function TopicItem({ topic, index, isSelected, isExpanded, onClick }: TopicItemProps) {
  const { t } = useLocale();
  const color = categoryColor[topic.category] || '#555';

  const timeAgo = (dateStr: string): string => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const hours = Math.floor(diff / 3600000);
    if (hours < 1) return t.justNow;
    if (hours < 24) return t.hoursAgo(hours);
    const days = Math.floor(hours / 24);
    return t.daysAgo(days);
  };

  return (
    <div
      onClick={onClick}
      className={`cursor-pointer border-b border-[#111] px-4 py-2 transition-colors ${
        isSelected ? 'bg-[#111] border-l-2 border-l-[#00ff41]' : 'hover:bg-[#0d0d0d]'
      }`}
    >
      <div className="mx-auto max-w-5xl">
        <div className="flex items-start gap-3">
          <span className="text-[#333] text-xs mt-1 w-6 text-right shrink-0 font-mono">
            {index + 1}.
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-[#555] text-xs font-mono">[{t.sourceType[topic.source_type] || topic.source_type}]</span>
              <h2 className={`text-sm leading-snug truncate ${isSelected ? 'text-[#00ff41]' : 'text-[#ccc]'}`}>
                {topic.title}
              </h2>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span
                className="px-1.5 py-0 rounded font-mono"
                style={{ color, backgroundColor: `${color}15`, border: `1px solid ${color}30` }}
              >
                {t.category[topic.category] || topic.category.replace(/_/g, ' ')}
              </span>
              <span className="text-[#333]">{timeAgo(topic.created_at)}</span>
            </div>
            {isExpanded && (
              <div className="mt-3 pb-1">
                <p className="text-[#999] text-sm leading-relaxed mb-2">
                  {topic.summary}
                </p>
                <a
                  href={topic.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#00ff41] text-xs hover:underline font-mono"
                  onClick={(e) => e.stopPropagation()}
                >
                  {'>'} {topic.source_url}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
