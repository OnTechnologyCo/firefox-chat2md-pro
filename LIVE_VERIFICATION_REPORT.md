# Live Verification Report — Firefox AMO Extensions (`firefox-amo-browser-extensions`, Cycle 29)

- **Verified At:** 2026-12-07 17:30 KST (AgentCLIHub Built-in Browser + Mozilla AMO Official API v5 `addons.mozilla.org/api/v5/addons/search/`)
- **Domain:** `firefox-amo-browser-extensions` (Brand-new unexplored domain)
- **Cost:** $0 (Firefox AMO developer registration & automated review are $0)

## 1. Live Firefox AMO Competition & Rating Gap Matrix

| Search Query | Total Add-ons | Top Results (Daily Active Users & Rating) | Opportunity Verdict |
| --- | ---: | --- | --- |
| **`claude export`** | 455 | `claude-exporter` (**2,528 DAU, 3.64★**) · `claude-chat-exporter` (**1,286 DAU, 3.77★**) · `claude-to-pdf` (163 DAU, **3.16★**) | **HIGH DEMAND + LOW RATINGS (3.1–3.7★)** — Clear quality gap! |
| `wcag 2.2` | 410 | `wcag-contrast-checker` (4,489 DAU, 4.11★) · `ainspector-wcag` (1,188 DAU, 5.0★) | High demand, strong 5★ incumbent |
| `mcp` | 863 | `browser-control-mcp` (1,994 DAU, 5.0★) | Crowded, 5★ incumbents |
| `json-ld schema` | 130 | `json-ld-schema-extractor` (400 DAU, 5.0★) | Moderate demand, 5★ incumbent |
| `llms.txt` | 73 | `geo-checker` (13 DAU) · `llms-txt-compliance-inspector` (3 DAU) | Low current search volume |

## 2. Selected Product — **Chat2MD Pro (Obsidian & CLAUDE.md Exporter for Firefox)**
- **Why It Wins:** Top Firefox AI chat exporters suffer 3.1–3.7★ ratings due to broken code blocks, mangled tables, single-platform lock-in, and missing Obsidian YAML frontmatter.
- **Core Features (100% Offline, `activeTab` only — zero cloud servers):**
  1. **Multi-Platform Clean Markdown:** Converts Claude, ChatGPT, Gemini, and Perplexity conversations into pristine Markdown preserving language-tagged code fences, lists, and headings.
  2. **Obsidian-Ready YAML Frontmatter:** Auto-tags `source`, `title`, `exported_at`, `message_count`, and `tags: [ai-chat, obsidian]`.
  3. **`CLAUDE.md` Handoff Digest:** Condenses a long chat into a compact, token-efficient context handoff summary ready to paste into a new Claude Code / Cursor session.
- **Monetization:** Freemium (Free clean Markdown copy/download; Pro `$15` lifetime / `$4/mo` offline key for Obsidian YAML templates, JSON archive, and `CLAUDE.md` Handoff Digest).
- **Next Step (Cycle 30 — Even):** Package installable Firefox `.xpi`/`.zip`, build interactive GitHub Pages live Chat-to-Markdown & Obsidian converter (`OnTechnologyCo/firefox-chat2md-pro`), and publish GitHub Release `v1.0.0`!
