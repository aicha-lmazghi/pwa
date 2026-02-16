import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  server: {
    host: '0.0.0.0', // Listen on all interfaces
    port: 5173,
    strictPort: false,
    allowedHosts: [
      'jacques-valanced-indefensibly.ngrok-free.dev',
      '.ngrok-free.dev',
      'localhost',
      '.localhost',
      '127.0.0.1'
    ],
    // HMR configuration for ngrok
    // Disabled HMR to avoid WebSocket connection issues with ngrok-free.dev
    // You can re-enable it by uncommenting the hmr config below if you upgrade to ngrok paid plan
    hmr: false,
    // Alternative: Uncomment below if you want to try HMR (may not work with ngrok-free.dev)
    // hmr: {
    //   host: 'jacques-valanced-indefensibly.ngrok-free.dev',
    //   protocol: 'wss',
    //   port: 443,
    //   clientPort: 443,
    // },
    watch: {
      usePolling: false
    }
  },
  plugins: [
    // Custom plugin to bypass host checking for ngrok - MUST be first
    {
      name: 'bypass-host-check-ngrok',
      enforce: 'pre', // Run before other plugins
      configureServer(server) {
        // Override checkOrigin BEFORE Vite's default check
        const originalCheckOrigin = server.checkOrigin
        server.checkOrigin = (origin, hostname) => {
          console.log('checkOrigin called with:', { origin, hostname })
          // Always allow ngrok domain
          if (hostname && (hostname.includes('ngrok-free.dev') || hostname.includes('ngrok'))) {
            console.log('✓ Allowing ngrok host:', hostname)
            return true
          }
          // Allow localhost
          if (hostname === 'localhost' || hostname === '127.0.0.1' || hostname?.startsWith('127.0.0.1')) {
            return true
          }
          // Use original if exists, otherwise allow all
          if (originalCheckOrigin) {
            const result = originalCheckOrigin(origin, hostname)
            console.log('Original checkOrigin result:', result)
            return result
          }
          // Default: allow all
          return true
        }
        
        // Add early middleware to handle ngrok requests and bypass 403
        server.middlewares.use((req, res, next) => {
          const host = req.headers.host
          const userAgent = req.headers['user-agent'] || ''
          
          // Handle ngrok requests
          if (host && host.includes('ngrok-free.dev')) {
            console.log('Processing request from ngrok:', host, req.url)
            
            // Set headers to allow ngrok bypass
            res.setHeader('ngrok-skip-browser-warning', 'true')
            res.setHeader('X-Forwarded-Host', host)
            res.setHeader('X-Forwarded-Proto', 'https')
            
            // Allow all origins from ngrok
            const origin = req.headers.origin
            if (origin) {
              res.setHeader('Access-Control-Allow-Origin', origin)
              res.setHeader('Access-Control-Allow-Credentials', 'true')
            }
          }
          
          // Never return 403 - always proceed
          next()
        })
      }
    },
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon-32x32.png', 'apple-touch-icon.png', 'icon.svg'],
      manifest: {
        name: 'Media PWA App',
        short_name: 'MediaApp',
        description: 'PWA app for uploading images, taking pictures, recording videos, and accessing location',
        theme_color: '#667eea',
        background_color: '#667eea',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        scope: '/',
        id: '/',
        categories: ['multimedia', 'photography', 'utilities'],
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any maskable'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          },
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any'
          }
        ]
      },
      manifestFilename: 'manifest.webmanifest',
      workbox: {
        navigateFallbackAllowlist: [/^\//],
        globPatterns: [
          '**/*.{js,css,html}',
          '**/*.{ico,png,svg,woff2}',
          '**/assets/**/*.{js,css,png,svg}'
        ],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365 // 1 year
              },
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          },
          {
            urlPattern: /\.(?:js|css|html|png|jpg|jpeg|svg|gif|ico|woff|woff2)$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'static-resources',
              expiration: {
                maxEntries: 100,
                maxAgeSeconds: 60 * 60 * 24 * 30 // 30 days
              }
            }
          },
          {
            urlPattern: ({ request }) => request.mode === 'navigate',
            handler: 'NetworkFirst',
            options: {
              cacheName: 'pages',
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 60 * 60 * 24 // 1 day
              }
            }
          }
        ]
      },

      devOptions: {
        enabled: true, // Enable service worker in dev mode for offline testing
        type: 'module',
        navigateFallback: 'index.html'
      },
      // Safari-specific configuration
      strategies: 'generateSW',
      injectRegister: 'auto'
    })
  ]
})
