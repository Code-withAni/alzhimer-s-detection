import { useState, useRef, useCallback } from 'react'

function ImageUploader({ onImageSelect, onReset, preview }) {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef(null)

  const handleDrag = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
  }, [])

  const handleDragIn = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
  }, [])

  const handleDragOut = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)

    const files = e.dataTransfer.files
    if (files && files.length > 0) {
      onImageSelect(files[0])
    }
  }, [onImageSelect])

  const handleFileChange = useCallback((e) => {
    const file = e.target.files?.[0]
    if (file) {
      onImageSelect(file)
    }
  }, [onImageSelect])

  const handleBrowse = () => {
    fileInputRef.current?.click()
  }

  const getClassName = () => {
    let base = 'relative border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-300'
    if (isDragging) {
      base += ' border-primary-500 bg-primary-50 scale-[1.02]'
    } else if (preview) {
      base += ' border-primary-300 bg-primary-50/50'
    } else {
      base += ' border-gray-300 bg-gray-50 hover:border-primary-400 hover:bg-primary-50/30'
    }
    return base
  }

  return (
    <div className="w-full">
      <div
        onDragEnter={handleDragIn}
        onDragLeave={handleDragOut}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={handleBrowse}
        className={getClassName()}
        role="button"
        tabIndex={0}
        aria-label="Upload MRI scan image"
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleBrowse() }}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".png,.jpg,.jpeg,.bmp,.gif"
          onChange={handleFileChange}
          className="hidden"
          aria-hidden="true"
        />

        {preview ? (
          <div className="relative">
            <img
              src={preview}
              alt="MRI scan preview"
              className="max-h-80 mx-auto rounded-xl shadow-md object-contain"
            />
            {onReset && (
              <button
                onClick={(e) => { e.stopPropagation(); onReset() }}
                className="absolute top-2 right-2 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-md hover:bg-white transition-colors"
                aria-label="Remove image"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        ) : (
          <div className="py-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary-100 flex items-center justify-center">
              <svg className="w-8 h-8 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
              </svg>
            </div>
            <p className="text-lg font-medium text-gray-700 mb-2">
              Drag & drop MRI scan here
            </p>
            <p className="text-sm text-gray-500 mb-4">or click to browse files</p>
            <button
              onClick={(e) => { e.stopPropagation(); handleBrowse() }}
              className="btn-primary inline-flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              Browse Files
            </button>
            <p className="mt-4 text-xs text-gray-400">
              Supported formats: PNG, JPG, JPEG, BMP, GIF
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ImageUploader