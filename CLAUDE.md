# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**md-to-pdf** is a Chromium Extension that converts Markdown content to PDF files. The project follows a freemium model with subscription and one-time purchase options, with plans to expand to mobile platforms.

## Project Status

This is a new project in the initialization phase. The extension has not yet been implemented.

## Architecture (Planned)

### Chromium Extension Structure

The extension will follow the Manifest V3 architecture:

- **manifest.json**: Extension configuration defining permissions, service workers, and content scripts
- **Service Worker**: Background script handling PDF generation logic and extension lifecycle
- **Content Scripts**: Injected into web pages to extract Markdown content
- **Popup UI**: User interface for configuring conversion options and triggering downloads
- **PDF Generation**: Core conversion logic transforming Markdown → HTML → PDF

### Key Technical Decisions

- **Manifest Version**: Use Manifest V3 (required for modern Chrome extensions)
- **PDF Generation**: Likely using browser's native print-to-PDF capabilities or a library like jsPDF/pdfmake
- **Markdown Parsing**: Consider marked.js, markdown-it, or similar libraries
- **Permissions Required**:
  - `activeTab` for accessing current page content
  - `downloads` for saving PDF files
  - Potentially `storage` for saving user preferences

## Development Commands

### Loading the Extension (Once Implemented)

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked" and select the project directory
4. The extension will appear in the extensions list

### Reloading After Changes

- Click the reload icon on the extension card in `chrome://extensions/`
- Or use the keyboard shortcut while on the extensions page

## Initial Setup Tasks

When implementing this extension, start with:

1. Create `manifest.json` with Manifest V3 structure
2. Set up basic popup UI for user interaction
3. Implement Markdown detection/extraction from web pages
4. Build PDF generation pipeline
5. Add configuration options (themes, page size, etc.)
6. Implement payment/licensing system for premium features

## Monetization Integration

The extension will include:
- Free tier with basic conversion
- Premium features locked behind payment
- Support for both subscription and one-time purchase models
- Payment processing will need integration with Chrome Web Store payment APIs or external service
