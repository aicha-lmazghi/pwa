import React, { useState, useRef, useEffect } from 'react'
import './VideoRecorder.css'

function VideoRecorder() {
  const [stream, setStream] = useState(null)
  const [recording, setRecording] = useState(false)
  const [recordedVideo, setRecordedVideo] = useState(null)
  const [error, setError] = useState(null)
  const [isMediaRecorderSupported, setIsMediaRecorderSupported] = useState(true)
  const videoRef = useRef(null)
  const mediaRecorderRef = useRef(null)
  const chunksRef = useRef([])

  // Check MediaRecorder support on mount
  useEffect(() => {
    if (typeof MediaRecorder === 'undefined') {
      setIsMediaRecorderSupported(false)
      setError('MediaRecorder is not supported in this browser. Please use a modern browser.')
    } else {
      console.log('MediaRecorder is supported')
      // Log supported types
      const testTypes = ['video/webm', 'video/mp4', 'video/quicktime']
      testTypes.forEach(type => {
        if (MediaRecorder.isTypeSupported(type)) {
          console.log(`Supported: ${type}`)
        }
      })
    }
  }, [])

  const startCamera = async () => {
    try {
      setError(null)
      let mediaStream
      try {
        mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { 
            facingMode: 'environment',
            width: { ideal: 1280 },
            height: { ideal: 720 }
          },
          audio: true
        })
      } catch (backCameraError) {
        console.log('Back camera not available, trying default camera')
        mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { 
            width: { ideal: 1280 },
            height: { ideal: 720 }
          },
          audio: true
        })
      }
      
      console.log('Camera stream obtained:', mediaStream)
      console.log('Video tracks:', mediaStream.getVideoTracks())
      console.log('Audio tracks:', mediaStream.getAudioTracks())
      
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
      let errorMessage = 'Unable to access camera/microphone. Please check permissions.'
      if (err.name === 'NotAllowedError') {
        errorMessage = 'Camera/microphone permission denied. Please allow access in your browser settings.'
      } else if (err.name === 'NotFoundError') {
        errorMessage = 'No camera/microphone found. Please connect a device.'
      } else if (err.name === 'NotReadableError') {
        errorMessage = 'Camera/microphone is already in use by another application.'
      }
      setError(errorMessage)
      console.error('Media error:', err)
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

  // Function to get the best supported MIME type for mobile
  const getSupportedMimeType = () => {
    const types = [
      'video/webm;codecs=vp9',
      'video/webm;codecs=vp8',
      'video/webm',
      'video/mp4',
      'video/quicktime', // iOS
      'video/x-matroska;codecs=avc1'
    ]
    
    for (const type of types) {
      if (MediaRecorder.isTypeSupported(type)) {
        console.log('Using MIME type:', type)
        return type
      }
    }
    
    // Fallback - let browser choose
    console.log('No specific codec found, using default')
    return ''
  }

  const startRecording = () => {
    if (stream) {
      try {
        chunksRef.current = []
        const mimeType = getSupportedMimeType()
        const options = mimeType ? { mimeType } : {}
        
        console.log('Creating MediaRecorder with options:', options)
        const mediaRecorder = new MediaRecorder(stream, options)

        mediaRecorder.ondataavailable = (event) => {
          console.log('Data available, size:', event.data.size)
          if (event.data.size > 0) {
            chunksRef.current.push(event.data)
          }
        }

      mediaRecorder.onstop = () => {
        console.log('Recording stopped, chunks:', chunksRef.current.length)
        if (chunksRef.current.length > 0) {
          // Determine blob type based on what was recorded
          const blobType = mediaRecorder.mimeType || 'video/webm'
          const blob = new Blob(chunksRef.current, { type: blobType })
          const videoUrl = URL.createObjectURL(blob)
          setRecordedVideo(videoUrl)
          console.log('Video URL created:', videoUrl)
          // Stop camera after video is created
          stopCamera()
        } else {
          setError('No video data recorded. Please try again.')
          setRecording(false)
        }
      }

        mediaRecorder.onerror = (event) => {
          console.error('MediaRecorder error:', event.error)
          setError(`Recording error: ${event.error?.message || 'Unknown error'}`)
          setRecording(false)
        }

        mediaRecorder.onstart = () => {
          console.log('Recording started')
        }

        mediaRecorderRef.current = mediaRecorder
        
        // Check if MediaRecorder state is supported
        if (mediaRecorder.state === 'inactive') {
          mediaRecorder.start(1000) // Collect data every second
          setRecording(true)
        } else {
          setError('MediaRecorder is not ready. Please try again.')
        }
      } catch (err) {
        console.error('Error starting recording:', err)
        setError(`Failed to start recording: ${err.message || 'Unknown error'}`)
        setRecording(false)
      }
    } else {
      setError('No camera stream available. Please start the camera first.')
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && recording) {
      try {
        if (mediaRecorderRef.current.state !== 'inactive') {
          mediaRecorderRef.current.stop()
          console.log('Stopping recording, state:', mediaRecorderRef.current.state)
        }
        // Don't stop camera immediately - wait for onstop event
        // stopCamera() will be called after blob is created
      } catch (err) {
        console.error('Error stopping recording:', err)
        setError(`Failed to stop recording: ${err.message || 'Unknown error'}`)
        setRecording(false)
      }
    }
  }

  const saveVideo = () => {
    if (recordedVideo) {
      try {
        const link = document.createElement('a')
        // Determine file extension based on MIME type
        const extension = recordedVideo.includes('mp4') ? 'mp4' : 
                         recordedVideo.includes('quicktime') ? 'mov' : 'webm'
        link.download = `video-${Date.now()}.${extension}`
        link.href = recordedVideo
        link.click()
        console.log('Video download initiated')
      } catch (err) {
        console.error('Error saving video:', err)
        setError('Failed to save video. Please try again.')
      }
    }
  }

  const retakeVideo = () => {
    setRecordedVideo(null)
    chunksRef.current = []
    if (recordedVideo) {
      URL.revokeObjectURL(recordedVideo)
    }
  }

  useEffect(() => {
    return () => {
      stopCamera()
      if (recordedVideo) {
        URL.revokeObjectURL(recordedVideo)
      }
    }
  }, [])

  return (
    <div className="video-recorder-container">
      <div className="video-card">
        <h2>Video Recorder</h2>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {!stream && !recordedVideo && (
          <div className="video-placeholder">
            <span className="video-icon">🎥</span>
            <p>Click the button below to start your camera</p>
            <button className="start-camera-button" onClick={startCamera}>
              Start Camera
            </button>
          </div>
        )}

        {stream && !recordedVideo && (
          <div className="video-view">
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
            <div className="video-controls">
              {!recording ? (
                <button 
                  className="record-button" 
                  onClick={startRecording}
                  disabled={!isMediaRecorderSupported}
                >
                  🔴 Start Recording
                </button>
              ) : (
                <button className="stop-record-button" onClick={stopRecording}>
                  ⏹ Stop Recording
                </button>
              )}
              <button className="stop-camera-button" onClick={stopCamera}>
                Stop Camera
              </button>
            </div>
            {!isMediaRecorderSupported && (
              <div className="error-message" style={{ marginTop: '10px' }}>
                ⚠️ Video recording is not supported in this browser. Please use Chrome, Firefox, or Safari.
              </div>
            )}
            {recording && (
              <div className="recording-indicator">
                <span className="recording-dot"></span>
                Recording...
              </div>
            )}
          </div>
        )}

        {recordedVideo && (
          <div className="recorded-video-container">
            <video
              src={recordedVideo}
              controls
              className="recorded-video"
            />
            <div className="video-controls">
              <button className="save-button" onClick={saveVideo}>
                💾 Save Video
              </button>
              <button className="retake-button" onClick={retakeVideo}>
                🔄 Retake
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default VideoRecorder
