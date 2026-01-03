# MD to PDF Chrome Extension

A Chromium extension that allows users to easily convert and download Markdown content as high-quality PDF files. It supports real-time previews, GitHub-flavored Markdown, and direct conversion from GitHub repositories.

## Features

- **Live Preview:** Type Markdown and see the rendered HTML result instantly.
- **High-Fidelity PDF:** Generates PDFs using Chrome's native printing engine (via Debugger API) for pixel-perfect results.
- **GitHub Integration:** Auto-detects Markdown files on GitHub.
  - Right-click any GitHub page (blob view) to convert the raw Markdown to PDF.
- **GitHub Flavored Markdown:** Supports tables, task lists, strikethrough, and syntax highlighting.
- **Secure:** All conversion happens locally within your browser using Offscreen Documents. No data is sent to external servers.

## Installation

1.  Clone this repository.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Build the extension:
    ```bash
    npm run build
    ```
4.  Load into Chrome:
    -   Open `chrome://extensions/`.
    -   Enable **Developer mode** (top right).
    -   Click **Load unpacked**.
    -   Select the `dist` directory.

## Usage

### Popup Mode
1.  Click the extension icon in the toolbar.
2.  Paste or type your Markdown content into the editor.
3.  Verify the output in the live preview.
4.  Click **Generate PDF** to download.

### Context Menu (GitHub)
1.  Navigate to any Markdown file on GitHub (e.g., a `README.md` file view).
2.  Right-click anywhere on the page.
3.  Select **Convert Markdown to PDF**.
4.  The extension will fetch the raw Markdown and generate a PDF.

> **Note:** When generating a PDF, you may see a banner stating *"MD to PDF started debugging this browser"*. This is normal behavior as the extension uses the Chrome Debugger API to capture the print layout.

## Development

-   `npm run dev`: Watch for changes and rebuild.
-   `npm run build`: Production build.
-   `npm run test`: Run unit tests.
-   `npm run lint`: Lint code.
-   `npm run type-check`: Type check TypeScript.

## Architecture

-   **Manifest V3:** Fully compliant.
-   **Service Worker:** Orchestrates messages and downloads.
-   **Offscreen Document:** Handles Markdown-to-HTML conversion and renders the DOM.
-   **Debugger API:** captures the rendered Offscreen Document as a PDF stream.
-   **Libraries:** `marked` (parsing), `dompurify` (sanitization), `highlight.js` (syntax highlighting).

## License

ISC