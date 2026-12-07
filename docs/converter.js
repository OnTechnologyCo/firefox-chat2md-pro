(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.Chat2MdConverter = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function yamlSafe(v) {
    return String(v == null ? '' : v).replace(/[\r\n]+/g, ' ').replace(/"/g, '\\"').trim().slice(0, 160);
  }

  function detectPlatform(url) {
    const u = String(url || '').toLowerCase();
    if (u.includes('claude.ai')) return 'claude';
    if (u.includes('chatgpt.com') || u.includes('chat.openai.com')) return 'chatgpt';
    if (u.includes('gemini.google.com')) return 'gemini';
    if (u.includes('perplexity.ai')) return 'perplexity';
    return 'web';
  }

  function normalizeMessages(rawMessages) {
    return (Array.isArray(rawMessages) ? rawMessages : [])
      .map(function (m, idx) {
        const role = String(m && m.role || (idx % 2 === 0 ? 'user' : 'assistant')).toLowerCase();
        const content = String(m && m.content || '').replace(/\r\n/g, '\n').trim();
        return { role: role === 'user' ? 'User' : 'Assistant', content };
      })
      .filter(function (m) { return m.content.length > 0; });
  }

  function toObsidianMarkdown(payload) {
    const p = payload || {};
    const title = yamlSafe(p.title || 'AI Conversation Export');
    const url = yamlSafe(p.url || '');
    const platform = detectPlatform(url);
    const exportedAt = yamlSafe(p.exportedAt || new Date().toISOString());
    const messages = normalizeMessages(p.messages);

    const lines = [];
    if (p.includeFrontmatter !== false) {
      lines.push(
        '---',
        'title: "' + title + '"',
        'source: "' + platform + '"',
        'url: "' + url + '"',
        'exported_at: "' + exportedAt + '"',
        'messages: ' + messages.length,
        'tags: [ai-chat, ' + platform + ', chat2md]',
        '---',
        ''
      );
    }

    lines.push('# ' + title, '');
    messages.forEach(function (m, i) {
      lines.push('## ' + (i + 1) + '. ' + m.role, '', m.content, '');
    });
    return lines.join('\n').trim() + '\n';
  }

  function toClaudeHandoffDigest(payload) {
    const p = payload || {};
    const title = yamlSafe(p.title || 'Session Handoff');
    const platform = detectPlatform(p.url);
    const messages = normalizeMessages(p.messages);
    const userGoals = messages.filter(function (m) { return m.role === 'User'; }).slice(0, 5);
    const lastAssistant = messages.filter(function (m) { return m.role === 'Assistant'; }).slice(-2);

    const lines = [
      '# CLAUDE.md — Session Handoff Digest',
      '',
      '- **Origin:** ' + platform + ' (' + title + ')',
      '- **Total Turns:** ' + messages.length,
      '',
      '## Key User Goals'
    ];
    userGoals.forEach(function (u, i) {
      lines.push((i + 1) + '. ' + u.content.replace(/\s+/g, ' ').slice(0, 220));
    });
    lines.push('', '## Latest Decisions & Outputs');
    lastAssistant.forEach(function (a, i) {
      lines.push((i + 1) + '. ' + a.content.replace(/\s+/g, ' ').slice(0, 320));
    });
    return lines.join('\n') + '\n';
  }

  return {
    detectPlatform,
    normalizeMessages,
    toObsidianMarkdown,
    toClaudeHandoffDigest
  };
}));
