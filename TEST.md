# MD to PDF Extension - Test Document

## Test this in your extension!

This document is designed to test all the features of the MD to PDF extension.

**Implementation**: This extension uses html2pdf.js with an offscreen document to generate PDFs from Markdown content.

## Formatting Tests

### Bold and Italic
This is **bold text** and this is *italic text*. You can also combine them: ***bold and italic***.

### Lists

#### Unordered List
- First item
- Second item
  - Nested item 1
  - Nested item 2
- Third item

#### Ordered List
1. First step
2. Second step
3. Third step

### Code Blocks

Inline code: `const greeting = "Hello, World!";`

JavaScript block:
```javascript
// Current implementation uses html2pdf.js
async function generatePDF(markdown) {
  const html = convertMarkdownToHTML(markdown);
  const pdf = await html2pdf().from(html).outputPdf('blob');
  return pdf;
}
```

Python block:
```python
def greet(name):
    return f"Hello, {name}!"

print(greet("World"))
```

### Blockquotes

> This is a blockquote.
> It can span multiple lines.

### Links

[Visit GitHub](https://github.com)

### Tables

| Feature | Status | Priority |
|---------|--------|----------|
| PDF Generation | ✅ Done | High |
| Live Preview | ✅ Done | High |
| Themes | 🔜 Pending | Medium |

### Horizontal Rule

---

## Special Characters

- Em dash: —
- En dash: –
- Ellipsis: …
- Copyright: ©
- Trademark: ™

## Emoji Support

🎉 🚀 ✨ 📝 🔥

## Test Instructions

1. Copy this entire document
2. Open the MD to PDF extension popup
3. Paste this content
4. Check the live preview
5. Click "Generate PDF"
6. Wait for offscreen document to process (check console logs)
7. Save dialog should appear
8. Verify the PDF looks correct

## Expected Results

✅ All formatting should be preserved
✅ Code blocks should have syntax highlighting
✅ Lists should be properly nested
✅ Links should be rendered (not clickable in PDF)
✅ Tables should be formatted
✅ PDF generated using html2pdf.js (not Chrome DevTools Protocol)

## Console Logs to Verify

When generating a PDF, you should see:
1. `[PDF Generator] Starting PDF generation...`
2. `[PDF Generator] Sending GENERATE_PDF message to offscreen...`
3. `[Offscreen] Received message: GENERATE_PDF`
4. `[Offscreen] Generating PDF with html2pdf.js...`
5. `[Download PDF] Converting blob to base64...`
6. `[Download PDF] PDF download started, ID: X`
