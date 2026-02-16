# PWA Requirements - Complete Guide

## 📋 What You Need to Apply PWA in a Project

### 1. **Web App Manifest** (Required)

A JSON file that describes your app to the browser.

#### Required Fields:
```json
{
  "name": "Your App Name",
  "short_name": "ShortName",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#000000",
  "icons": [
    {
      "src": "/icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512x512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

#### Key Properties:
- **name**: Full app name
- **short_name**: Short name for home screen
- **start_url**: Where app starts when launched
- **display**: `"standalone"` (no browser UI), `"fullscreen"`, or `"browser"`
- **icons**: At least 192x192 and 512x512 PNG icons
- **theme_color**: Browser UI color
- **background_color**: Splash screen color

#### Link in HTML:
```html
<link rel="manifest" href="/manifest.webmanifest" />
```

---

### 2. **Service Worker** (Required)

A JavaScript file that runs in the background, enabling offline functionality.

#### Functions:
- Cache resources for offline use
- Handle network requests
- Enable push notifications
- Background sync

#### Registration:
```javascript
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js')
    .then(registration => {
      console.log('SW registered:', registration)
    })
    .catch(error => {
      console.log('SW registration failed:', error)
    })
}
```

#### Basic Service Worker:
```javascript
// sw.js
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('v1').then((cache) => {
      return cache.addAll([
        '/',
        '/index.html',
        '/styles.css',
        '/app.js'
      ])
    })
  )
})

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request)
    })
  )
})
```

---

### 3. **HTTPS** (Required for Production)

PWAs **must** be served over HTTPS (except `localhost` for development).

#### Why:
- Security requirement for service workers
- Required for camera, microphone, location APIs
- User trust and data protection

#### Options:
- **Development**: `localhost` works
- **Production**: 
  - Deploy to hosting with HTTPS (Vercel, Netlify, Firebase)
  - Use ngrok for testing
  - Get SSL certificate

---

### 4. **Icons** (Required)

You need app icons in multiple sizes.

#### Required Sizes:
- **192x192 pixels** (minimum)
- **512x512 pixels** (recommended)
- **Apple Touch Icon**: 180x180 (for iOS)

#### Formats:
- PNG format
- Transparent background (optional)
- Square images

#### Purpose Types:
- `"any"`: Any context
- `"maskable"`: Android adaptive icons

---

### 5. **Meta Tags** (Recommended)

HTML meta tags for better mobile experience.

#### Essential Tags:
```html
<!-- Viewport -->
<meta name="viewport" content="width=device-width, initial-scale=1.0" />

<!-- Theme Color -->
<meta name="theme-color" content="#667eea" />

<!-- Apple iOS -->
<meta name="apple-mobile-web-app-capable" content="yes" />
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
<meta name="apple-mobile-web-app-title" content="AppName" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />

<!-- Microsoft -->
<meta name="msapplication-TileColor" content="#667eea" />
```

---

### 6. **Responsive Design** (Recommended)

Your app should work on all screen sizes.

#### Key Points:
- Mobile-first design
- Touch-friendly buttons (min 44x44px)
- Readable text sizes
- Proper viewport configuration

---

## 🛠️ Implementation Steps

### Step 1: Create Manifest File

Create `public/manifest.webmanifest`:
```json
{
  "name": "My PWA App",
  "short_name": "MyApp",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#667eea",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

### Step 2: Create Service Worker

Create `public/sw.js` (or use a plugin like `vite-plugin-pwa`)

### Step 3: Register Service Worker

In your main JavaScript file:
```javascript
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
  })
}
```

### Step 4: Add Manifest Link

In `index.html`:
```html
<link rel="manifest" href="/manifest.webmanifest" />
```

### Step 5: Add Meta Tags

Add PWA meta tags to `<head>` section.

### Step 6: Create Icons

Generate icons in required sizes and place in `public/` folder.

---

## 📦 Using Vite Plugin (Recommended)

For Vite projects, use `vite-plugin-pwa`:

### Installation:
```bash
npm install -D vite-plugin-pwa
```

### Configuration (`vite.config.js`):
```javascript
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'My PWA App',
        short_name: 'MyApp',
        display: 'standalone',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
})
```

**Benefits:**
- ✅ Auto-generates manifest
- ✅ Auto-generates service worker
- ✅ Auto-registers service worker
- ✅ Handles updates
- ✅ Works in dev and production

---

## ✅ PWA Checklist

### Required:
- [ ] Web App Manifest file
- [ ] Service Worker registered
- [ ] HTTPS (production)
- [ ] Icons (192x192 and 512x512)
- [ ] Manifest linked in HTML

### Recommended:
- [ ] Meta tags for mobile
- [ ] Responsive design
- [ ] Offline functionality
- [ ] Install prompt
- [ ] Splash screen configured

---

## 🧪 Testing PWA

### Desktop:
1. Open Chrome DevTools
2. Application tab → Manifest (check for errors)
3. Application tab → Service Workers (check registration)
4. Look for install icon in address bar

### Mobile:
1. Visit site on mobile device
2. Check if "Add to Home Screen" appears
3. Install and verify standalone mode
4. Test offline functionality

### Tools:
- **Lighthouse**: PWA audit
- **Chrome DevTools**: Application tab
- **PWA Builder**: https://www.pwabuilder.com/

---

## 🚀 Deployment

### Hosting Options with HTTPS:
- **Vercel**: Automatic HTTPS
- **Netlify**: Automatic HTTPS
- **Firebase Hosting**: Automatic HTTPS
- **GitHub Pages**: HTTPS enabled
- **Cloudflare Pages**: Automatic HTTPS

### Build for Production:
```bash
npm run build
# Deploy the 'dist' folder
```

---

## 📱 Browser Support

| Feature | Chrome | Firefox | Safari | Edge | Samsung Internet |
|---------|--------|---------|--------|------|------------------|
| Manifest | ✅ | ✅ | ✅ (iOS 11.3+) | ✅ | ✅ |
| Service Worker | ✅ | ✅ | ✅ (iOS 11.3+) | ✅ | ✅ |
| Install Prompt | ✅ | ✅ | ❌ | ✅ | ✅ |
| Offline | ✅ | ✅ | ✅ | ✅ | ✅ |

---

## ⚠️ Common Issues

### Issue: App not installing
**Solutions:**
- Check manifest is valid JSON
- Verify service worker is registered
- Ensure HTTPS (production)
- Check icons are accessible

### Issue: Service worker not registering
**Solutions:**
- Check file path is correct
- Verify HTTPS (production)
- Check browser console for errors
- Ensure service worker file exists

### Issue: Icons not showing
**Solutions:**
- Verify icon paths in manifest
- Check icons are in correct folder
- Ensure icons are PNG format
- Verify sizes match manifest

---

## 📚 Resources

- [MDN - Progressive Web Apps](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
- [Web.dev - PWA](https://web.dev/progressive-web-apps/)
- [PWA Builder](https://www.pwabuilder.com/)
- [Vite PWA Plugin](https://vite-pwa-org.netlify.app/)

---

## 🎯 Quick Start Template

```javascript
// vite.config.js
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'My App',
        short_name: 'App',
        display: 'standalone',
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }
        ]
      }
    })
  ]
})
```

That's it! The plugin handles everything else automatically.
