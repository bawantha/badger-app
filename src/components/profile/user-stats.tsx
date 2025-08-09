"use client"

import { TrendingUp, Calendar, Target } from "lucide-react"

export function UserStats() {
  return (
    <div className="hud-border bg-black/50 backdrop-blur-sm p-6">
      <h2 className="text-xl font-bold status-active mb-6">PERFORMANCE METRICS</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="border border-green-400/20 bg-black/30 p-4">
          <div className="flex items-center space-x-2 mb-3">
            <TrendingUp className="w-5 h-5 text-green-400" />
            <span className="font-bold">Points This Month</span>
          </div>
          <div className="text-2xl font-bold status-pending">+450</div>
          <div className="text-xs text-green-300/60 mt-2">+12% from last month</div>
        </div>
        
        <div className="border border-green-400/20 bg-black/30 p-4">
          <div className="flex items-center space-x-2 mb-3">
            <Target className="w-5 h-5 text-green-400" />
            <span className="font-bold">Missions This Week</span>
          </div>
          <div className="text-2xl font-bold status-active">5</div>
          <div className="text-xs text-green-300/60 mt-2">Personal best: 7</div>
        </div>
        
        <div className="border border-green-400/20 bg-black/30 p-4">
          <div className="flex items-center space-x-2 mb-3">
            <Calendar className="w-5 h-5 text-green-400" />
            <span className="font-bold">Days Active</span>
          </div>
          <div className="text-2xl font-bold status-danger">45</div>
          <div className="text-xs text-green-300/60 mt-2">Out of last 60 days</div>
        </div>
      </div>
    </div>
  )
}