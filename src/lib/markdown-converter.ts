import { marked } from 'marked';
import DOMPurify from 'dompurify';
import hljs from 'highlight.js';
import { type ConversionOptions } from '../types';

/**
 * Configure marked with GitHub Flavored Markdown and syntax highlighting
 */
function configureMarked(enableCodeHighlight: boolean = true) {
  marked.setOptions({
    gfm: true, // GitHub Flavored Markdown
    breaks: true, // Convert \n to <br>
    pedantic: false,
    ...(enableCodeHighlight && {
      highlight: (code: string, lang: string) => {
        if (lang && hljs.getLanguage(lang)) {
          try {
            return hljs.highlight(code, { language: lang }).value;
          } catch (err) {
            console.error('Highlight.js error:', err);
          }
        }
        return code;
      },
    }),
  });
}

/**
 * Convert Markdown text to styled HTML
 *
 * @param markdown - The Markdown text to convert
 * @param options - Conversion options
 * @returns Styled HTML string
 */
export function convertMarkdownToHTML(
  markdown: string,
  options: ConversionOptions = {}
): string {
  const {
    theme = 'github',
    sanitize = true,
    enableCodeHighlight = true,
  } = options;

  // Configure marked
  configureMarked(enableCodeHighlight);

  // Convert Markdown to HTML
  const rawHTML = marked.parse(markdown) as string;

  // Sanitize HTML to prevent XSS attacks
  const cleanHTML = sanitize ? DOMPurify.sanitize(rawHTML) : rawHTML;

  // Wrap in a container div with theme class
  return `
    <div class="markdown-body theme-${theme}">
      ${cleanHTML}
    </div>
  `;
}

/**
 * Get the full HTML document for PDF generation
 * Includes CSS and the converted Markdown content
 */
export function getFullHTMLDocument(
  markdown: string,
  options: ConversionOptions = {}
): string {
  const content = convertMarkdownToHTML(markdown, options);
  const theme = options.theme || 'github';

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    /* Theme will be loaded via link tag in offscreen document */
    body {
      margin: 0;
      padding: 20px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
    }
  </style>
</head>
<body>
  ${content}
</body>
</html>
  `.trim();
}

/**
 * Extract a suitable title/filename from Markdown content
 * Looks for the first H1 header (# Title)
 */
export function extractTitleFromMarkdown(markdown: string): string | null {
  // Match first H1 header: start of line, optional whitespace, #, whitespace, capture text, end of line
  const titleMatch = markdown.match(/^#\s+(.+)$/m);
  
  if (titleMatch && titleMatch[1]) {
    // Return sanitized title (remove chars invalid in filenames)
    return titleMatch[1].trim().replace(/[<>:"/\\|?*]/g, '');
  }
  
  return null;
}
