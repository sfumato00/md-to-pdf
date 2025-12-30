# Debugging Guide - "Generating..." Stuck Issue

## Where to Check for Errors

### 1. Popup Console (Most Important)
- Right-click the popup → "Inspect"
- Check the Console tab
- Look for errors in red

### 2. Service Worker Console
- Go to `chrome://extensions/`
- Find "MD to PDF"
- Click "service worker" (blue link)
- Check Console for errors

### 3. Offscreen Document Console
- Go to `chrome://extensions/`
- Click "Inspect views: offscreen.html" (if visible)
- Check Console for errors

## Common Issues & Solutions

### Issue: "chrome.printToPDF is not a function"
**Problem:** The printToPDF API might not be available in offscreen documents
**Solution:** Need to check Chrome version and API availability

### Issue: "Could not establish connection"
**Problem:** Message passing between popup/service worker/offscreen failed
**Solution:** Check if service worker is running

### Issue: "Permission denied"
**Problem:** Missing permission for offscreen or downloads
**Solution:** Check manifest.json permissions

### Issue: No errors, just hangs
**Problem:** Promise not resolving/rejecting properly
**Solution:** Add more logging to track execution

## What to Report Back

Please copy/paste:
1. ❌ Any RED errors from popup console
2. ❌ Any RED errors from service worker console
3. ❌ Any RED errors from offscreen console
4. ℹ️ Your Chrome version: `chrome://version/`
5. ℹ️ Last console.log message you see before it hangs
