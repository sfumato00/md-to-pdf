# Project Context: md-to-pdf

## Overview
**md-to-pdf** is a project to build a Chromium Extension that allows users to easily download Markdown content as high-quality PDF files. The extension will likely parse Markdown on the current page or from user input and render it into a downloadable PDF format.

## Product Goals & Monetization
The project aims to be a sustainable product with the following monetization strategies:
- **Freemium Model:** Core functionality might be free, with advanced features (e.g., custom themes, batch processing) locked behind a paywall.
- **Payment Options:** Support for:
    - **Subscription:** Recurring revenue model.
    - **One-time Buyout:** Lifetime access option.

## Future Roadmap & Expansion
- **Mobile Ecosystem:** Port the core conversion logic to mobile platforms (iOS and Android) to capture a broader user base and open additional revenue streams on the App Store and Google Play Store.

## Directory Overview
- **Current Contents**: The directory currently contains only this `GEMINI.md` file.
- **Project Type**: Non-Code Project (Empty / Initialization Phase).

## Recommended Next Steps
To initialize this as a Chromium extension, the following files and structure are typically required:

1.  **`manifest.json`**: The entry point for the extension, defining permissions, version, and capabilities.
2.  **`src/`**: A directory to hold the extension's logic (e.g., background scripts, content scripts, popup UI, PDF generation logic).
3.  **`assets/`** or **`icons/`**: To store extension icons and other static resources.
4.  **`README.md`**: Documentation for users and developers.

## Building and Running (Future)
Once initialized, the project will likely require:
- **Loading the Extension**:
    1.  Open Chrome and navigate to `chrome://extensions/`.
    2.  Enable "Developer mode".
    3.  Click "Load unpacked" and select this directory.