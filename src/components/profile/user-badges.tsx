"use client"

import { Award, Lock } from "lucide-react"

const MOCK_BADGES = [
  { id: "1", name: "First Mission", description: "Complete your first mission", rarity: "COMMON", unlocked: true },
  { id: "2", name: "Battle Winner", description: "Win your first 1v1 battle", rarity: "RARE", unlocked: true },
  { id: "3", name: "Streak Master", description: "Maintain a 10-mission streak", rarity: "EPIC", unlocked: true },
  { id: "4", name: "Live Streamer", description: "Complete a livestream mission", rarity: "RARE", unlocked: true },
  { id: "5", name: "Point Master", description: "Earn 5,000 total points", rarity: "LEGENDARY", unlocked: false },
  { id: "6", name: "Battle Lord", description: "Win 25 ranked battles", rarity: "EPIC", unlocked: false },
]

export function UserBadges() {
  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'COMMON': return 'border-gray-400 text-gray-400'
      case 'RARE': return 'border-blue-400 text-blue-400'
      case 'EPIC': return 'border-purple-400 text-purple-400'
      case 'LEGENDARY': return 'border-orange-400 text-orange-400'
      default: return 'border-green-400 text-green-400'
    }
  }

  return (
    <div className="hud-border bg-black/50 backdrop-blur-sm p-6">
      <h2 className="text-xl font-bold status-active mb-6">BADGES & ACHIEVEMENTS</h2>
      <div className="grid grid-cols-2 gap-4">
        {MOCK_BADGES.map((badge) => (
          <div
            key={badge.id}
            className={`p-4 border transition-colors ${
              badge.unlocked 
                ? `${getRarityColor(badge.rarity)} bg-current/10` 
                : 'border-gray-600 bg-gray-600/5 opacity-50'
            }`}
          >
            <div className="flex items-center space-x-2 mb-2">
              {badge.unlocked ? (
                <Award className="w-6 h-6" />
              ) : (
                <Lock className="w-6 h-6 text-gray-500" />
              )}
              <span className="font-bold text-sm">{badge.name}</span>
            </div>
            <p className="text-xs text-green-300/60 mb-2">{badge.description}</p>
            <span className={`text-xs px-2 py-1 border ${getRarityColor(badge.rarity)}`}>
              {badge.rarity}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}