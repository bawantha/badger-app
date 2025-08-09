"use client"

import { useState } from "react"
import { 
  Crown, 
  Medal, 
  Award, 
  TrendingUp, 
  TrendingDown, 
  Minus,
  Target,
  Sword,
  Flame,
  Users,
  MapPin
} from "lucide-react"

const MOCK_LEADERBOARD_DATA = [
  {
    rank: 1,
    prevRank: 1,
    username: "Alpha_Supreme",
    organization: "MILITARY",
    region: "NORTH_AMERICA",
    totalPoints: 15420,
    missionCount: 127,
    battleWins: 89,
    battleLosses: 23,
    currentStreak: 12,
    longestStreak: 25,
    badges: 45,
    lastActive: new Date(Date.now() - 2 * 60 * 60 * 1000)
  },
  {
    rank: 2,
    prevRank: 3,
    username: "Delta_Commander",
    organization: "VETERANS",
    region: "EUROPE",
    totalPoints: 14850,
    missionCount: 134,
    battleWins: 76,
    battleLosses: 31,
    currentStreak: 8,
    longestStreak: 18,
    badges: 42,
    lastActive: new Date(Date.now() - 30 * 60 * 1000)
  },
  {
    rank: 3,
    prevRank: 2,
    username: "Tactical_Elite",
    organization: "SPORTS",
    region: "ASIA_PACIFIC",
    totalPoints: 14720,
    missionCount: 119,
    battleWins: 82,
    battleLosses: 19,
    currentStreak: 15,
    longestStreak: 22,
    badges: 38,
    lastActive: new Date(Date.now() - 45 * 60 * 1000)
  },
  {
    rank: 4,
    prevRank: 5,
    username: "Bravo_Leader",
    organization: "MILITARY",
    region: "NORTH_AMERICA",
    totalPoints: 13980,
    missionCount: 105,
    battleWins: 71,
    battleLosses: 24,
    currentStreak: 6,
    longestStreak: 19,
    badges: 36,
    lastActive: new Date(Date.now() - 1 * 60 * 60 * 1000)
  },
  {
    rank: 5,
    prevRank: 4,
    username: "Echo_Phantom",
    organization: "NONPROFITS",
    region: "EUROPE",
    totalPoints: 13650,
    missionCount: 112,
    battleWins: 68,
    battleLosses: 27,
    currentStreak: 4,
    longestStreak: 16,
    badges: 33,
    lastActive: new Date(Date.now() - 20 * 60 * 1000)
  }
]

// Add more mock data for demonstration
for (let i = 6; i <= 50; i++) {
  MOCK_LEADERBOARD_DATA.push({
    rank: i,
    prevRank: Math.max(1, i + (Math.random() > 0.5 ? 1 : -1)),
    username: `Operator_${i.toString().padStart(3, '0')}`,
    organization: ['MILITARY', 'VETERANS', 'SPORTS', 'NONPROFITS', 'SCHOOLS'][Math.floor(Math.random() * 5)],
    region: ['NORTH_AMERICA', 'EUROPE', 'ASIA_PACIFIC', 'SOUTH_AMERICA'][Math.floor(Math.random() * 4)],
    totalPoints: Math.floor(13000 - (i * 200) + Math.random() * 400),
    missionCount: Math.floor(100 - i + Math.random() * 20),
    battleWins: Math.floor(60 - i + Math.random() * 15),
    battleLosses: Math.floor(20 + Math.random() * 20),
    currentStreak: Math.floor(Math.random() * 10),
    longestStreak: Math.floor(10 + Math.random() * 15),
    badges: Math.floor(30 - i/2 + Math.random() * 10),
    lastActive: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000)
  })
}

