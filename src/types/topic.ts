export type SourceType = 'twitter' | 'github_release' | 'mirror' | 'paragraph' | 'blog_rss';

export type Category =
  | 'starknet'
  | 'dojo'
  | 'realms'
  | 'cartridge'
  | 'autonomous_worlds'
  | 'onchain_game'
  | 'defi_gaming'
  | 'mud'
  | 'dark_forest';

export interface Topic {
  id: string;
  title: string;
  summary: string;
  source_url: string;
  source_type: SourceType;
  category: Category;
  raw_content: string;
  created_at: string;
  updated_at: string;
}
