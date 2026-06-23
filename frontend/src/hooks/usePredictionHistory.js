import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'alzdetect_history'
const MAX_HISTORY = 10

function usePredictionHistory() {
  const [history, setHistory] = useState([])

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        setHistory(JSON.parse(stored))
      }
    } catch {
      setHistory([])
    }
  }, [])

  const addToHistory = useCallback((result) => {
    const entry = {
      id: Date.now(),
      ...result,
      timestamp: new Date().toISOString(),
    }
    setHistory((prev) => {
      const updated = [entry, ...prev].slice(0, MAX_HISTORY)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      return updated
    })
  }, [])

  const clearHistory = useCallback(() => {
    setHistory([])
    localStorage.removeItem(STORAGE_KEY)
  }, [])

  return { history, addToHistory, clearHistory }
}

export default usePredictionHistory
