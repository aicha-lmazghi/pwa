import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// Error boundary for better error handling
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('App Error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          padding: '20px',
          textAlign: 'center',
          fontFamily: 'Arial, sans-serif',
          color: '#c33'
        }}>
          <h1>⚠️ Application Error</h1>
          <p>{this.state.error?.message || 'An error occurred'}</p>
          <button
            onClick={() => window.location.reload()}
            style={{
              padding: '10px 20px',
              marginTop: '20px',
              fontSize: '16px',
              cursor: 'pointer'
            }}
          >
            Reload Page
          </button>
          <details style={{ marginTop: '20px', textAlign: 'left' }}>
            <summary>Error Details</summary>
            <pre style={{ overflow: 'auto', background: '#f5f5f5', padding: '10px' }}>
              {this.state.error?.stack}
            </pre>
          </details>
        </div>
      )
    }

    return this.props.children
  }
}

// Try to render the app with error handling
try {
  const rootElement = document.getElementById('root')
  
  if (!rootElement) {
    document.body.innerHTML = '<h1 style="padding:20px;color:red;">Error: Root element not found!</h1>'
  } else {
    const root = ReactDOM.createRoot(rootElement)
    root.render(
      <ErrorBoundary>
        <React.StrictMode>
          <App />
        </React.StrictMode>
      </ErrorBoundary>
    )
  }
} catch (error) {
  console.error('Failed to render app:', error)
  document.body.innerHTML = `
    <div style="padding:20px;text-align:center;">
      <h1 style="color:red;">⚠️ Failed to Load Application</h1>
      <p>${error.message}</p>
      <button onclick="window.location.reload()" style="padding:10px 20px;margin-top:20px;font-size:16px;">
        Reload Page
      </button>
      <details style="margin-top:20px;text-align:left;">
        <summary>Error Details</summary>
        <pre style="overflow:auto;background:#f5f5f5;padding:10px;">${error.stack}</pre>
      </details>
    </div>
  `
}
