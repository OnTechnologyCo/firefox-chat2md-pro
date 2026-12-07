# Chat2MD Pro (v1.0.0) — Firefox Extension & Live Converter

**100% Offline AI Chat Exporter for Firefox: Convert Claude, ChatGPT, Gemini & Perplexity threads into Obsidian YAML Markdown, Structured JSON, and compact `CLAUDE.md` Handoff Digests.**

- **Live Browser Converter:** https://ontechnologyco.github.io/firefox-chat2md-pro/
- **Download Firefox Package `.zip` (v1.0.0):** https://github.com/OnTechnologyCo/firefox-chat2md-pro/releases/tag/v1.0.0
- **LLM Documentation (`llms.txt`):** https://ontechnologyco.github.io/firefox-chat2md-pro/llms.txt

## Features
- **Zero Cloud Servers (`activeTab` only):** Private chats never leave your machine.
- **Obsidian-Ready YAML Frontmatter:** Auto-tags `source`, `title`, `url`, `exported_at`, `messages`, and `tags: [ai-chat, <platform>, chat2md]`.
- **Code Fence & Formatting Preservation:** Cleanly preserves Markdown code blocks.
- **1-Click `CLAUDE.md` Handoff Digest:** Compresses long threads into token-efficient goal & decision summaries for your next coding session.

## Run Unit Tests
```bash
node test/test_converter.js
```
