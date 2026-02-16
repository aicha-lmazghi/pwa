# Testing Offline Features in Your PWA

## 🧪 How to Test Offline Functionality

### Method 1: Chrome DevTools (Easiest)

#### Step 1: Open DevTools
1. Open your app in Chrome
2. Press `F12` or `Ctrl+Shift+I` (Windows/Linux) or `Cmd+Option+I` (Mac)
3. Go to the **Network** tab

#### Step 2: Simulate Offline Mode
1. In the Network tab, find the dropdown that says "No throttling"
2. Click it and select **"Offline"**
3. Or use the toggle: Look for a network icon/button and click to toggle offline

#### Step 3: Test Your App
- Try navigating the app
- Check if cached pages load
- Try using features that should work offline

#### Step 4: Go Back Online
- Change the dropdown back to "No throttling" or toggle offline mode off

---

### Method 2: Application Tab (Service Worker Status)

#### Step 1: Open Application Tab
1. Open Chrome DevTools
2. Click **"Application"** tab
3. In the left sidebar, click **"Service Workers"**

#### Step 2: Check Service Worker Status
- You should see your service worker listed
- Status should be **"activated and is running"**
- Check "Offline" checkbox to simulate offline mode

#### Step 3: View Cached Resources
1. In Application tab, click **"Cache Storage"**
2. You should see cached resources listed
3. Click on cache names to see what's stored

---

### Method 3: Disconnect Network (Real Test)

#### On Desktop:
1. Disconnect WiFi/Ethernet
2. Or disable network adapter in system settings
3. Refresh the page
4. Test app functionality

#### On Mobile:
1. Enable Airplane Mode
2. Or disable WiFi/Mobile data
3. Open the app
4. Test functionality

---

## ✅ What Should Work Offline

### Currently Cached (Based on Your Config):

1. **Static Assets**:
   - HTML files
   - CSS files
   - JavaScript files
   - Images (icons, etc.)
   - Fonts (if cached)

2. **App Structure**:
   - Main app shell
   - Navigation
   - UI components

### What Won't Work Offline:

1. **Camera/Video Recording**:
   - Requires active camera/microphone
   - Can't capture new photos/videos offline
   - But you can view previously captured items if cached

2. **Location Services**:
   - Requires GPS/network for location
   - Won't work offline

3. **Image Upload**:
   - Can't upload to server offline
   - But can select/view images from device

4. **Network Requests**:
   - Any API calls will fail
   - External resources won't load

---

## 🔍 Testing Checklist

### Test 1: Basic Offline Access
- [ ] Open app while online
- [ ] Go offline (using DevTools)
- [ ] Refresh page
- [ ] App should still load (from cache)

### Test 2: Navigation Offline
- [ ] Go offline
- [ ] Click between tabs (Upload, Camera, Video, Location)
- [ ] UI should work, but features requiring network won't

### Test 3: Service Worker Cache
- [ ] Open DevTools → Application → Cache Storage
- [ ] Verify resources are cached
- [ ] Check cache names and contents

### Test 4: Offline Indicator
- [ ] Check if app shows offline status
- [ ] Verify error messages for features that need network

---

## 🛠️ Enhanced Offline Testing

### Add Offline Detection

You can add an offline indicator to your app:

```javascript
// In App.jsx or main component
useEffect(() => {
  const handleOnline = () => {
    console.log('App is online')
  }
  
  const handleOffline = () => {
    console.log('App is offline')
    // Show offline message to user
  }
  
  window.addEventListener('online', handleOnline)
  window.addEventListener('offline', handleOffline)
  
  return () => {
    window.removeEventListener('online', handleOnline)
    window.removeEventListener('offline', handleOffline)
  }
}, [])
```

### Check Service Worker Cache

In Chrome DevTools Console:
```javascript
// Check if service worker is active
navigator.serviceWorker.getRegistration().then(reg => {
  console.log('SW registered:', reg)
  console.log('SW state:', reg.active?.state)
})

// Check cache
caches.keys().then(keys => {
  console.log('Cache names:', keys)
  keys.forEach(key => {
    caches.open(key).then(cache => {
      cache.keys().then(requests => {
        console.log(`Cache "${key}" has ${requests.length} items`)
      })
    })
  })
})
```

---

## 📱 Testing on Mobile

### Android Chrome:
1. Open app while online
2. Enable Airplane Mode
3. Close and reopen app
4. App should load from cache

### iOS Safari:
1. Open app while online
2. Enable Airplane Mode
3. Close and reopen app
4. Test offline functionality

---

## 🐛 Troubleshooting

### Issue: App doesn't load offline

**Check:**
1. Service worker is registered
2. Resources are cached
3. Service worker is active (not waiting)

**Solution:**
- Open DevTools → Application → Service Workers
- Check for errors
- Unregister and re-register service worker
- Reload page while online first

### Issue: Some resources not cached

**Check:**
1. Cache Storage in DevTools
2. Service worker configuration
3. Network requests in Network tab

**Solution:**
- Verify `globPatterns` in vite.config.js
- Check if resources are being requested
- Ensure service worker is caching correctly

### Issue: Service worker not updating

**Solution:**
- Unregister service worker in DevTools
- Check "Update on reload" checkbox
- Reload page

---

## 🎯 Quick Test Steps

1. **Open app** in Chrome
2. **Open DevTools** (F12)
3. **Application tab** → Verify service worker is active
4. **Network tab** → Set to "Offline"
5. **Refresh page** → Should load from cache
6. **Navigate app** → UI should work
7. **Test features** → Some will work, some won't (as expected)

---

## 📊 Expected Behavior

### ✅ Works Offline:
- App shell loads
- Navigation works
- UI components render
- Previously cached images
- Styled components

### ❌ Doesn't Work Offline:
- Camera capture (needs device access)
- Video recording (needs device access)
- Location services (needs GPS/network)
- Uploading to server
- New network requests

---

## 💡 Tips

1. **Always test online first** - Ensure service worker caches resources
2. **Check cache before going offline** - Verify resources are stored
3. **Use DevTools Network tab** - See what's cached vs. requested
4. **Test on real device** - Mobile behavior may differ
5. **Clear cache if needed** - Application → Clear storage

---

## 🔧 Advanced: View Cached Data

In Chrome DevTools Console:
```javascript
// List all caches
caches.keys().then(console.log)

// View specific cache contents
caches.open('vite-pwa-cache-v1').then(cache => {
  cache.keys().then(keys => {
    keys.forEach(key => console.log(key.url))
  })
})
```

This helps you verify what's actually cached!
