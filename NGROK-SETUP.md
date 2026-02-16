# Ngrok Setup for Vite Development

## WebSocket Connection Issues

If you're experiencing WebSocket connection refused errors with ngrok, here are solutions:

## Solution 1: Configure ngrok with WebSocket support

When starting ngrok, make sure to use the correct command:

```bash
ngrok http 5173
```

For ngrok-free.dev, WebSocket support should work automatically. However, if you're still getting errors:

## Solution 2: Disable HMR (Hot Module Replacement)

If WebSocket issues persist, you can temporarily disable HMR by modifying `vite.config.js`:

```javascript
server: {
  host: true,
  port: 5173,
  hmr: false  // Disable HMR to avoid WebSocket issues
}
```

Then restart your dev server. Note: You'll need to manually refresh the page to see changes.

## Solution 3: Use ngrok with WebSocket upgrade

If you have ngrok paid plan or want to try a different approach:

1. Make sure ngrok is configured to allow WebSocket upgrades
2. The current config should work with `wss` protocol

## Solution 4: Check ngrok headers

Some ngrok-free.dev instances require specific headers. The current configuration should handle this, but if issues persist:

1. Check browser console for specific WebSocket errors
2. Verify ngrok is forwarding to the correct port (5173)
3. Try accessing the app directly via localhost:5173 to confirm Vite is working

## Current Configuration

The `vite.config.js` is configured with:
- `host: true` - Allows external connections
- `hmr.host` - Set to your ngrok domain
- `hmr.protocol: 'wss'` - WebSocket Secure for HTTPS
- `hmr.port: 443` - Standard HTTPS port

## Troubleshooting

1. **Restart both ngrok and Vite dev server** after configuration changes
2. **Clear browser cache** - WebSocket connections can be cached
3. **Check ngrok status** - Make sure ngrok tunnel is active
4. **Verify port** - Ensure Vite is running on port 5173

## Alternative: Use ngrok paid plan

ngrok-free.dev may have limitations. Consider:
- Using ngrok paid plan for better WebSocket support
- Using localtunnel or other alternatives
- Developing locally and only using ngrok for testing
