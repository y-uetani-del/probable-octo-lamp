# vierge SELECT — 静的サイト デプロイガイド

> The Beauty Routine Curated by Artists.

vierge Tokyo のエクステンションブランド「vierge SELECT」の公式トップページです。
ビルドツール不要のピュア静的サイトです。

---

## ファイル構成

```
/
├── index.html    ← メインページ（全セクション）
├── styles.css    ← デザインシステム全体
├── script.js     ← インタラクション・アニメーション
└── README.md     ← このファイル
```

---

## ローカルで確認する

**最もシンプルな方法:**
`index.html` をブラウザにドラッグ&ドロップするだけで表示できます。

**推奨（フォント等のロード確認のため）:**
```bash
# Python 3 がある場合
python3 -m http.server 3000

# Node.js がある場合
npx serve .

# その後ブラウザで http://localhost:3000 を開く
```

---

## Vercel にデプロイする

### ① ドラッグ&ドロップ（最も簡単）
1. [Vercel](https://vercel.com) にログイン（無料アカウントでOK）
2. ダッシュボードのドロップゾーンに、このフォルダごとドラッグ
3. 数秒で `https://your-project.vercel.app` のURLが生成されます

### ② CLI でデプロイ
```bash
npm i -g vercel
vercel
# 質問に答えると自動デプロイ完了
```

### ③ GitHub 連携（継続的デプロイ）
1. このフォルダを GitHub リポジトリにプッシュ
2. Vercel ダッシュボードで「Import Project」→ リポジトリを選択
3. 以後、`git push` するたびに自動デプロイ

---

## Netlify にデプロイする

### ① ドラッグ&ドロップ
1. [Netlify](https://netlify.com) にログイン
2. 「Sites」→「Add new site」→「Deploy manually」
3. このフォルダをドロップゾーンにドラッグ
4. 即座に `https://random-name.netlify.app` で公開

### ② Netlify CLI
```bash
npm i -g netlify-cli
netlify deploy --prod --dir .
```

---

## 独自ドメインの設定

Vercel / Netlify どちらも、ダッシュボードの「Domains」セクションから
独自ドメインを追加できます（無料SSL証明書つき）。

```
例: select.vierge.jp
```

---

## カスタマイズガイド

### テキスト変更
`index.html` を直接編集します。
各セクションにコメント（`<!-- SECTION NAME -->`）が付いているので参照してください。

### カラー変更
`styles.css` の `:root {}` ブロック（最上部）にカラー変数が集中しています:
```css
:root {
  --white:     #FFFFFF;
  --off-white: #FAFAFA;
  --ink:       #262626;
  /* ... */
}
```

### 画像変更
`index.html` 内の `<img src="...">` の URL を差し替えてください。
現在は外部URL（Unsplash / Pexels / sspark）を使用しています。
本番環境では `/images/` フォルダに配置したローカル画像を推奨します。

### フォント変更
`index.html` の `<head>` 内の Google Fonts `<link>` タグを変更し、
`styles.css` の `--font-serif` / `--font-sans` / `--font-jp` 変数を更新してください。

---

## 実装されたセクション

| # | セクション | 内容 |
|---|-----------|------|
| 1 | Hero | フルスクリーンビジュアル、パララックス、フェードイン |
| 2 | Philosophy | 「美」ウォーターマーク、哲学コピー、数字カウントアップ |
| 3 | Artist's Note | 引用文 + エディトリアル写真 |
| 4 | Marquee | 無限スクロールテキスト |
| 5 | Curated Collection | 3カテゴリー非対称グリッド |
| 6 | Recommended Ritual | 雑誌特集風 3セット |
| 7 | Beauty Routine Club | サブスクリプション登録フォーム |
| 8 | Salon Experience | QRコード + サロン内観 |
| 9 | Membership | LINE登録 + 会員登録フォーム |
| 10 | Footer | 4カラム構成、SNS、ブランド情報 |

---

## 技術スタック

- **HTML5** — セマンティックマークアップ
- **CSS3** — Grid, Flexbox, CSS Custom Properties, IntersectionObserver
- **Vanilla JavaScript** — フレームワーク不使用
- **Google Fonts** — Cormorant Garamond / Inter / Noto Serif JP
- **ビルドツール** — 不要（ゼロ依存）

---

## パフォーマンス最適化

- `fetchpriority="high"` でヒーロー画像を優先ロード
- `loading="lazy"` でファーストビュー以外の画像を遅延ロード
- CSS アニメーションは `transform` と `opacity` のみ使用（GPU加速）
- `will-change` を最小限に適用
- `prefers-reduced-motion` 対応

---

## ブランドガイドライン

**使用フォント**
- 見出し: Cormorant Garamond（エレガンス）
- 本文: Inter（クリーン）
- 日本語: Noto Serif JP（品格）

**カラーパレット**
- ベース: White #FFFFFF / Off-White #FAFAFA
- テキスト: Ink #262626 / Deep Ink #1A1A1A
- アクセント: なし（モノクロ基調）

---

## ライセンス

本サイトのデザイン・コードは vierge SELECT 専用です。
画像は各素材提供元のライセンスに従ってください。

- Unsplash 画像: [Unsplash License](https://unsplash.com/license)
- Pexels 画像: [Pexels License](https://www.pexels.com/license/)

---

© 2025 vierge SELECT / vierge Tokyo
