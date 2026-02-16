# Safari PWA Troubleshooting Guide

## Common Safari Issues

### Issue: App worked yesterday but not today

This is often caused by Safari's cache or service worker issues.

## Quick Fixes

### 1. Clear Safari Cache and Service Workers

**On iOS (iPhone/iPad):**
1. Settings → Safari
2. Clear History and Website Data
3. Restart Safari

**On macOS:**
1. Safari → Preferences → Advanced
2. Enable "Show Develop menu"
3. Develop → Empty Caches
4. Develop → Service Workers → Unregister all

### 2. Re-register Service Worker

1. Open Safari
2. Visit your site
3. Open Developer Tools (if on Mac)
4. Application tab → Service Workers
5. Unregister existing service workers
6. Reload the page

### 3. Re-add to Home Screen

1. Remove the old app from home screen
2. Open Safari
3. Visit the site
4. Share → Add to Home Screen
5. Add again

### 4. Check Safari Settings

**iOS:**
- Settings → Safari → Advanced → Website Data
- Find your site and clear its data

**macOS:**
- Safari → Preferences → Websites
- Check permissions for your site

## Technical Checks

### Verify Service Worker is Running

1. Open Safari Developer Tools
2. Application → Service Workers
3. Check if service worker is registered and active

### Verify Manifest is Loading

1. Open Safari Developer Tools
2. Application → Manifest
3. Check if manifest is detected

### Check Console for Errors

1. Open Safari Developer Tools
2. Console tab
3. Look for errors related to:
   - Service worker registration
   - Manifest loading
   - Cache issues

## Safari-Specific Issues

### Service Worker Cache
Safari can be aggressive with cache. Try:
- Hard refresh (Cmd+Shift+R on Mac)
- Clear website data
- Unregister service worker

### HTTPS Certificate
If using ngrok, certificate changes can break the app:
- Check ngrok URL is still valid
- Verify HTTPS is working
- Try accessing the site in regular Safari first

### PWA Installation
Safari on iOS requires:
- Site added from Safari (not other browsers)
- HTTPS connection
- Valid manifest
- Service worker registered

## Prevention

1. **Regular Updates**: Keep Safari updated
2. **Clear Cache Periodically**: Safari's cache can cause issues
3. **Test in Regular Safari First**: Before using PWA, test in browser
4. **Monitor Service Workers**: Check they're registering correctly
