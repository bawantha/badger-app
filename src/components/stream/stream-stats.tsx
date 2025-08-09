"use client"

import { useState, useEffect } from 'react'
import { 
  TrendingUp, 
  Users, 
  Clock, 
  Wifi, 
  Activity,
  Globe,
  MapPin
} from 'lucide-react'

interface StreamStatsProps {
  battleId: string
}

export function StreamStats({ battleId }: StreamStatsProps) {
  const [stats, setStats] = useState({
    viewers: 1247,
    peakViewers: 1389,
    duration: 923, // seconds
    quality: 'HD',
    latency: 1.2, // seconds
    regions: {
      'North America': 456,
      'Europe': 312,
      'Asia Pacific': 289,
      'South America': 123,
      'Other': 67
    },
    networkQuality: 98
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        viewers: Math.max(800, prev.viewers + Math.floor(Math.random() * 20) - 10),
        duration: prev.duration + 1,
        latency: Math.max(0.8, Math.min(3.0, prev.latency + (Math.random() - 0.5) * 0.1)),
        networkQuality: Math.max(85, Math.min(100, prev.networkQuality + Math.floor(Math.random() * 6) - 3))
      }))
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    
    if (hours > 0) {
      return `${hours}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getQualityColor = (quality: string) => {
    switch (quality) {
      case 'HD': return 'text-green-400'
      case 'SD': return 'text-yellow-400'
      case 'LOW': return 'text-red-400'
      default: return 'text-green-400'
    }
  }

  const getLatencyColor = (latency: number) => {
    if (latency < 1.5) return 'text-green-400'
    if (latency < 2.5) return 'text-yellow-400'
    return 'text-red-400'
  }

  return (
    <div className="hud-border bg-black/50 backdrop-blur-sm p-4 space-y-4">
      <h3 className="font-bold status-active flex items-center">
        <Activity className="w-4 h-4 mr-2" />
        STREAM ANALYTICS
      </h3>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <Users className="w-3 h-3 text-green-300/60" />
            <span className="text-green-300/80">Current</span>
          </div>
          <div className="font-bold status-active text-lg">
            {stats.viewers.toLocaleString()}
          </div>
        </div>
        
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-3 h-3 text-green-300/60" />
            <span className="text-green-300/80">Peak</span>
          </div>
          <div className="font-bold status-pending text-lg">
            {stats.peakViewers.toLocaleString()}
          </div>
        </div>
        
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <Clock className="w-3 h-3 text-green-300/60" />
            <span className="text-green-300/80">Duration</span>
          </div>
          <div className="font-bold text-green-400">
            {formatDuration(stats.duration)}
          </div>
        </div>
        
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <Wifi className="w-3 h-3 text-green-300/60" />
            <span className="text-green-300/80">Quality</span>
          </div>
          <div className={`font-bold ${getQualityColor(stats.quality)}`}>
            {stats.quality}
          </div>
        </div>
      </div>

      {/* Technical Stats */}
      <div className="border-t border-green-400/20 pt-3 space-y-2 text-xs">
        <div className="flex justify-between">
          <span className="text-green-300/80">Network Quality:</span>
          <span className="font-bold text-green-400">{stats.networkQuality}%</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-green-300/80">Latency:</span>
          <span className={`font-bold ${getLatencyColor(stats.latency)}`}>
            {stats.latency.toFixed(1)}s
          </span>
        </div>
        
        <div className="w-full bg-green-400/20 h-1 rounded-full">
          <div
            className="h-1 bg-gradient-to-r from-green-400 to-orange-500 rounded-full transition-all duration-300"
            style={{ width: `${stats.networkQuality}%` }}
          />
        </div>
      </div>

      {/* Regional Distribution */}
      <div className="border-t border-green-400/20 pt-3">
        <div className="flex items-center space-x-2 mb-2">
          <Globe className="w-3 h-3 text-green-300/60" />
          <span className="text-xs font-bold text-green-300/80">VIEWER REGIONS</span>
        </div>
        
        <div className="space-y-1 text-xs">
          {Object.entries(stats.regions).map(([region, count]) => (
            <div key={region} className="flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <MapPin className="w-2 h-2 text-green-300/60" />
                <span className="text-green-300/80">{region}</span>
              </div>
              <span className="font-bold text-green-400">{count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}