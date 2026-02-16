# Media PWA Application

A Progressive Web App (PWA) built with React.js that allows users to:
- 📤 Upload images
- 📷 Take pictures using the device camera
- 🎥 Record videos

## Features

- **Image Upload**: Drag and drop or select images to upload
- **Camera Capture**: Take photos using your device's camera
- **Video Recording**: Record videos with audio support
- **PWA Support**: Installable as a native app on mobile and desktop
- **Responsive Design**: Works seamlessly on all devices

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Building for Production

To build the app for production:

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

To preview the production build:

```bash
npm run preview
```

## Usage

### Image Upload
1. Click on the "Upload" tab
2. Click "Choose File" or drag and drop an image
3. Preview your image
4. Click "Upload Image" to process

### Camera Capture
1. Click on the "Camera" tab
2. Click "Start Camera" (grant camera permissions when prompted)
3. Click "Capture" to take a photo
4. Save or retake the photo

### Video Recording
1. Click on the "Video" tab
2. Click "Start Camera" (grant camera and microphone permissions)
3. Click "Start Recording" to begin recording
4. Click "Stop Recording" when done
5. Save or retake the video

## Browser Support

- Chrome/Edge (recommended)
- Firefox
- Safari (iOS 11+)
- Opera

## Notes

- Camera and microphone access requires HTTPS (except for localhost)
- For production deployment, ensure your site is served over HTTPS
- The app uses modern browser APIs (MediaDevices, MediaRecorder)

## License

MIT
