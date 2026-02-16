# APIs Documentation - Image, Video & Location

## 📸 Image Upload API

### API Used: **FileReader API** + **File API**

#### Key Components:
```javascript
// File Input Element
<input type="file" accept="image/*" />

// FileReader API
const reader = new FileReader()
reader.readAsDataURL(file)  // Convert file to base64 data URL
reader.onloadend = () => {
  // Use reader.result as image source
}
```

#### Features:
- **File Selection**: HTML5 `<input type="file">` with `accept="image/*"`
- **File Reading**: `FileReader.readAsDataURL()` converts file to base64
- **Preview**: Display image before upload
- **File Info**: Access `file.name`, `file.size`, `file.type`

#### Browser Support:
✅ Chrome, Firefox, Safari, Edge (all modern browsers)
✅ Mobile browsers (iOS Safari, Android Chrome)

#### Permissions:
- No special permissions needed
- User selects file from device

#### Code Example:
```javascript
const handleFileSelect = (event) => {
  const file = event.target.files[0]
  if (file && file.type.startsWith('image/')) {
    const reader = new FileReader()
    reader.onloadend = () => {
      setPreview(reader.result) // Base64 data URL
    }
    reader.readAsDataURL(file)
  }
}
```

---

## 📷 Camera Capture API

### API Used: **MediaDevices.getUserMedia()**

#### Key Components:
```javascript
// Request camera access
const stream = await navigator.mediaDevices.getUserMedia({
  video: { 
    facingMode: 'environment', // Back camera on mobile
    width: { ideal: 1280 },
    height: { ideal: 720 }
  }
})

// Display stream in video element
videoElement.srcObject = stream

// Capture frame using Canvas API
canvas.getContext('2d').drawImage(video, 0, 0)
const imageData = canvas.toDataURL('image/png')
```

#### Features:
- **Camera Access**: `navigator.mediaDevices.getUserMedia()`
- **Video Display**: HTML5 `<video>` element with `autoplay` and `playsInline`
- **Photo Capture**: HTML5 `<canvas>` to capture video frame
- **Camera Selection**: `facingMode: 'environment'` for back camera

#### Browser Support:
✅ Chrome, Firefox, Edge (desktop & mobile)
✅ Safari (iOS 11+)
⚠️ Requires HTTPS (except localhost)

#### Permissions:
- **Camera permission** required
- User must grant permission when prompted
- Can check with `navigator.permissions.query({ name: 'camera' })`

#### Code Example:
```javascript
const startCamera = async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'environment' }
    })
    videoRef.current.srcObject = stream
    videoRef.current.play()
  } catch (err) {
    // Handle permission denied, no camera, etc.
  }
}

const capturePhoto = () => {
  const canvas = canvasRef.current
  const video = videoRef.current
  canvas.getContext('2d').drawImage(video, 0, 0)
  const imageData = canvas.toDataURL('image/png')
  // Save or use imageData
}
```

#### Error Handling:
- `NotAllowedError`: Permission denied
- `NotFoundError`: No camera found
- `NotReadableError`: Camera in use by another app

---

## 🎥 Video Recording API

### API Used: **MediaRecorder API** + **MediaDevices.getUserMedia()**

#### Key Components:
```javascript
// Get camera + microphone stream
const stream = await navigator.mediaDevices.getUserMedia({
  video: { facingMode: 'environment' },
  audio: true
})

// Create MediaRecorder
const mediaRecorder = new MediaRecorder(stream, {
  mimeType: 'video/webm;codecs=vp9' // or detected best codec
})

// Record video
mediaRecorder.start()
mediaRecorder.ondataavailable = (event) => {
  chunks.push(event.data)
}
mediaRecorder.onstop = () => {
  const blob = new Blob(chunks, { type: 'video/webm' })
  const videoUrl = URL.createObjectURL(blob)
}
```

#### Features:
- **Video + Audio**: Capture both camera and microphone
- **Codec Detection**: Automatically detects best supported codec
- **Recording Control**: Start/stop recording
- **Video Playback**: Play recorded video before saving

#### Browser Support:
✅ Chrome, Firefox, Edge (desktop & mobile)
✅ Safari (iOS 11+, limited codec support)
⚠️ Requires HTTPS (except localhost)

#### Permissions:
- **Camera permission** required
- **Microphone permission** required
- Both must be granted

#### Supported Codecs:
- `video/webm;codecs=vp9` (Chrome desktop)
- `video/webm;codecs=vp8` (Android Chrome)
- `video/webm` (fallback)
- `video/mp4` (some browsers)
- `video/quicktime` (iOS Safari)

