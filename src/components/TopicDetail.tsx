'use client';

import { Topic } from '@/types/topic';
import { useLocale } from '@/hooks/useLocale';

interface TopicDetailProps {
  topic: Topic;
  onClose: () => void;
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

export default function TopicDetail({ topic, onClose }: TopicDetailProps) {
  const { t } = useLocale();
  const color = categoryColor[topic.category] || '#555';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={onClose}>
      <div
        className="w-full max-w-2xl border border-[#1a1a1a] bg-[#0a0a0a] p-6 font-mono"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <span
            className="px-2 py-0.5 rounded text-xs"
            style={{ color, backgroundColor: `${color}15`, border: `1px solid ${color}30` }}
          >
            {t.category[topic.category] || topic.category.replace(/_/g, ' ')}
          </span>
          <button onClick={onClose} className="text-[#555] text-xs hover:text-[#00ff41]">
            {t.escClose}
          </button>
        </div>
        <h2 className="text-[#00ff41] text-lg mb-3">{topic.title}</h2>
        <div className="text-[#555] text-xs mb-4 flex gap-3">
          <span>{t.source}: {topic.source_type}</span>
          <span>{t.posted}: {new Date(topic.created_at).toLocaleDateString()}</span>
        </div>
        <p className="text-[#ccc] text-sm leading-relaxed mb-4">{topic.summary}</p>
        <div className="border-t border-[#1a1a1a] pt-3">
          <a
            href={topic.source_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#00ff41] text-sm hover:underline"
          >
            {t.openSourceLink}
          </a>
        </div>
      </div>
    </div>
  );
}