export function LeaderboardTable() {
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(25)

  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentData = MOCK_LEADERBOARD_DATA.slice(startIndex, endIndex)
  const totalPages = Math.ceil(MOCK_LEADERBOARD_DATA.length / itemsPerPage)

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-5 h-5 text-yellow-400" />
      case 2:
        return <Medal className="w-5 h-5 text-gray-300" />
      case 3:
        return <Award className="w-5 h-5 text-orange-400" />
      default:
        return <span className="w-5 h-5 flex items-center justify-center text-sm font-bold">#{rank}</span>
    }
  }

  const getRankChange = (rank: number, prevRank: number) => {
    if (rank < prevRank) {
      return <TrendingUp className="w-4 h-4 text-green-400" />
    } else if (rank > prevRank) {
      return <TrendingDown className="w-4 h-4 text-red-400" />
    } else {
      return <Minus className="w-4 h-4 text-gray-400" />
    }
  }

  const getOrganizationColor = (org: string) => {
    switch (org) {
      case 'MILITARY':
        return 'text-red-400 border-red-400/50'
      case 'VETERANS':
        return 'text-blue-400 border-blue-400/50'
      case 'SPORTS':
        return 'text-orange-400 border-orange-400/50'
      case 'NONPROFITS':
        return 'text-purple-400 border-purple-400/50'
      case 'SCHOOLS':
        return 'text-green-400 border-green-400/50'
      default:
        return 'text-gray-400 border-gray-400/50'
    }
  }

  const timeAgo = (date: Date) => {
    const now = new Date()
    const diffInMs = now.getTime() - date.getTime()
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60))
    
    if (diffInHours < 1) {
      const diffInMinutes = Math.floor(diffInMs / (1000 * 60))
      return `${diffInMinutes}m ago`
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`
    } else {
      const diffInDays = Math.floor(diffInHours / 24)
      return `${diffInDays}d ago`
    }
  }

  return (
    <div className="hud-border bg-black/50 backdrop-blur-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-green-400/20 bg-black/50">
              <th className="text-left p-4 text-sm font-bold status-active">RANK</th>
              <th className="text-left p-4 text-sm font-bold status-active">OPERATOR</th>
              <th className="text-left p-4 text-sm font-bold status-active">POINTS</th>
              <th className="text-left p-4 text-sm font-bold status-active">MISSIONS</th>
              <th className="text-left p-4 text-sm font-bold status-active">BATTLES</th>
              <th className="text-left p-4 text-sm font-bold status-active">STREAK</th>
              <th className="text-left p-4 text-sm font-bold status-active">BADGES</th>
              <th className="text-left p-4 text-sm font-bold status-active">LAST ACTIVE</th>
            </tr>
          </thead>
          <tbody>
            {currentData.map((user, index) => (
              <tr 
                key={user.username}
                className="border-b border-green-400/10 hover:bg-green-400/5 transition-colors"
              >
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-2">
                      {getRankIcon(user.rank)}
                      {getRankChange(user.rank, user.prevRank)}
                    </div>
                  </div>
                </td>
                
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-400/20 to-orange-500/20 border border-green-400/50 rounded flex items-center justify-center">
                      <Users className="w-5 h-5 text-green-400" />
                    </div>
                    <div>
                      <div className="font-bold text-green-400">{user.username}</div>
                      <div className="flex items-center space-x-2 text-xs">
                        <span className={`px-2 py-1 border text-xs ${getOrganizationColor(user.organization)}`}>
                          {user.organization}
                        </span>
                        <span className="text-green-300/60 flex items-center space-x-1">
                          <MapPin className="w-3 h-3" />
                          <span>{user.region.replace('_', ' ')}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </td>
                
                <td className="p-4">
                  <div className="font-bold text-lg status-pending">
                    {user.totalPoints.toLocaleString()}
                  </div>
                </td>
                
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <Target className="w-4 h-4 text-green-300/60" />
                    <span className="font-medium">{user.missionCount}</span>
                  </div>
                </td>
                
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <Sword className="w-4 h-4 text-green-300/60" />
                    <span className="font-medium text-green-400">{user.battleWins}</span>
                    <span className="text-green-300/40">-</span>
                    <span className="font-medium text-red-400">{user.battleLosses}</span>
                  </div>
                  <div className="text-xs text-green-300/60 mt-1">
                    {Math.round((user.battleWins / (user.battleWins + user.battleLosses)) * 100)}% win rate
                  </div>
                </td>
                
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <Flame className="w-4 h-4 text-orange-500" />
                    <span className="font-bold text-orange-500">{user.currentStreak}</span>
                  </div>
                  <div className="text-xs text-green-300/60 mt-1">
                    Best: {user.longestStreak}
                  </div>
                </td>
                
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <Award className="w-4 h-4 text-green-300/60" />
                    <span className="font-medium">{user.badges}</span>
                  </div>
                </td>
                
                <td className="p-4">
                  <div className="text-sm text-green-300/80">
                    {timeAgo(user.lastActive)}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="border-t border-green-400/20 p-4 bg-black/30">
        <div className="flex items-center justify-between">
          <div className="text-sm text-green-300/60">
            Showing {startIndex + 1}-{Math.min(endIndex, MOCK_LEADERBOARD_DATA.length)} of {MOCK_LEADERBOARD_DATA.length} operators
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 border border-green-400/50 hover:bg-green-400/10 text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>
            
            <div className="flex space-x-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const pageNum = Math.max(1, currentPage - 2) + i
                if (pageNum > totalPages) return null
                
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`px-3 py-1 border text-sm transition-colors ${
                      pageNum === currentPage
                        ? 'border-green-400 bg-green-400/20 text-green-400'
                        : 'border-green-400/30 hover:border-green-400/50 text-green-300/80'
                    }`}
                  >
                    {pageNum}
                  </button>
                )
              })}
            </div>
            
            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 border border-green-400/50 hover:bg-green-400/10 text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}