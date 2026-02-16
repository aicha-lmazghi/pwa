import React, { useState, useRef } from 'react'
import './ImageUpload.css'

function ImageUpload() {
  const [selectedImage, setSelectedImage] = useState(null)
  const [preview, setPreview] = useState(null)
  const fileInputRef = useRef(null)

  const handleFileSelect = (event) => {
    const file = event.target.files[0]
    if (file && file.type.startsWith('image/')) {
      setSelectedImage(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result)
      }
      reader.readAsDataURL(file)
    } else {
      alert('Please select a valid image file')
    }
  }

  const handleUpload = () => {
    if (selectedImage) {
      // Here you can add your upload logic (e.g., to a server)
      console.log('Uploading image:', selectedImage.name)
      alert(`Image "${selectedImage.name}" is ready to upload!`)
      // Example: You can use FormData to upload to a server
      // const formData = new FormData()
      // formData.append('image', selectedImage)
      // fetch('/api/upload', { method: 'POST', body: formData })
    }
  }

  const handleClear = () => {
    setSelectedImage(null)
    setPreview(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="image-upload-container">
      <div className="upload-card">
        <h2>Upload Image</h2>
        
        <div className="upload-area">
          {preview ? (
            <div className="preview-container">
              <img src={preview} alt="Preview" className="preview-image" />
              <button className="clear-button" onClick={handleClear}>
                ✕ Clear
              </button>
            </div>
          ) : (
            <div className="drop-zone">
              <div className="drop-zone-content">
                <span className="upload-icon">📁</span>
                <p>Click to select or drag and drop an image</p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="file-input"
                  id="image-upload-input"
                />
                <label htmlFor="image-upload-input" className="upload-label">
                  Choose File
                </label>
              </div>
            </div>
          )}
        </div>

        {selectedImage && (
          <div className="file-info">
            <p><strong>File:</strong> {selectedImage.name}</p>
            <p><strong>Size:</strong> {(selectedImage.size / 1024 / 1024).toFixed(2)} MB</p>
            <p><strong>Type:</strong> {selectedImage.type}</p>
          </div>
        )}

        {selectedImage && (
          <button className="upload-button" onClick={handleUpload}>
            Upload Image
          </button>
        )}
      </div>
    </div>
  )
}

export default ImageUpload
