// Popup UI Logic
import { convertMarkdownToHTML, extractTitleFromMarkdown } from '../lib/markdown-converter';

const input = document.getElementById('markdown-input') as HTMLTextAreaElement;
const preview = document.getElementById('preview-content') as HTMLDivElement;
const generateBtn = document.getElementById('generate-pdf') as HTMLButtonElement;
const status = document.getElementById('status') as HTMLDivElement;

// Update Markdown preview with proper rendering
function updatePreview() {
  const markdown = input.value;

  if (!markdown.trim()) {
    preview.innerHTML = '<p style="color: #999; font-style: italic;">Preview will appear here...</p>';
    return;
  }

  try {
    const html = convertMarkdownToHTML(markdown, {
      theme: 'github',
      sanitize: true,
      enableCodeHighlight: true,
    });
    preview.innerHTML = html;
  } catch (error) {
    console.error('Preview error:', error);
    preview.innerHTML = '<p style="color: #d32f2f;">Error rendering preview</p>';
  }
}

// Debounced preview update
let debounceTimer: number;
input.addEventListener('input', () => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(updatePreview, 300) as unknown as number;
});

// Generate PDF button handler
generateBtn.addEventListener('click', () => {
  const markdown = input.value.trim();

  if (!markdown) {
    status.textContent = 'Please enter some Markdown content';
    status.className = 'status error';
    return;
  }

  generateBtn.disabled = true;
  generateBtn.textContent = 'Generating...';
  status.textContent = 'Processing...';
  status.className = 'status info';

  // Determine filename from content or default
  const title = extractTitleFromMarkdown(markdown);
  const filename = title ? `${title}.pdf` : 'document.pdf';

  // Send message to service worker
  chrome.runtime.sendMessage(
    {
      type: 'CONVERT_MARKDOWN',
      payload: {
        markdown,
        filename
      }
    },
    (response) => {
      generateBtn.disabled = false;
      generateBtn.textContent = 'Generate PDF';

      if (response?.success) {
        status.textContent = 'PDF downloaded successfully!';
        status.className = 'status success';
      } else {
        status.textContent = `Error: ${response?.error || 'Unknown error'}`;
        status.className = 'status error';
      }

      // Clear status after 3 seconds
      setTimeout(() => {
        status.textContent = '';
        status.className = 'status';
      }, 3000);
    }
  );
});

// Initialize preview on load
updatePreview();
