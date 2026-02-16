#!/bin/bash
# Simple script to create placeholder PWA icons using ImageMagick or convert

# Check if ImageMagick is installed
if command -v convert &> /dev/null; then
  # Create a simple gradient icon
  convert -size 192x192 xc:none \
    -fill "gradient:#667eea-#764ba2" \
    -draw "roundrectangle 0,0 192,192 20,20" \
    -fill white \
    -draw "roundrectangle 56,76 136,136 5,5" \
    -draw "circle 96,96 96,76" \
    public/pwa-192x192.png
  
  convert -size 512x512 xc:none \
    -fill "gradient:#667eea-#764ba2" \
    -draw "roundrectangle 0,0 512,512 50,50" \
    -fill white \
    -draw "roundrectangle 150,200 362,362 15,15" \
    -draw "circle 256,256 256,200" \
    public/pwa-512x512.png
  
  echo "Icons generated successfully!"
else
  echo "ImageMagick not found. Please install it or use the generate-icons.html file in a browser."
  echo "Alternatively, you can create the icons manually:"
  echo "  - pwa-192x192.png (192x192 pixels)"
  echo "  - pwa-512x512.png (512x512 pixels)"
fi
