# Onchain Game Terminal

## プロジェクト概要
オンチェーンゲーム / Autonomous Worlds 特化の情報ターミナル。
CB Terminal (https://note.com/cryptoo_bear/n/n14e0297ba068) のオンチェーンゲーム版。

## MVP要件

### フロントエンド (Next.js + Tailwind)
- ダークテーマ、ターミナル風UI
- キーボードショートカット: j/k で上下移動、Enter で詳細展開、g で先頭、/ で検索
- ニュースフィード一覧（タイトル、ソース、時間、カテゴリタグ）
- 詳細パネル（クリック or Enter で展開）
- レスポンシブ（PC + スマホ）
- Supabase Realtimeでリアルタイム更新

### バックエンド (Supabase)
- テーブル: topics (id, title, summary, source_url, source_type, category, raw_content, created_at, updated_at)
- source_type: twitter, github_release, mirror, paragraph, blog_rss
- category: starknet, dojo, realms, cartridge, autonomous_worlds, onchain_game, defi_gaming, etc.

### データ収集 (まずモックデータでフロント確認)
- Phase 1: モックデータ20件程度でUI完成させる
- Phase 2: GitHub releases RSS取得スクリプト
- Phase 3: Twitter収集 (twscrape or ブラウザ方式)

### モックデータの内容例
- Dojoの新バージョンリリース
- Realmsのブログ記事
- Cartridgeのアップデート
- Starknetのネットワーク情報
- AWプロジェクトのローンチ情報
- オンチェーンゲーム関連のツイート

## 技術スタック
- Next.js 15 (App Router)
- Tailwind CSS v4
- Supabase (DB + Realtime)
- TypeScript
- Vercel デプロイ想定

## ディレクトリ構造
```
src/
  app/
    page.tsx          # メインフィード
    layout.tsx        # レイアウト
  components/
    TopicList.tsx     # トピック一覧
    TopicItem.tsx     # 個別トピック
    TopicDetail.tsx   # 詳細パネル
    SearchBar.tsx     # 検索
    Header.tsx        # ヘッダー
  hooks/
    useKeyboard.ts    # ショートカット
  lib/
    supabase.ts       # Supabase client
    mock-data.ts      # モックデータ
  types/
    topic.ts          # 型定義
```

## デザイン参考
- ダークテーマ（#0a0a0a背景、#00ff41 アクセント = ターミナルグリーン）
- モノスペースフォント
- 最小限の装飾、情報密度高め
- CB Terminal のようなハッカーニュース風レイアウト
