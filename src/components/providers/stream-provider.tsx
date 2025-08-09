"use client"

import { useState, useEffect } from 'react'

export function StreamProvider({ children }: { children: React.ReactNode }) {
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    // Simulate initialization delay for demo purposes
    const timer = setTimeout(() => {
      setIsInitialized(true)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  if (!isInitialized) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="hud-border bg-black/90 backdrop-blur-sm p-8 text-center">
          <div className="w-12 h-12 mx-auto mb-4 border-2 border-green-400 rounded-full flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-green-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
          <h2 className="text-lg font-bold status-active mb-2">INITIALIZING TACTICAL STREAM</h2>
          <p className="text-green-300/80 text-sm">Establishing secure connection...</p>
        </div>
      </div>
    )
  }

  return <>{children}</>
}