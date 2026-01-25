![サイトサムネイル](./img/readme-thumb.png)

# 🏺 Ankh of Eternity（架空サイト）


ペルシャ絨毯の専門店「Ankh of Eternity」のランディングページ。提供デザインをもとに静的サイトとして構築。
アニメーションは独自に考えて実装。

**🔗 デモ URL:** https://hiron-folio.com/portfolio/lp/ankh-of-eternity/

---

### 🖥 使用技術

HTML / SCSS / JavaScript

**使用ライブラリ:**

- GSAP - アニメーションライブラリ
- ScrollTrigger (GSAP プラグイン) - スクロール連動アニメーション

### 🚀 制作ポイント

- トップページ1枚の静的コーディングを約 9 時間で実装（アニメーション実装は別途）
- GSAP を用いたアニメーション実装（KV セクションのフェードイン、オーバーレイの円形マスクアニメーション）
- Intersection Observer を使ったスクロール連動ヘッダー
- ハンバーガーメニューの実装（dialog 要素を使用）
- SCSS をセクションごとに分割し、保守性の高いクラス設計
- JavaScript を機能ごとにモジュール化し、保守性を向上
- レスポンシブ対応（SP・PC）

## 🧭 開発環境（概要）

### 使用したエディターと拡張機能

- **Cursor**
- **Live Sass Compiler**：SCSS のリアルタイムコンパイル
- **Prettier**：HTML / SCSS / JS / JSON 等のコード整形
- **Live Server**：ローカル開発サーバーでのリアルタイムプレビュー・実機確認
