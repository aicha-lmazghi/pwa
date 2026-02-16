import React, { useState } from 'react'
import ImageUpload from './components/ImageUpload'
import CameraCapture from './components/CameraCapture'
import VideoRecorder from './components/VideoRecorder'
import LocationAccess from './components/LocationAccess'
import PWAInstallPrompt from './components/PWAInstallPrompt'
import OfflineIndicator from './components/OfflineIndicator'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('upload')

  return (
    <div className="app">
      <OfflineIndicator />
      <header className="app-header">
        <h1>📸 Media PWA</h1>
        <p>Upload, Capture, Record & Location</p>
      </header>

      <nav className="tab-navigation">
        <button
          className={`tab-button ${activeTab === 'upload' ? 'active' : ''}`}
          onClick={() => setActiveTab('upload')}
        >
          📤 Upload
        </button>
        <button
          className={`tab-button ${activeTab === 'camera' ? 'active' : ''}`}
          onClick={() => setActiveTab('camera')}
        >
          📷 Camera
        </button>
        <button
          className={`tab-button ${activeTab === 'video' ? 'active' : ''}`}
          onClick={() => setActiveTab('video')}
        >
          🎥 Video
        </button>
        <button
          className={`tab-button ${activeTab === 'location' ? 'active' : ''}`}
          onClick={() => setActiveTab('location')}
        >
          📍 Location
        </button>
      </nav>

      <main className="app-content">
        {activeTab === 'upload' && <ImageUpload />}
        {activeTab === 'camera' && <CameraCapture />}
        {activeTab === 'video' && <VideoRecorder />}
        {activeTab === 'location' && <LocationAccess />}
      </main>

      <PWAInstallPrompt />
    </div>
  )
}

export default App
