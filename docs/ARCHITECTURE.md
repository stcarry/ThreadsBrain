# Architecture

Initial executable baseline is dependency-free ES modules to avoid unverified build dependencies. `site/core.mjs` is platform-independent; `site/app.mjs` handles local persistence and UI; `site/i18n.mjs` holds landing copy. Chrome MV3 wrapper has no host permissions. Migrate production UI to React/TypeScript and extension tooling to WXT after the capture PoC if warranted.

Schema v1: canonical URL as ID, source, title, body, author, category, tags, createdAt. Backup envelope contains schemaVersion and posts. No remote fetch. localStorage is prototype-only, origin-scoped, not encrypted or suitable for large media; migrate to IndexedDB with versioned migration and storage adapter. Never claim local storage is guaranteed permanent.

Phase 2: PostgreSQL/Supabase with account-scoped records and RLS; separate cloud sync, auth, billing, AI modules; mobile Flutter or shared TypeScript stack to be selected. Add source platform IDs, separate user metadata, versioning, deletion tombstones, and conflict resolution before sync. No secret key in a public client/repository. Any future BYOK design must explicitly disclose local secret handling and provider transfer.
