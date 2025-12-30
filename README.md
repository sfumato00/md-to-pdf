# MD to PDF - Chrome Extension

Convert Markdown content to high-quality PDF files directly from your browser.

## Features (Planned)

- 📝 Convert Markdown to PDF with one click
- 🎨 Multiple themes (GitHub, Minimal, etc.)
- 🔍 Auto-detect Markdown on GitHub, Reddit, and more
- ✨ Live preview as you type
- ⚙️ Customizable settings (paper size, margins, etc.)

## Development Status

This project is currently in active development. See the implementation plan for details.

## Development

### Prerequisites

- Node.js 18+ and npm
- Google Chrome browser

### Setup

```bash
# Install dependencies
npm install

# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Run tests
npm test

# Lint code
npm run lint

# Type check
npm run type-check
```

### Loading the Extension

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked"
4. Select the `dist/` folder from this project
5. The extension will appear in your extensions list

### Development Workflow

- The extension auto-reloads when you make changes (via @crxjs/vite-plugin)
- For service worker changes, you may need to manually reload the extension
- Use Chrome DevTools to debug (right-click popup → Inspect)

## Project Structure

```
src/
├── background/       # Service worker
├── content/          # Content scripts for auto-detection
├── popup/            # Extension popup UI
├── offscreen/        # Offscreen document for PDF generation
├── lib/              # Shared utilities
└── manifest.json     # Extension configuration
```

## Tech Stack

- **TypeScript** - Type-safe development
- **Vite** - Fast build tool with HMR
- **marked.js** - Markdown parsing
- **Chrome APIs** - printToPDF, offscreen, downloads, storage

## License

ISC
