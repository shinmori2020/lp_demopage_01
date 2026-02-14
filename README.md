# Landing Page Demo Site

汎用ランディングページのデモテンプレートプロジェクト。

## 概要

プレースホルダー仕様の汎用ランディングページです。テーマ・テキスト・画像を差し替えることで、様々な業種・用途のランディングページとして転用できます。

## プロジェクト構成

```
landing-page-demo/
├── index.html                          ← 成果物（Claude Code が生成）
│
├── skills/                             ← 制作用スキル
│   ├── frontend-design/
│   │   └── SKILL.md                    … デザイン品質ガイドライン
│   └── theme-factory/
│       ├── SKILL.md                    … テーマ管理ガイドライン
│       ├── theme-showcase.pdf          … テーマ一覧プレビュー
│       └── themes/                     … 10種類のカラーテーマ
│           ├── modern-minimalist.md    ★ 採用テーマ
│           ├── arctic-frost.md
│           ├── botanical-garden.md
│           ├── desert-rose.md
│           ├── forest-canopy.md
│           ├── golden-hour.md
│           ├── midnight-galaxy.md
│           ├── ocean-depths.md
│           ├── sunset-boulevard.md
│           └── tech-innovation.md
│
├── spec.md                             ← 制作仕様書
└── README.md                           ← 本ファイル
```

## 技術仕様

- **フォーマット:** HTML / CSS / JS（単一ファイル）
- **外部ライブラリ:** なし（Pure CSS/JS）
- **カラーテーマ:** Modern Minimalist（白 × グレーベース）
- **CSS変数管理:** テーマ切り替え対応

## セクション構成（9セクション）

| # | セクション | レイアウト | 見出し演出 |
|---|-----------|-----------|-----------|
| 1 | ヘッダー | 横一列（ロゴ＋ナビ） | — |
| 2 | ヒーロー | 左右2カラム | タイピングアニメーション |
| 3 | 特徴・サービス | 4カラムグリッド | スプリットテキスト |
| 4 | ギャラリー | 横スクロールスライダー | グラデーション・クリップ |
| 5 | 料金プラン | 3カラム（中央強調） | スプリットテキスト |
| 6 | お客様の声 | 非対称レイアウト | グラデーション・クリップ |
| 7 | FAQ | 1カラム中央寄せ | スプリットテキスト |
| 8 | CTA | フルワイド中央揃え | タイピングアニメーション |
| 9 | フッター | 4カラムグリッド | — |

## インタラクション

- スクロールアニメーション（Intersection Observer）
- ホバーエフェクト（カード・ボタン）
- パララックス効果（ヒーロー背景）
- スライダー（ギャラリー）
- アコーディオン（FAQ）
- 見出しアニメーション（タイピング / スプリット / グラデーション）

## カスタマイズ方法

### テーマ変更

CSS変数（`:root`）の値を変更するだけで全体の配色が切り替わります。

```css
/* 例: Modern Minimalist → Ocean Depths に変更 */
:root {
  --color-primary: #1a3a4a;
  --color-secondary: #2e8bc0;
  --color-border: #87ceeb;
  --color-bg: #f0f8ff;
  --color-bg-alt: #e6f2ff;
  --color-accent: #0077b6;
}
```

テーマの定義は `skills/theme-factory/themes/` 内の各ファイルを参照してください。

### 画像差し替え

プレースホルダー（`IMAGE` ラベルのボックス）を実際の `<img>` タグに置換してください。

### テキスト差し替え

「ここに〇〇が入ります」の仮テキストを実コンテンツに書き換えてください。

### セクション追加/削除

各セクションは独立した `<section>` ブロックです。コピー＆ペーストで増減できます。

### アニメーション調整

CSS変数や `data-*` 属性でアニメーションの速度・方向を制御できます。

### テーマ追加

`skills/theme-factory/themes/` に新しいマークダウンファイルを追加し、CSS変数に反映してください。

## 制作環境

このプロジェクトは **Claude Code** で `spec.md` を参照して `index.html` を生成することを想定しています。

```bash
# Claude Code でプロジェクトフォルダを開き、以下のように指示
claude "spec.md を読み込んで、仕様に従って index.html を制作してください"
```

## スキルについて

| スキル | 説明 |
|--------|------|
| **frontend-design** | Anthropic公式のフロントエンドデザインスキル。AIっぽいデフォルトデザインを回避し、プロダクション品質のUIを生成するためのガイドライン |
| **theme-factory** | テーマ（カラー＋フォント）の管理スキル。10種類のプリセットテーマを提供し、一貫したデザインシステムを実現 |
