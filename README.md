# ◈ ThreadsBrain

**Save what matters. Find it again.**

Local-first, open-source social knowledge archive. Independent project; not affiliated with Meta or Threads.

[English](#english) · [한국어](#한국어) · [日本語](#日本語) · [简体中文](#简体中文) · [Español](#español)

## English
Capture links and text you provide, organize with categories and tags, search, preview and export your archive. No account or backend. This is an early manual-capture prototype; automatic Threads saved-post import and AI are planned, not implemented.

## 한국어
직접 제공한 SNS 링크와 본문을 저장하고 카테고리·태그·검색·미리보기·JSON 백업으로 관리합니다. 회원가입 및 백엔드가 없는 초기 로컬 프로토타입입니다. Threads 저장글 자동 수집과 AI 분류는 아직 미구현입니다.

## 日本語
自分で提供したSNSのリンクと本文を保存し、カテゴリ・タグ・検索・プレビュー・JSONバックアップで管理するローカル優先の初期プロトタイプです。Threadsの自動取り込みとAI分類は未実装です。

## 简体中文
保存您提供的社交媒体链接和正文，通过分类、标签、搜索、预览和 JSON 备份进行管理。无需账户的本地优先原型，尚未实现 Threads 自动导入及 AI 分类。

## Español
Guarda los enlaces y textos de redes sociales que aportes y organízalos mediante categorías, etiquetas, búsqueda, vistas previas y copias JSON. Prototipo local sin cuenta; la importación automática de Threads y la clasificación con IA aún no están disponibles.

## Run locally
Requires Python 3 for the server and Node.js 22 for tests/build. No npm dependencies.

```sh
npm test
npm run dev
```
Open http://localhost:8000/ for the multilingual landing page, or `/app.html` for the archive. Language-specific landing URLs: `?lang=ko`, `?lang=en`, `?lang=ja`, `?lang=zh`, `?lang=es`.

Chrome extension prototype: `npm run build:extension`, then open `chrome://extensions`, enable Developer mode and Load unpacked from `dist/extension`. Click its icon to open the local archive. Extension and website storage are separate; transfer with JSON backup. No automated capture or host permissions.

## GitHub Pages
After publishing a public repository, enable GitHub Pages using GitHub Actions in repository settings, then manually run the Deploy static site workflow. Static site contains no account or cloud backend. Browser storage is origin-specific; export backups before changing origins or clearing browser data.

## Roadmap
See [PRD](docs/PRD.md), [architecture](docs/ARCHITECTURE.md), and [roadmap](docs/ROADMAP.md). MIT is the proposed license; confirm copyright holder before publication. No credentials, real posts, or third-party source code are bundled.
