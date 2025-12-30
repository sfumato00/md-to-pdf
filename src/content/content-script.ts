// Content Script - Auto-detect Markdown on web pages

console.log('MD to PDF content script loaded');

// Simple detection (will be enhanced in Phase 4)
function detectMarkdown(): { detected: boolean; content: string } {
  // Check for GitHub
  const githubMarkdown = document.querySelector('.markdown-body');
  if (githubMarkdown) {
    return {
      detected: true,
      content: githubMarkdown.textContent || ''
    };
  }

  // Check for raw .md files
  if (window.location.pathname.endsWith('.md')) {
    const rawContent = document.querySelector('pre');
    if (rawContent) {
      return {
        detected: true,
        content: rawContent.textContent || ''
      };
    }
  }

  return { detected: false, content: '' };
}

// Detect on page load
const result = detectMarkdown();
if (result.detected) {
  chrome.runtime.sendMessage({
    type: 'MARKDOWN_DETECTED',
    payload: result
  });
}

// Listen for requests from service worker
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'GET_MARKDOWN') {
    const result = detectMarkdown();
    sendResponse(result);
  }
  return true;
});
