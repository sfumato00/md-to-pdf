# Testing Checklist for MD to PDF Extension

## Implementation Notes

**PDF Generation**: Uses html2pdf.js library in an offscreen document
**Service Worker Compatibility**: Uses FileReader + data URIs (not URL.createObjectURL)
**No Debugger Permission Required**: Removed Chrome DevTools Protocol dependency

## Pre-Testing Setup

- [ ] Extension built successfully: `npm run build`
- [ ] No TypeScript errors: `npm run type-check`
- [ ] Extension loaded in Chrome at `chrome://extensions/`
- [ ] Developer mode enabled
- [ ] Extension reloaded after latest changes

## Basic Functionality Tests

### 1. Extension Installation
- [x] Extension appears in Chrome toolbar with blue "M" icon
- [x] No errors in Chrome extensions page
- [x] Extension can be pinned to toolbar

### 2. Popup UI
- [x] Click extension icon → popup opens
- [x] Popup displays correctly (600px wide, proper styling)
- [x] Text area is visible and editable
- [x] Preview section is visible
- [x] "Generate PDF" button is visible

### 3. Live Preview
- [x] Type in text area → preview updates after ~300ms
- [x] Preview shows "Preview will appear here..." when empty
- [ ] Preview renders Markdown correctly:
  - [x] Headings (h1, h2, h3)
  - [x] Bold text (**bold**)
  - [x] Italic text (*italic*)
  - [x] Lists (ordered and unordered)
  - [ ] Code blocks with syntax highlighting
  - [x] Inline code (`code`)

### 4. PDF Generation
- [x] Enter Markdown content
- [x] Click "Generate PDF"
- [x] Button shows "Generating..." during processing
- [x] Save dialog appears
- [x] PDF file downloads successfully
- [x] PDF opens and displays correctly
- [x] PDF contains all Markdown formatting

### 5. Error Handling
- [x] Click "Generate PDF" with empty input → shows error message
- [x] Error message appears in red status box
- [x] Error message clears after 3 seconds

## Advanced Tests

### 6. Service Worker
- [ ] Open `chrome://extensions/` → click "service worker" link
- [ ] Console shows "MD to PDF service worker loaded"
- [ ] No errors in service worker console
- [ ] Generate PDF and verify logs:
  - [ ] `[PDF Generator] Starting PDF generation...`
  - [ ] `[PDF Generator] Sending GENERATE_PDF message to offscreen...`
  - [ ] `[PDF Generator] PDF generated successfully`
  - [ ] `[Download PDF] Converting blob to base64...`
  - [ ] `[Download PDF] PDF download started, ID: X`
- [ ] Verify NO DevTools Protocol errors (e.g., "Page.printToPDF wasn't found")

### 7. Content Script (GitHub Detection)
- [x] Navigate to any GitHub repository README
- [ ] Extension badge shows "MD" on the icon
- [x] Right-click page → "Convert Markdown to PDF" appears
- [ ] Click context menu → PDF downloads
- [ ] PDF contains the GitHub README content

### 8. Offscreen Document
- [ ] Generate a PDF
- [ ] Right-click on extension in `chrome://extensions/` → Inspect views: "offscreen.html"
- [ ] Offscreen document console shows:
  - [ ] `Offscreen document loaded`
  - [ ] `[Offscreen] Received message: GENERATE_PDF`
  - [ ] `[Offscreen] Converting Markdown to HTML...`
  - [ ] `[Offscreen] Generating PDF with html2pdf.js...`
  - [ ] `[Offscreen] PDF generated successfully. Size: XXXXX`
- [ ] No errors in offscreen document console
- [ ] Verify html2pdf.js is being used (NOT Chrome DevTools Protocol)

### 9. Permissions
Check these permissions are requested (in manifest.json):
- [ ] activeTab
- [ ] offscreen
- [ ] downloads
- [ ] storage
- [ ] notifications
- [ ] contextMenus
- [ ] ~~debugger~~ (REMOVED - no longer needed with html2pdf.js)
- [ ] Host permissions for GitHub and Reddit

### 10. Notifications
- [ ] Use context menu to convert Markdown on GitHub
- [ ] Notification appears: "Markdown converted to PDF successfully!"

## Sample Test Content

Use the content from `TEST.md` to verify:
- [ ] All heading levels render correctly
- [ ] Bold and italic formatting preserved
- [ ] Lists (nested and flat) format properly
- [ ] Code blocks have syntax highlighting
- [ ] Tables render (if supported)
- [ ] Special characters display correctly

## Performance Tests

- [ ] Small document (<100 lines) → PDF generates in <2 seconds
- [ ] Medium document (100-500 lines) → PDF generates in <5 seconds
- [ ] Live preview updates smoothly without lag
- [ ] Extension doesn't slow down browser

## Known Limitations (OK if these don't work)

- ❓ Very large documents (>1000 lines) may be slow (html2pdf.js limitation)
- ❓ Some advanced Markdown features may not render perfectly
- ❓ Custom CSS themes not yet implemented (Phase 5)
- ❓ Settings don't persist yet (Phase 6)
- ❓ PDF file size may be larger than Chrome DevTools Protocol (html2pdf.js uses images)

## Recent Bug Fixes

✅ **Fixed**: DevTools Protocol error ("Page.printToPDF wasn't found")
  - **Solution**: Switched to html2pdf.js library

✅ **Fixed**: Service worker `URL.createObjectURL is not a function`
  - **Solution**: Use FileReader to convert Blob to data URI

✅ **Fixed**: Message routing conflict between service worker and offscreen document
  - **Solution**: Service worker now returns `false` for GENERATE_PDF messages

## Bug Reporting

If any test fails, note:
1. What you were testing
2. What you expected to happen
3. What actually happened
4. Any console errors
5. Browser and extension version
