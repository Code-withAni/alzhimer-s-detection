import { useState, useCallback, useEffect } from 'react'
import ImageUploader from '../components/detection/ImageUploader'
import PredictionResult from '../components/detection/PredictionResult'
import LoadingSpinner from '../components/detection/LoadingSpinner'
import ErrorAlert from '../components/ui/ErrorAlert'
import { ToastContainer } from '../components/ui/Toast'
import { predictImage } from '../services/api'
import usePredictionHistory from '../hooks/usePredictionHistory'

function Detection() {
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [toasts, setToasts] = useState([])
  const { history, addToHistory, clearHistory } = usePredictionHistory()

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview)
    }
  }, [preview])

  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, message, type }])
  }, [])

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const handleImageSelect = useCallback((selectedFile) => {
    setError(null)
    setResult(null)
    setFile(selectedFile)
    if (preview) URL.revokeObjectURL(preview)
    setPreview(URL.createObjectURL(selectedFile))
  }, [preview])

  const handleReset = useCallback(() => {
    setFile(null)
    if (preview) URL.revokeObjectURL(preview)
    setPreview(null)
    setResult(null)
    setError(null)
  }, [preview])

  const handlePredict = useCallback(async () => {
    if (!file) return

    setIsLoading(true)
    setError(null)
    setResult(null)

    try {
      const data = await predictImage(file)
      setResult(data)
      addToHistory(data)
      addToast('Prediction completed successfully!', 'success')
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'An unexpected error occurred'
      setError(message)
      addToast('Prediction failed. Please try again.', 'error')
    } finally {
      setIsLoading(false)
    }
  }, [file, addToast, addToHistory])

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 animate-fade-in">
          <h1 className="section-title">MRI Scan Analysis</h1>
          <p className="section-subtitle">
            Upload an MRI brain scan for AI-powered Alzheimer's disease stage classification.
          </p>
        </div>

        <div className="card mb-8">
          <ImageUploader
            onImageSelect={handleImageSelect}
            onReset={handleReset}
            preview={preview}
          />
        </div>

        {file && !isLoading && !result && (
          <div className="flex flex-wrap gap-4 justify-center mb-8 animate-fade-in">
            <button
              onClick={handlePredict}
              className="btn-primary inline-flex items-center gap-2"
              disabled={isLoading}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Analyze MRI Scan
            </button>
            <button onClick={handleReset} className="btn-secondary">
              Reset
            </button>
          </div>
        )}

        {isLoading && (
          <div className="mb-8">
            <LoadingSpinner message="Analyzing MRI Scan..." />
          </div>
        )}

        {error && !isLoading && (
          <div className="mb-8">
            <ErrorAlert
              title="Analysis Failed"
              message={error}
              onRetry={handlePredict}
            />
          </div>
        )}

        {result && !isLoading && (
          <div className="mb-8">
            <PredictionResult result={result} />
            <div className="flex justify-center mt-6">
              <button onClick={handleReset} className="btn-secondary">
                Analyze New Scan
              </button>
            </div>
          </div>
        )}

        {history.length > 0 && (
          <div className="card mt-8 animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Recent Results</h3>
              <button onClick={clearHistory} className="text-sm text-red-500 hover:text-red-700 transition-colors">
                Clear History
              </button>
            </div>
            <div className="space-y-3">
              {history.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg text-sm">
                  <div>
                    <span className="font-medium text-gray-900">{entry.prediction}</span>
                    <span className="text-gray-500 ml-2">{entry.confidence}% confidence</span>
                  </div>
                  <span className="text-gray-400 text-xs">
                    {new Date(entry.timestamp).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="text-center mt-8">
          <p className="text-xs text-gray-400">
            Supported formats: PNG, JPG, JPEG, BMP, GIF | Max file size: 16MB
          </p>
        </div>
      </div>
    </div>
  )
}

export default Detection