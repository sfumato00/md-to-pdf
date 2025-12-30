// Offscreen Document - PDF Generation using html2pdf.js
import { convertMarkdownToHTML } from '../lib/markdown-converter';
import { type ConversionOptions } from '../types';
import html2pdf from 'html2pdf.js';

console.log('Offscreen document loaded');

interface GeneratePDFMessage {
  type: 'GENERATE_PDF';
  payload: {
    markdown: string;
    conversionOptions?: ConversionOptions;
    paperSize?: 'letter' | 'a4';
    marginSize?: 'normal' | 'narrow' | 'wide';
    landscape?: boolean;
  };
}

// Listen for PDF generation requests
chrome.runtime.onMessage.addListener((message: GeneratePDFMessage, sender, sendResponse) => {
  console.log('[Offscreen] Received message:', message.type);

  if (message.type === 'GENERATE_PDF') {
    console.log('[Offscreen] Starting PDF generation...');

    const { markdown, conversionOptions, paperSize = 'letter', marginSize = 'normal', landscape = false } = message.payload;

    if (!markdown) {
      sendResponse({
        success: false,
        error: 'No Markdown content provided',
      });
      return true;
    }

    try {
      console.log('[Offscreen] Converting Markdown to HTML...');
      const html = convertMarkdownToHTML(markdown, conversionOptions);

      const contentDiv = document.getElementById('markdown-content');
      if (!contentDiv) {
        throw new Error('Content container not found');
      }

      console.log('[Offscreen] Injecting HTML into document...');
      contentDiv.innerHTML = html;

      // Configure html2pdf options
      const margins = {
        narrow: 0.25,
        normal: 0.4,
        wide: 0.75,
      };

      const format = paperSize === 'a4' ? 'a4' : 'letter';
      const margin = margins[marginSize];

      const opt = {
        margin: margin,
        filename: 'document.pdf',
        image: { type: 'jpeg' as const, quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: {
          unit: 'in' as const,
          format: format,
          orientation: (landscape ? 'landscape' : 'portrait') as 'landscape' | 'portrait'
        },
      };

      console.log('[Offscreen] Generating PDF with html2pdf.js...', opt);

      // Generate PDF and convert to base64
      html2pdf()
        .from(contentDiv)
        .set(opt)
        .outputPdf('datauristring')
        .then((pdfDataUri: string) => {
          // Extract base64 data from data URI
          const base64Data = pdfDataUri.split(',')[1];

          console.log('[Offscreen] PDF generated successfully. Size:', base64Data.length);
          sendResponse({
            success: true,
            pdfData: base64Data,
          });
        })
        .catch((error: Error) => {
          console.error('[Offscreen] PDF generation failed:', error);
          sendResponse({
            success: false,
            error: 'PDF generation failed: ' + error.message,
          });
        });

    } catch (error) {
      console.error('[Offscreen] Error during setup:', error);
      sendResponse({
        success: false,
        error: 'Setup failed: ' + (error as Error).message,
      });
    }

    return true; // Keep channel open for async response
  }

  return false;
});
