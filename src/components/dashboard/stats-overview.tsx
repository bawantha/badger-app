"use client"

import { 
  Trophy, 
  Target, 
  Sword, 
  TrendingUp, 
  Award,
  Flame
} from "lucide-react"

const MOCK_USER_STATS = {
  totalPoints: 2850,
  missionCount: 23,
  battleWins: 8,
  battleLosses: 3,
  currentStreak: 5,
  longestStreak: 12,
  rank: 47,
  totalUsers: 1337,
  badges: [
    { id: "1", name: "First Mission", rarity: "COMMON" },
    { id: "2", name: "Battle Winner", rarity: "RARE" },
    { id: "3", name: "Streak Master", rarity: "EPIC" },
  ]
}

export function StatsOverview() {
  const winRate = MOCK_USER_STATS.battleWins / (MOCK_USER_STATS.battleWins + MOCK_USER_STATS.battleLosses) * 100

  return (
    <div className="hud-border bg-black/50 backdrop-blur-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold status-active flex items-center">
          <Trophy className="w-5 h-5 mr-2" />
          OPERATOR STATS
        </h2>
        <div className="text-xs text-green-300/60">
          RANK #{MOCK_USER_STATS.rank}/{MOCK_USER_STATS.totalUsers}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <StatCard 
          icon={<Target />}
          label="MISSIONS"
          value={MOCK_USER_STATS.missionCount}
          color="status-active"
        />
        
        <StatCard 
          icon={<Trophy />}
          label="POINTS"
          value={MOCK_USER_STATS.totalPoints.toLocaleString()}
          color="status-pending"
        />
        
        <StatCard 
          icon={<Sword />}
          label="BATTLES"
          value={`${MOCK_USER_STATS.battleWins}W/${MOCK_USER_STATS.battleLosses}L`}
          color="text-blue-400"
        />
        
        <StatCard 
          icon={<TrendingUp />}
          label="WIN RATE"
          value={`${Math.round(winRate)}%`}
          color={winRate > 60 ? "status-active" : "status-pending"}
        />
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Flame className="w-4 h-4 status-danger" />
            <span className="text-sm font-medium">Current Streak</span>
          </div>
          <span className="text-lg font-bold status-danger">
            {MOCK_USER_STATS.currentStreak}
          </span>
        </div>

        <div className="flex items-center justify-between text-sm text-green-300/60">
          <span>Longest Streak</span>
          <span>{MOCK_USER_STATS.longestStreak}</span>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-green-400/20">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold status-active">RECENT BADGES</h3>
          <span className="text-xs text-green-300/60">
            {MOCK_USER_STATS.badges.length}/50
          </span>
        </div>
        
        <div className="flex space-x-2">
          {MOCK_USER_STATS.badges.map((badge) => (
            <div
              key={badge.id}
              className={`w-8 h-8 rounded border flex items-center justify-center ${getBadgeColor(badge.rarity)}`}
            >
              <Award className="w-4 h-4" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function StatCard({ 
  icon, 
  label, 
  value, 
  color 
}: { 
  icon: React.ReactNode
  label: string
  value: string | number
  color: string 
}) {
  return (
    <div className="border border-green-400/20 bg-black/30 p-3">
      <div className="flex items-center space-x-2 mb-2">
        <div className="text-green-300/60 w-4 h-4">{icon}</div>
        <span className="text-xs text-green-300/60">{label}</span>
      </div>
      <div className={`text-lg font-bold ${color}`}>
        {value}
      </div>
    </div>
  )
}

function getBadgeColor(rarity: string) {
  switch (rarity) {
    case 'COMMON':
      return 'border-gray-400 text-gray-400'
    case 'RARE':
      return 'border-blue-400 text-blue-400'
    case 'EPIC':
      return 'border-purple-400 text-purple-400'
    case 'LEGENDARY':
      return 'border-orange-400 text-orange-400'
    default:
      return 'border-green-400 text-green-400'
  }
}