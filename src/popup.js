'use strict';

(function () {
  const api = typeof browser !== 'undefined' ? browser : (typeof chrome !== 'undefined' ? chrome : null);
  const statusEl = document.getElementById('status');

  async function extractActiveChat() {
    if (!api || !api.tabs || !api.scripting) {
      throw new Error('Run inside Firefox extension popup.');
    }
    const tabs = await api.tabs.query({ active: true, currentWindow: true });
    const tab = tabs[0];
    const results = await api.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        const blocks = [...document.querySelectorAll('article, [data-message-author-role], .font-claude-message, main p, main pre')]
          .map((el) => ({
            role: (el.getAttribute('data-message-author-role') || '').includes('user') ? 'user' : 'assistant',
            content: (el.innerText || '').trim()
          }))
          .filter((x) => x.content.length > 0);
        return { title: document.title, url: location.href, messages: blocks.slice(0, 100) };
      }
    });
    return (results && results[0] && results[0].result) || { title: tab.title, url: tab.url, messages: [] };
  }

  function downloadFile(name, text, mime) {
    const blob = new Blob([text], { type: mime });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
  }

  document.getElementById('exportMdBtn').addEventListener('click', async () => {
    try {
      const data = await extractActiveChat();
      const md = Chat2MdConverter.toObsidianMarkdown(data);
      downloadFile('chat2md-export.md', md, 'text/markdown;charset=utf-8');
      statusEl.textContent = 'Exported ' + data.messages.length + ' blocks to Markdown.';
    } catch (e) {
      statusEl.textContent = 'Error: ' + e.message;
    }
  });

  document.getElementById('copyDigestBtn').addEventListener('click', async () => {
    try {
      const data = await extractActiveChat();
      const digest = Chat2MdConverter.toClaudeHandoffDigest(data);
      await navigator.clipboard.writeText(digest);
      statusEl.textContent = 'Copied CLAUDE.md handoff digest.';
    } catch (e) {
      statusEl.textContent = 'Error: ' + e.message;
    }
  });

  document.getElementById('exportJsonBtn').addEventListener('click', async () => {
    try {
      const data = await extractActiveChat();
      downloadFile('chat2md-export.json', JSON.stringify(data, null, 2), 'application/json');
      statusEl.textContent = 'Exported JSON archive.';
    } catch (e) {
      statusEl.textContent = 'Error: ' + e.message;
    }
  });
})();
