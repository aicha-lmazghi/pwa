import React, { useState, useEffect } from 'react'
import './LocationAccess.css'

function LocationAccess() {
  const [location, setLocation] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const [watching, setWatching] = useState(false)
  const [permissionStatus, setPermissionStatus] = useState(null)
  const [isStandalone, setIsStandalone] = useState(false)
  const watchIdRef = React.useRef(null)

  // Check if running in PWA standalone mode
  useEffect(() => {
    // Check if app is running in standalone mode (PWA)
    const isStandaloneMode = window.matchMedia('(display-mode: standalone)').matches ||
                            window.navigator.standalone === true ||
                            document.referrer.includes('android-app://')
    setIsStandalone(isStandaloneMode)
    console.log('Running in standalone/PWA mode:', isStandaloneMode)
    
    checkPermissionStatus()
  }, [])

  const checkPermissionStatus = async () => {
    if ('permissions' in navigator) {
      try {
        const result = await navigator.permissions.query({ name: 'geolocation' })
        setPermissionStatus(result.state)
        console.log('Permission status:', result.state)
        console.log('Is PWA/Standalone:', isStandalone)
        
        result.onchange = () => {
          setPermissionStatus(result.state)
          console.log('Permission status changed:', result.state)
        }
      } catch (err) {
        console.log('Permission API not fully supported:', err)
        // Try to check by attempting a quick location request
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            () => setPermissionStatus('granted'),
            (err) => {
              if (err.code === err.PERMISSION_DENIED) {
                setPermissionStatus('denied')
              } else {
                setPermissionStatus('prompt')
              }
            },
            { timeout: 1000, maximumAge: Infinity }
          )
        }
      }
    }
  }

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.')
      return
    }

    setLoading(true)
    setError(null)
    
    console.log('Requesting location...')
    console.log('PWA mode:', isStandalone)
    console.log('Permission status:', permissionStatus)

    const options = {
      enableHighAccuracy: true, // Use GPS if available
      timeout: 15000, // Increased timeout for mobile
      maximumAge: 0 // Don't use cached location
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy, altitude, altitudeAccuracy, heading, speed } = position.coords
        setLocation({
          latitude,
          longitude,
          accuracy: accuracy ? `${Math.round(accuracy)} meters` : 'N/A',
          altitude: altitude ? `${Math.round(altitude)} meters` : 'N/A',
          altitudeAccuracy: altitudeAccuracy ? `${Math.round(altitudeAccuracy)} meters` : 'N/A',
          heading: heading !== null ? `${Math.round(heading)}°` : 'N/A',
          speed: speed !== null ? `${Math.round(speed * 3.6)} km/h` : 'N/A',
          timestamp: new Date(position.timestamp).toLocaleString()
        })
        setLoading(false)
        console.log('Location obtained:', { latitude, longitude })
      },
      (err) => {
        let errorMessage = 'Unable to get your location.'
        let showInstructions = false
        
        switch (err.code) {
          case err.PERMISSION_DENIED:
            // Detect if it's a mobile device and PWA mode
            const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
            const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent)
            const isAndroid = /Android/i.test(navigator.userAgent)
            const isPWA = window.matchMedia('(display-mode: standalone)').matches ||
                         window.navigator.standalone === true ||
                         document.referrer.includes('android-app://')
            
            if (isPWA) {
              // Running in PWA mode
              if (isIOS) {
                errorMessage = 'PWA Location Permission Issue (iOS):\n\nSince you\'re using the installed PWA, permissions work differently:\n\n1. Close this PWA app\n2. Open Safari browser\n3. Visit this website\n4. Allow location permission when prompted\n5. Then reopen the PWA - it should work\n\nOR:\n1. Settings > Safari > Website Settings\n2. Find this site\n3. Enable Location'
              showInstructions = true
              } else if (isAndroid) {
                errorMessage = 'PWA Location Permission Issue (Android):\n\nSince you\'re using the installed PWA:\n\n1. Close this PWA app\n2. Open Chrome browser\n3. Visit this website\n4. Allow location permission\n5. Then reopen the PWA\n\nOR:\n1. Chrome menu > Settings > Site Settings > Location\n2. Enable for this site'
                showInstructions = true
              } else {
                errorMessage = 'Location permission denied in PWA mode. Please allow location in your browser first, then use the PWA.'
              }
            } else {
              // Running in browser
              if (isIOS) {
                errorMessage = 'Location permission denied. For iOS:\n1. Go to Settings > Safari\n2. Find this website\n3. Enable Location Services'
                showInstructions = true
              } else if (isAndroid) {
                errorMessage = 'Location permission denied. For Android:\n1. Open browser settings\n2. Go to Site Settings\n3. Enable Location'
                showInstructions = true
              } else {
                errorMessage = 'Location permission denied. Please allow location access in your browser settings.'
              }
            }
            break
          case err.POSITION_UNAVAILABLE:
            errorMessage = 'Location information is unavailable. Please check your device GPS settings.'
            break
          case err.TIMEOUT:
            errorMessage = 'Location request timed out. Please try again. Make sure GPS is enabled on your device.'
            break
          default:
            errorMessage = `An unknown error occurred: ${err.message}`
        }
        setError(errorMessage)
        setLoading(false)
        console.error('Geolocation error:', err)
        
        // Update permission status
        if (err.code === err.PERMISSION_DENIED) {
          setPermissionStatus('denied')
        }
      },
      options
    )
  }

  const startWatching = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.')
      return
    }

    setError(null)
    setWatching(true)

    const options = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0
    }

    watchIdRef.current = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude, accuracy, altitude, altitudeAccuracy, heading, speed } = position.coords
        setLocation({
          latitude,
          longitude,
          accuracy: accuracy ? `${Math.round(accuracy)} meters` : 'N/A',
          altitude: altitude ? `${Math.round(altitude)} meters` : 'N/A',
          altitudeAccuracy: altitudeAccuracy ? `${Math.round(altitudeAccuracy)} meters` : 'N/A',
          heading: heading !== null ? `${Math.round(heading)}°` : 'N/A',
          speed: speed !== null ? `${Math.round(speed * 3.6)} km/h` : 'N/A',
          timestamp: new Date(position.timestamp).toLocaleString()
        })
        console.log('Location updated:', { latitude, longitude })
      },
      (err) => {
        let errorMessage = 'Unable to watch your location.'
        switch (err.code) {
          case err.PERMISSION_DENIED:
            const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
            const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent)
            
            if (isIOS) {
              errorMessage = 'Location permission denied. For iOS:\n1. Go to Settings > Safari\n2. Find this website\n3. Enable Location Services'
            } else if (isMobile) {
              errorMessage = 'Location permission denied. Please allow location access in your browser settings.'
            } else {
              errorMessage = 'Location permission denied. Please allow location access in your browser settings.'
            }
            setPermissionStatus('denied')
            break
          case err.POSITION_UNAVAILABLE:
            errorMessage = 'Location information is unavailable.'
            break
          case err.TIMEOUT:
            errorMessage = 'Location request timed out.'
            break
        }
        setError(errorMessage)
        setWatching(false)
      },
      options
    )
  }

  const stopWatching = () => {
    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current)
      watchIdRef.current = null
      setWatching(false)
    }
  }

  const openInMaps = () => {
    if (location) {
      // Open in Google Maps
      const googleMapsUrl = `https://www.google.com/maps?q=${location.latitude},${location.longitude}`
      window.open(googleMapsUrl, '_blank')
    }
  }

  const copyCoordinates = () => {
    if (location) {
      const coords = `${location.latitude}, ${location.longitude}`
      navigator.clipboard.writeText(coords).then(() => {
        alert('Coordinates copied to clipboard!')
      }).catch(() => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea')
        textArea.value = coords
        document.body.appendChild(textArea)
        textArea.select()
        document.execCommand('copy')
        document.body.removeChild(textArea)
        alert('Coordinates copied to clipboard!')
      })
    }
  }

  useEffect(() => {
    return () => {
      // Cleanup: stop watching when component unmounts
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current)
      }
    }
  }, [])

  return (
    <div className="location-access-container">
      <div className="location-card">
        <h2>📍 Location Access</h2>

        {error && (
          <div className="error-message">
            <div style={{ whiteSpace: 'pre-line' }}>{error}</div>
            {error.includes('permission denied') && (
              <div className="permission-help">
                <p><strong>💡 Tip:</strong> If you're using a PWA:</p>
                <ol>
                  <li>Open the app in your regular browser first</li>
                  <li>Allow location permission when prompted</li>
                  <li>Then use the installed PWA - it should remember the permission</li>
                </ol>
                <p>Or check your device/browser location settings.</p>
              </div>
            )}
          </div>
        )}

        {permissionStatus === 'denied' && (
          <div className="permission-warning">
            <p>⚠️ Location permission is currently denied.</p>
            <p>Please enable it in your browser/device settings to use this feature.</p>
          </div>
        )}

        {isStandalone && permissionStatus === 'denied' && (
          <div className="pwa-permission-notice">
            <h3>⚠️ PWA Permission Notice</h3>
            <p>You're using the installed PWA app. Location permissions work differently:</p>
            <ol>
              <li><strong>Close this PWA app</strong></li>
              <li><strong>Open your browser</strong> (Safari on iOS, Chrome on Android)</li>
              <li><strong>Visit this website</strong> in the browser</li>
              <li><strong>Allow location permission</strong> when prompted</li>
              <li><strong>Reopen the PWA</strong> - it should now work!</li>
            </ol>
            <p className="note">Note: PWAs need permissions granted in the browser first, then they work in the installed app.</p>
          </div>
        )}

        {!location && !loading && (
          <div className="location-placeholder">
            <span className="location-icon">🌍</span>
            <p>Get your current location using GPS</p>
            {isStandalone && (
              <p className="pwa-hint">💡 Using PWA? Make sure you granted permission in browser first.</p>
            )}
            <div className="location-buttons">
              <button className="get-location-button" onClick={getCurrentLocation}>
                📍 Get Current Location
              </button>
              <button className="watch-location-button" onClick={startWatching}>
                👁️ Watch Location
              </button>
            </div>
          </div>
        )}

        {loading && (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Getting your location...</p>
          </div>
        )}

        {location && (
          <div className="location-info">
            <div className="coordinates-display">
              <div className="coordinate-item">
                <span className="label">Latitude:</span>
                <span className="value">{location.latitude.toFixed(6)}°</span>
              </div>
              <div className="coordinate-item">
                <span className="label">Longitude:</span>
                <span className="value">{location.longitude.toFixed(6)}°</span>
              </div>
            </div>

            <div className="location-details">
              <div className="detail-row">
                <span className="detail-label">📍 Accuracy:</span>
                <span className="detail-value">{location.accuracy}</span>
              </div>
              {location.altitude !== 'N/A' && (
                <div className="detail-row">
                  <span className="detail-label">⛰️ Altitude:</span>
                  <span className="detail-value">{location.altitude}</span>
                </div>
              )}
              {location.speed !== 'N/A' && (
                <div className="detail-row">
                  <span className="detail-label">🚗 Speed:</span>
                  <span className="detail-value">{location.speed}</span>
                </div>
              )}
              {location.heading !== 'N/A' && (
                <div className="detail-row">
                  <span className="detail-label">🧭 Heading:</span>
                  <span className="detail-value">{location.heading}</span>
                </div>
              )}
              <div className="detail-row">
                <span className="detail-label">🕐 Time:</span>
                <span className="detail-value">{location.timestamp}</span>
              </div>
            </div>

            <div className="location-actions">
              <button className="maps-button" onClick={openInMaps}>
                🗺️ Open in Maps
              </button>
              <button className="copy-button" onClick={copyCoordinates}>
                📋 Copy Coordinates
              </button>
              {watching ? (
                <button className="stop-watch-button" onClick={stopWatching}>
                  ⏹️ Stop Watching
                </button>
              ) : (
                <button className="refresh-button" onClick={getCurrentLocation}>
                  🔄 Refresh Location
                </button>
              )}
            </div>

            {watching && (
              <div className="watching-indicator">
                <span className="watching-dot"></span>
                Watching location...
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default LocationAccess
