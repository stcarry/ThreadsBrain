# ThreadsBrain PRD v0.1

Goal: turn scattered saved social posts into an organized personal knowledge archive. Phase 1 is free, local-first, publicly maintained. Phase 2 is optional cloud + subscription + mobile/web; local export remains free.

## Current baseline
Manual URL/title/body/author/category/tag capture, canonical URL deduplication, search/filter, text preview, delete, JSON backup/merge, five-language landing page, and a minimal Chrome extension launcher. Archive UI is English only at this stage. No AI, official data export parsing, background synchronization, remote content retrieval or media storage.

## Phase 1 acceptance gates
- Verify whether official account data export includes saved Threads URLs and metadata; document sample formats without committing private data.
- Design import adapters only for authorized user-provided data; no private endpoints, bypasses, or automated platform collection without authorization.
- Support editable categories/tags, safe rendering, recovery, and import preview.
- Add opt-in AI categorization and summaries via BYOK or local provider; make data transmission clear and never transmit without user action.
- Local archive UI translated to five languages; accessibility and browser testing.
- Test 1,000-item imports, duplicate handling, search and malformed inputs. Report measured results.

## Phase 2
Account, tenant isolation, cloud sync, mobile share extension/intents, cross-device editing, AI gateway, subscription entitlements, deletion/export, consent and privacy controls. Prices and usage limits are unvalidated hypotheses. Keep core schema and adapters independent from cloud.
