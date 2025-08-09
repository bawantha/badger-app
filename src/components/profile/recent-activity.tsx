"use client"

import { Target, Sword, Trophy, Clock } from "lucide-react"

const MOCK_ACTIVITIES = [
  {
    id: "1",
    type: "MISSION_COMPLETED",
    description: "Completed 'Mountain Reconnaissance' mission",
    points: 200,
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000)
  },
  {
    id: "2", 
    type: "BATTLE_WON",
    description: "Won battle against Delta_Force",
    points: 150,
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000)
  },
  {
    id: "3",
    type: "BADGE_EARNED",
    description: "Earned 'Streak Master' badge",
    points: 100,
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000)
  },
  {
    id: "4",
    type: "MISSION_COMPLETED", 
    description: "Completed 'Code Deployment' mission",
    points: 150,
    timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000)
  }
]

export function RecentActivity() {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'MISSION_COMPLETED': return <Target className="w-4 h-4 text-green-400" />
      case 'BATTLE_WON': return <Sword className="w-4 h-4 text-blue-400" />
      case 'BADGE_EARNED': return <Trophy className="w-4 h-4 text-orange-400" />
      default: return <Clock className="w-4 h-4 text-gray-400" />
    }
  }

  const timeAgo = (date: Date) => {
    const hours = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60))
    return `${hours}h ago`
  }

  return (
    <div className="hud-border bg-black/50 backdrop-blur-sm p-6">
      <h2 className="text-xl font-bold status-active mb-6">RECENT ACTIVITY</h2>
      <div className="space-y-4">
        {MOCK_ACTIVITIES.map((activity) => (
          <div key={activity.id} className="flex items-center justify-between p-4 border border-green-400/20 bg-black/30">
            <div className="flex items-center space-x-3">
              {getActivityIcon(activity.type)}
              <div>
                <div className="text-sm font-medium">{activity.description}</div>
                <div className="text-xs text-green-300/60">{timeAgo(activity.timestamp)}</div>
              </div>
            </div>
            <div className="text-sm font-bold status-pending">+{activity.points}</div>
          </div>
        ))}
      </div>
    </div>
  )
}