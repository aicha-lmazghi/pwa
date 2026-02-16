import React, { useState, useRef, useEffect } from 'react'
import './CameraCapture.css'

function CameraCapture() {
  const [stream, setStream] = useState(null)
  const [capturedImage, setCapturedImage] = useState(null)
  const [error, setError] = useState(null)
  const videoRef = useRef(null)
  const canvasRef = useRef(null)

  const startCamera = async () => {
    try {
      setError(null)
      // Try with back camera first, fallback to any camera
      let mediaStream
      try {
        mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { 
            facingMode: 'environment', // Use back camera on mobile
            width: { ideal: 1280 },
            height: { ideal: 720 }
          }
        })
      } catch (backCameraError) {
        // Fallback to any available camera
        console.log('Back camera not available, trying default camera')
        mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { 
            width: { ideal: 1280 },
            height: { ideal: 720 }
          }
        })
      }
      
      console.log('Camera stream obtained:', mediaStream)
      console.log('Video tracks:', mediaStream.getVideoTracks())
      
      setStream(mediaStream)
      
      // Wait for next tick to ensure video element is ready
      setTimeout(() => {
        if (videoRef.current) {
          console.log('Setting video srcObject')
          videoRef.current.srcObject = mediaStream
          
          // Multiple event handlers to ensure video plays
          const playVideo = () => {
            if (videoRef.current && videoRef.current.readyState >= 2) {
              videoRef.current.play()
                .then(() => {
                  console.log('Video playing successfully')
                })
                .catch(err => {
                  console.error('Error playing video:', err)
                  setError('Unable to play video stream. Please try again.')
                })
            }
          }
          
          videoRef.current.onloadedmetadata = () => {
            console.log('Video metadata loaded')
            playVideo()
          }
          
          videoRef.current.oncanplay = () => {
            console.log('Video can play')
            playVideo()
          }
          
          // Try to play immediately
          playVideo()
        }
      }, 100)
    } catch (err) {
      let errorMessage = 'Unable to access camera. Please check permissions.'
      if (err.name === 'NotAllowedError') {
        errorMessage = 'Camera permission denied. Please allow camera access in your browser settings.'
      } else if (err.name === 'NotFoundError') {
        errorMessage = 'No camera found. Please connect a camera device.'
      } else if (err.name === 'NotReadableError') {
        errorMessage = 'Camera is already in use by another application.'
      }
      setError(errorMessage)
      console.error('Camera error:', err)
    }
  }

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop())
      setStream(null)
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null
    }
  }

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current
      const canvas = canvasRef.current
      const context = canvas.getContext('2d')

      canvas.width = video.videoWidth
      canvas.height = video.videoHeight

      context.drawImage(video, 0, 0, canvas.width, canvas.height)
      const imageDataUrl = canvas.toDataURL('image/png')
      setCapturedImage(imageDataUrl)
    }
  }

  const savePhoto = () => {
    if (capturedImage) {
      const link = document.createElement('a')
      link.download = `photo-${Date.now()}.png`
      link.href = capturedImage
      link.click()
    }
  }

  const retakePhoto = () => {
    setCapturedImage(null)
  }

  useEffect(() => {
    return () => {
      stopCamera()
    }
  }, [])

  return (
    <div className="camera-capture-container">
      <div className="camera-card">
        <h2>Camera Capture</h2>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {!stream && !capturedImage && (
          <div className="camera-placeholder">
            <span className="camera-icon">📷</span>
            <p>Click the button below to start your camera</p>
            <button className="start-camera-button" onClick={startCamera}>
              Start Camera
            </button>
          </div>
        )}

        {stream && !capturedImage && (
          <div className="camera-view">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="camera-video"
              style={{ width: '100%', height: 'auto', display: 'block' }}
              onLoadedMetadata={() => {
                console.log('onLoadedMetadata triggered')
                if (videoRef.current) {
                  videoRef.current.play().catch(err => {
                    console.error('Play error:', err)
                  })
                }
              }}
              onCanPlay={() => {
                console.log('onCanPlay triggered')
                if (videoRef.current) {
                  videoRef.current.play().catch(err => {
                    console.error('Play error:', err)
                  })
                }
              }}
              onPlay={() => {
                console.log('Video is playing')
              }}
              onError={(e) => {
                console.error('Video error:', e)
                setError('Error loading video stream')
              }}
            />
            <canvas ref={canvasRef} style={{ display: 'none' }} />
            <div className="camera-controls">
              <button className="capture-button" onClick={capturePhoto}>
                📸 Capture
              </button>
              <button className="stop-camera-button" onClick={stopCamera}>
                Stop Camera
              </button>
            </div>
          </div>
        )}

        {capturedImage && (
          <div className="captured-image-container">
            <img
              src={capturedImage}
              alt="Captured"
              className="captured-image"
            />
            <div className="capture-controls">
              <button className="save-button" onClick={savePhoto}>
                💾 Save Photo
              </button>
              <button className="retake-button" onClick={retakePhoto}>
                🔄 Retake
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default CameraCapture
