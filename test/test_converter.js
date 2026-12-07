'use strict';

const assert = require('assert');
const conv = require('../src/converter');

assert.strictEqual(conv.detectPlatform('https://claude.ai/chat/123'), 'claude');
assert.strictEqual(conv.detectPlatform('https://chatgpt.com/c/abc'), 'chatgpt');
assert.strictEqual(conv.detectPlatform('https://gemini.google.com/app'), 'gemini');

const sample = {
  title: 'Build "Zero-Dep" CLI',
  url: 'https://claude.ai/chat/123',
  exportedAt: '2026-12-07T08:30:00Z',
  messages: [
    { role: 'user', content: 'Write a Node script to validate JSON.' },
    { role: 'assistant', content: '```js\nJSON.parse(input);\n```' }
  ]
};

const md = conv.toObsidianMarkdown(sample);
assert.ok(md.includes('source: "claude"'));
assert.ok(md.includes('tags: [ai-chat, claude, chat2md]'));
assert.ok(md.includes('```js\nJSON.parse(input);\n```'));

const digest = conv.toClaudeHandoffDigest(sample);
assert.ok(digest.includes('# CLAUDE.md — Session Handoff Digest'));
assert.ok(digest.includes('Write a Node script to validate JSON.'));

console.log('CHAT2MD_TESTS_PASSED:', JSON.stringify({ mdLen: md.length, digestLen: digest.length }));