#### Code Example:
```javascript
// Detect best codec
const getSupportedMimeType = () => {
  const types = [
    'video/webm;codecs=vp9',
    'video/webm;codecs=vp8',
    'video/webm',
    'video/mp4'
  ]
  for (const type of types) {
    if (MediaRecorder.isTypeSupported(type)) {
      return type
    }
  }
  return '' // Let browser choose
}

// Start recording
const startRecording = () => {
  const mimeType = getSupportedMimeType()
  const mediaRecorder = new MediaRecorder(stream, { mimeType })
  
  mediaRecorder.ondataavailable = (event) => {
    if (event.data.size > 0) {
      chunks.push(event.data)
    }
  }
  
  mediaRecorder.onstop = () => {
    const blob = new Blob(chunks, { type: mimeType })
    const videoUrl = URL.createObjectURL(blob)
    // Use videoUrl for playback or download
  }
  
  mediaRecorder.start(1000) // Collect data every second
}
```

---

## 📍 Location/GPS API

### API Used: **Geolocation API**

#### Key Components:
```javascript
// Get current location
navigator.geolocation.getCurrentPosition(
  (position) => {
    const { latitude, longitude, accuracy } = position.coords
  },
  (error) => {
    // Handle errors
  },
  {
    enableHighAccuracy: true, // Use GPS
    timeout: 10000,
    maximumAge: 0
  }
)

// Watch location (continuous updates)
const watchId = navigator.geolocation.watchPosition(
  (position) => {
    // Update location continuously
  }
)

// Stop watching
navigator.geolocation.clearWatch(watchId)
```

#### Features:
- **Current Location**: One-time location request
- **Watch Location**: Continuous location tracking
- **High Accuracy**: GPS positioning
- **Location Data**: Latitude, longitude, accuracy, altitude, speed, heading

#### Browser Support:
✅ Chrome, Firefox, Safari, Edge (all modern browsers)
✅ Mobile browsers (iOS Safari, Android Chrome)
⚠️ Requires HTTPS (except localhost)

#### Permissions:
- **Location permission** required
- Can check with `navigator.permissions.query({ name: 'geolocation' })`
- Status: 'granted', 'denied', or 'prompt'

#### Location Data Available:
```javascript
position.coords = {
  latitude: number,        // Latitude in degrees
  longitude: number,        // Longitude in degrees
  accuracy: number,        // Accuracy in meters
  altitude: number,        // Altitude in meters (if available)
  altitudeAccuracy: number, // Altitude accuracy in meters
  heading: number,         // Direction in degrees (0-360)
  speed: number           // Speed in m/s
}
position.timestamp        // When location was obtained
```

#### Code Example:
```javascript
const getCurrentLocation = () => {
  const options = {
    enableHighAccuracy: true, // Use GPS
    timeout: 10000,
    maximumAge: 0 // Don't use cached location
  }
  
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude, accuracy } = position.coords
      console.log(`Location: ${latitude}, ${longitude}`)
      console.log(`Accuracy: ${accuracy} meters`)
    },
    (error) => {
      switch (error.code) {
        case error.PERMISSION_DENIED:
          console.error('User denied location permission')
          break
        case error.POSITION_UNAVAILABLE:
          console.error('Location unavailable')
          break
        case error.TIMEOUT:
          console.error('Location request timed out')
          break
      }
    },
    options
  )
}
```

#### Error Codes:
- `PERMISSION_DENIED`: User denied permission
- `POSITION_UNAVAILABLE`: Location unavailable
- `TIMEOUT`: Request timed out

---

## 🔐 Security Requirements

### HTTPS Required
All these APIs require HTTPS in production:
- ✅ `getUserMedia()` (camera/microphone)
- ✅ `MediaRecorder` (video recording)
- ✅ `Geolocation API` (location)

**Exception**: `localhost` works for development

### Permissions
- User must explicitly grant permissions
- Permissions are remembered per domain
- Can be revoked in browser settings

---

## 📱 Mobile Considerations

### iOS Safari:
- Camera: Works with `playsInline` attribute
- Video: Limited codec support (may need `video/quicktime`)
- Location: Works but may need permission in Safari first

### Android Chrome:
- Camera: Full support
- Video: Best codec support
- Location: Full GPS support

### Samsung Internet:
- Similar to Chrome but may be stricter with PWA requirements

---

## 🛠️ Browser Compatibility

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| FileReader | ✅ | ✅ | ✅ | ✅ |
| getUserMedia | ✅ | ✅ | ✅ (iOS 11+) | ✅ |
| MediaRecorder | ✅ | ✅ | ✅ (limited) | ✅ |
| Geolocation | ✅ | ✅ | ✅ | ✅ |

---

## 📚 Additional Resources

- [MDN - FileReader API](https://developer.mozilla.org/en-US/docs/Web/API/FileReader)
- [MDN - MediaDevices.getUserMedia()](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia)
- [MDN - MediaRecorder API](https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder)
- [MDN - Geolocation API](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API)
