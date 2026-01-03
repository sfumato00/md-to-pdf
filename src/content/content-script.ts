// Content Script - Auto-detect Markdown on web pages

console.log('MD to PDF content script loaded');

// Helper to fetch text content
async function fetchText(url: string): Promise<string> {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Fetch failed');
    return await response.text();
  } catch (error) {
    console.error('Failed to fetch raw markdown:', error);
    return '';
  }
}

// Simple detection (will be enhanced in Phase 4)
async function detectMarkdown(): Promise<{ detected: boolean; content: string }> {
  const isGitHub = window.location.hostname.includes('github.com');
  const path = window.location.pathname;

  // Case 1: GitHub Blob View (viewing a file)
  if (isGitHub && path.includes('/blob/') && path.endsWith('.md')) {
    // Try to fetch raw content
    // Convert /blob/ to /raw/
    const rawUrl = window.location.href.replace('/blob/', '/raw/');
    const content = await fetchText(rawUrl);
    if (content) {
      return { detected: true, content };
    }
  }

  // Case 2: GitHub Raw View or Gist Raw
  if ((isGitHub && (path.includes('/raw/') || window.location.hostname === 'gist.githubusercontent.com')) || path.endsWith('.md')) {
    const pre = document.querySelector('pre');
    // If we are on a raw page, the body often just contains the text, or a pre tag
    const content = pre?.textContent || document.body.textContent || '';
    if (content) {
      return { detected: true, content };
    }
  }

  // Case 3: Rendered Markdown on GitHub (README on profile or repo root)
  // This is harder because we don't have the raw content easily.
  // For now, we fallback to innerText if we are on a repo root and see a readme.
  const githubMarkdown = document.querySelector('.markdown-body');
  if (githubMarkdown) {
    // If we are on the main repo page, we might want to try fetching README.md?
    // This is a "best effort" fallback for now. 
    // Ideally we would look for the file list, find README.md, and fetch it.
    
    // Attempt to find a "Raw" button if we are in a file view that wasn't caught by Case 1
    const rawButton = document.querySelector('a[data-testid="raw-button"]');
    if (rawButton && rawButton instanceof HTMLAnchorElement) {
       const content = await fetchText(rawButton.href);
       if (content) return { detected: true, content };
    }

    // Fallback: Return text content (will lose formatting, but better than nothing)
    // Using innerText preserves newlines better than textContent
    return {
      detected: true,
      content: (githubMarkdown as HTMLElement).innerText || ''
    };
  }

  // Case 4: Generic Raw .md file
  if (path.endsWith('.md')) {
     const rawContent = document.querySelector('pre');
     if (rawContent) {
       return {
         detected: true,
         content: rawContent.textContent || ''
       };
     }
      // If it's just text
      if (document.contentType === 'text/plain' || document.contentType === 'text/markdown') {
          return { detected: true, content: document.body.textContent || '' };
      }
  }

  return { detected: false, content: '' };
}

// Detect on page load
detectMarkdown().then(result => {
  if (result.detected) {
    chrome.runtime.sendMessage({
      type: 'MARKDOWN_DETECTED',
      payload: result
    });
  }
});

// Listen for requests from service worker
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'GET_MARKDOWN') {
    detectMarkdown().then(result => {
       sendResponse(result);
    });
    return true; // Keep channel open for async response
  }
  return false;
});
