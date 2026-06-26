# Akari Creative

映像・デザイン制作会社「Akari Creative」のコーポレートサイトです。
Next.js (App Router) + TypeScript + Tailwind CSS で構築しています。

## セットアップ

```bash
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000) を開いて確認してください。

## ページ構成

- `/` トップページ
- `/works` 制作実績（動画埋め込み対応）
- `/about` 私たちについて
- `/service` サービス内容
- `/contact` お問い合わせ

## Works動画の編集方法

`app/works/page.tsx` の `WORKS` 配列に登録されている各作品の
`embedUrl` を、YouTube / Vimeo の埋め込みURLに書き換えてください。

```ts
{
  title: "作品名",
  client: "クライアント名",
  category: "Brand Film",
  year: "2025",
  desc: "作品の説明文",
  embedUrl: "https://www.youtube.com/embed/VIDEO_ID", // ここを差し替え
}
```

Vimeoの場合は `https://player.vimeo.com/video/VIDEO_ID` の形式になります。

サムネイル上の再生ボタンをクリックすると、その場でiframeが読み込まれ再生される
「クリック再生方式」を採用しているため、ページの初期表示が軽量です。

## デザインについて

- ベースカラー: 深いオレンジ（`ember-base` #C1440E）と黒褐色のキャンバス（`canvas` #2B0F05）
- 文字色: クリームホワイト（`cream` #FAF4EC）を基調
- フォント: 見出し「Shippori Mincho」、本文「Noto Sans JP」
- 社名「灯（Akari）」を象徴する、揺れる灯りのモチーフ（`FlameDivider` コンポーネント）と
  立ち上る火の粉のアニメーションをトップページに採用しています。
- カラー・フォントは `tailwind.config.js` で管理しています。
