// Service Worker - Message orchestration and downloads
import { generatePDF, downloadPDF } from '../lib/pdf-generator';
import { type PDFGenerationOptions } from '../types';

console.log('MD to PDF service worker loaded');

// Listen for extension installation
chrome.runtime.onInstalled.addListener(() => {
  console.log('MD to PDF extension installed');

  // Create context menu
  chrome.contextMenus.create({
    id: 'convert-to-pdf',
    title: 'Convert Markdown to PDF',
    contexts: ['page'],
  });
});

// Handle messages from popup and content scripts
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log('Service worker received message:', message.type);

  if (message.type === 'MARKDOWN_DETECTED') {
    // Update badge when Markdown is detected
    if (sender.tab?.id) {
      chrome.action.setBadgeText({
        text: 'MD',
        tabId: sender.tab.id,
      });
      chrome.action.setBadgeBackgroundColor({
        color: '#4CAF50',
      });
    }
    sendResponse({ success: true });
  }

  if (message.type === 'CONVERT_MARKDOWN') {
    // Handle PDF generation request
    const { markdown, filename, theme, paperSize, marginSize, landscape } = message.payload;

    if (!markdown || !markdown.trim()) {
      sendResponse({ success: false, error: 'No Markdown content provided' });
      return true;
    }

    const options: PDFGenerationOptions = {
      markdown,
      filename: filename || 'document.pdf',
      theme: theme || 'github',
      paperSize: paperSize || 'letter',
      marginSize: marginSize || 'normal',
      landscape: landscape || false,
    };

    // Generate and download PDF
    generatePDF(options)
      .then((pdfBlob) => downloadPDF(pdfBlob, options.filename))
      .then((downloadId) => {
        sendResponse({
          success: true,
          downloadId,
          message: 'PDF generated and downloaded successfully',
        });
      })
      .catch((error) => {
        console.error('PDF generation failed:', error);
        sendResponse({
          success: false,
          error: error.message || 'Unknown error during PDF generation',
        });
      });

    return true; // Keep channel open for async response
  }

  if (message.type === 'GENERATE_PDF') {
    // This message is for the offscreen document, not the service worker
    // Don't handle it here - let it pass to the offscreen document
    return false; // Don't intercept, let offscreen document handle it
  }

  return false; // Changed from true to false to avoid consuming unhandled messages
});

// Handle context menu clicks
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === 'convert-to-pdf' && tab?.id) {
    // Request Markdown content from content script
    chrome.tabs.sendMessage(tab.id, { type: 'GET_MARKDOWN' }, (response) => {
      if (response?.content) {
        console.log('Received Markdown content from tab');

        // Determine filename from tab title or content
        let filename = 'page-content.pdf';
        if (tab.title) {
          const sanitizedTitle = tab.title.replace(/[<>:"/\\|?*]/g, '').trim();
          if (sanitizedTitle) {
            filename = `${sanitizedTitle}.pdf`;
          }
        }

        // Generate PDF from detected content
        const options: PDFGenerationOptions = {
          markdown: response.content,
          filename,
          theme: 'github',
        };

        generatePDF(options)
          .then((pdfBlob) => downloadPDF(pdfBlob, options.filename))
          .then((downloadId) => {
            console.log('PDF downloaded, ID:', downloadId);
            // Show success notification (optional)
            chrome.notifications?.create({
              type: 'basic',
              iconUrl: 'icons/icon-48.png',
              title: 'MD to PDF',
              message: 'Markdown converted to PDF successfully!',
            });
          })
          .catch((error) => {
            console.error('PDF generation from context menu failed:', error);
          });
      }
    });
  }
});
