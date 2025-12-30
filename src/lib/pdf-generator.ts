import { type ConversionOptions, type PDFGenerationOptions } from '../types';

/**
 * Ensure offscreen document exists
 * Chrome only allows one offscreen document at a time
 */
async function ensureOffscreenDocument(): Promise<void> {
  console.log('[PDF Generator] Checking for offscreen document...');

  try {
    // Check if offscreen document already exists
    const existingContexts = await chrome.runtime.getContexts({
      contextTypes: ['OFFSCREEN_DOCUMENT' as chrome.runtime.ContextType],
    });

    if (existingContexts.length > 0) {
      console.log('[PDF Generator] Offscreen document already exists');
      return;
    }

    // Create offscreen document
    console.log('[PDF Generator] Creating offscreen document...');
    await chrome.offscreen.createDocument({
      url: 'src/offscreen/offscreen.html',
      reasons: ['DOM_PARSER' as chrome.offscreen.Reason],
      justification: 'Generate PDF from Markdown content',
    });

    console.log('[PDF Generator] Offscreen document created successfully');
  } catch (error) {
    console.error('[PDF Generator] Error with offscreen document:', error);
    throw new Error(`Failed to create offscreen document: ${error}`);
  }
}


/**
 * Generate PDF from Markdown content using html2pdf.js
 *
 * @param options - PDF generation options
 * @returns PDF as Blob
 */
export async function generatePDF(options: PDFGenerationOptions): Promise<Blob> {
  const {
    markdown,
    theme = 'github',
    paperSize = 'letter',
    marginSize = 'normal',
    landscape = false,
  } = options;

  console.log('[PDF Generator] Starting PDF generation...');
  console.log('[PDF Generator] Options:', { theme, paperSize, marginSize, landscape });

  try {
    // 1. Ensure offscreen document exists
    await ensureOffscreenDocument();

    // 2. Prepare conversion options
    const conversionOptions: ConversionOptions = {
      theme,
      sanitize: true,
      enableCodeHighlight: true,
    };

    // 3. Send request to offscreen document to generate PDF
    console.log('[PDF Generator] Sending GENERATE_PDF message to offscreen...');
    const response = await new Promise<{ success: boolean; pdfData?: string; error?: string }>((resolve, reject) => {
      chrome.runtime.sendMessage(
        {
          type: 'GENERATE_PDF',
          payload: {
            markdown,
            conversionOptions,
            paperSize,
            marginSize,
            landscape,
          },
        },
        (response) => {
          if (chrome.runtime.lastError) {
            reject(new Error(chrome.runtime.lastError.message));
          } else {
            resolve(response);
          }
        }
      );
    });

    if (!response.success || !response.pdfData) {
      throw new Error(response.error || 'Failed to generate PDF in offscreen document');
    }

    console.log('[PDF Generator] PDF generated successfully. Data length:', response.pdfData.length);

    // 4. Convert Base64 to Blob
    const binaryString = atob(response.pdfData);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }

    const pdfBlob = new Blob([bytes], { type: 'application/pdf' });
    console.log('[PDF Generator] Blob created, size:', pdfBlob.size);

    return pdfBlob;

  } catch (error) {
    console.error('[PDF Generator] Exception during PDF generation:', error);
    throw error;
  }
}

/**
 * Download PDF blob as a file
 * Uses data URI instead of object URL for service worker compatibility
 *
 * @param blob - PDF blob to download
 * @param filename - Filename for the download
 */
export async function downloadPDF(blob: Blob, filename: string = 'document.pdf'): Promise<number> {
  console.log('[Download PDF] Converting blob to base64...');

  // Convert Blob to base64 data URI (service workers don't support URL.createObjectURL)
  const base64Data = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to convert blob to data URI'));
      }
    };
    reader.onerror = () => reject(new Error('FileReader error'));
    reader.readAsDataURL(blob);
  });

  console.log('[Download PDF] Base64 data URI created, length:', base64Data.length);

  // Ensure filename has .pdf extension
  const pdfFilename = filename.endsWith('.pdf') ? filename : `${filename}.pdf`;

  return new Promise((resolve, reject) => {
    chrome.downloads.download(
      {
        url: base64Data,
        filename: pdfFilename,
        saveAs: true, // Show save dialog
      },
      (downloadId) => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message));
        } else {
          console.log('[Download PDF] PDF download started, ID:', downloadId);
          resolve(downloadId);
        }
      }
    );
  });
}
