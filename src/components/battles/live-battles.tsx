"use client"

import { useState } from "react"
import { Sword, Eye, Users, Clock, Play } from "lucide-react"

const MOCK_BATTLES = [
  {
    id: "1",
    user1: { username: "Alpha_Wolf", avatar: "/avatars/1.jpg" },
    user2: { username: "Delta_Force", avatar: "/avatars/2.jpg" },
    mission: "Push-up Challenge",
    status: "LIVE",
    viewers: 234,
    startTime: new Date(Date.now() - 15 * 60 * 1000),
    user1Score: 47,
    user2Score: 52
  },
  {
    id: "2", 
    user1: { username: "Bravo_Six", avatar: "/avatars/3.jpg" },
    user2: { username: "Echo_One", avatar: "/avatars/4.jpg" },
    mission: "Code Debug Race",
    status: "SCHEDULED", 
    viewers: 0,
    startTime: new Date(Date.now() + 30 * 60 * 1000),
    user1Score: 0,
    user2Score: 0
  },
  {
    id: "3",
    user1: { username: "Charlie_Two", avatar: "/avatars/5.jpg" },
    user2: { username: "Foxtrot_Seven", avatar: "/avatars/6.jpg" },
    mission: "Tactical Drill",
    status: "COMPLETED",
    viewers: 156,
    startTime: new Date(Date.now() - 2 * 60 * 60 * 1000),
    user1Score: 89,
    user2Score: 76,
    winnerId: "user1"
  }
]

export function LiveBattles() {
  const [selectedStatus, setSelectedStatus] = useState("ALL")

  const filteredBattles = MOCK_BATTLES.filter(battle => {
    return selectedStatus === "ALL" || battle.status === selectedStatus
  })

  return (
    <div className="hud-border bg-black/50 backdrop-blur-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold status-active flex items-center">
          <Sword className="w-5 h-5 mr-2" />
          BATTLE STATUS
        </h2>
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="bg-black border border-green-400/50 text-green-400 px-2 py-1 text-xs"
        >
          <option value="ALL">ALL</option>
          <option value="LIVE">LIVE</option>
          <option value="SCHEDULED">SCHEDULED</option>
          <option value="COMPLETED">COMPLETED</option>
        </select>
      </div>

      <div className="space-y-3">
        {filteredBattles.map((battle) => (
          <BattleCard key={battle.id} battle={battle} />
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-green-400/20">
        <button className="w-full py-3 bg-gradient-to-r from-green-400 to-orange-500 text-black font-bold hover:from-green-300 hover:to-orange-400 transition-colors">
          QUEUE FOR BATTLE
        </button>
      </div>
    </div>
  )
}

function BattleCard({ battle }: { battle: any }) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'LIVE':
        return 'status-danger battle-live'
      case 'SCHEDULED':
        return 'status-pending'
      case 'COMPLETED':
        return 'text-green-300/60'
      default:
        return 'text-green-300/60'
    }
  }

  const getTimeDisplay = () => {
    if (battle.status === 'LIVE') {
      const elapsed = Math.floor((Date.now() - battle.startTime.getTime()) / (1000 * 60))
      return `${elapsed}m elapsed`
    }
    if (battle.status === 'SCHEDULED') {
      const remaining = Math.floor((battle.startTime.getTime() - Date.now()) / (1000 * 60))
      return `in ${remaining}m`
    }
    return 'completed'
  }

  return (
    <div className="border border-green-400/20 bg-black/30 p-4 hover:bg-black/50 transition-colors">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <div className={`px-2 py-1 text-xs font-bold ${getStatusColor(battle.status)} border border-current rounded`}>
            {battle.status}
          </div>
          {battle.status === 'LIVE' && (
            <div className="flex items-center space-x-1 text-xs text-green-300/60">
              <Eye className="w-3 h-3" />
              <span>{battle.viewers}</span>
            </div>
          )}
        </div>
        
        <div className="flex items-center space-x-1 text-xs text-green-300/60">
          <Clock className="w-3 h-3" />
          <span>{getTimeDisplay()}</span>
        </div>
      </div>

      <div className="text-xs text-green-300/80 mb-3">
        {battle.mission}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">{battle.user1.username}</span>
            <span className="text-lg font-bold status-active">{battle.user1Score}</span>
          </div>
        </div>

        <div className="mx-4 text-green-300/40">VS</div>

        <div className="flex-1">
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold status-active">{battle.user2Score}</span>
            <span className="text-sm font-medium">{battle.user2.username}</span>
          </div>
        </div>
      </div>

      {battle.status === 'COMPLETED' && battle.winnerId && (
        <div className="mt-3 pt-2 border-t border-green-400/20 text-center">
          <span className="text-xs status-active">
            Winner: {battle.winnerId === 'user1' ? battle.user1.username : battle.user2.username}
          </span>
        </div>
      )}

      {battle.status === 'LIVE' && (
        <div className="mt-3">
          <button className="w-full py-2 border border-green-400/50 hover:bg-green-400/10 text-sm flex items-center justify-center space-x-2 transition-colors">
            <Play className="w-4 h-4" />
            <span>WATCH LIVE</span>
          </button>
        </div>
      )}
    </div>
  )
}