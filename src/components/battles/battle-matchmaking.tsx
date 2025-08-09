"use client"

import { useState, useEffect } from "react"
import { 
  Sword, 
  Users, 
  Target, 
  Clock, 
  Zap,
  Trophy,
  Shield,
  X,
  CheckCircle
} from "lucide-react"

interface BattleMatchmakingProps {
  onClose: () => void
  onMatchFound: (battle: any) => void
}

const BATTLE_TYPES = [
  {
    id: "FITNESS_CHALLENGE",
    name: "Fitness Challenge",
    description: "Physical training competition",
    icon: <Shield />,
    estimatedTime: "15-30 min"
  },
  {
    id: "SPEED_CODING",
    name: "Speed Coding",
    description: "Code faster, code better",
    icon: <Zap />,
    estimatedTime: "10-20 min"
  },
  {
    id: "TACTICAL_DRILL",
    name: "Tactical Drill",
    description: "Military-style exercises",
    icon: <Target />,
    estimatedTime: "20-45 min"
  }
]

const MOCK_OPPONENTS = [
  {
    id: "1",
    username: "Alpha_Wolf",
    rank: 245,
    winRate: 78,
    totalBattles: 45,
    avatar: "/avatars/1.jpg",
    isOnline: true
  },
  {
    id: "2", 
    username: "Delta_Force",
    rank: 312,
    winRate: 65,
    totalBattles: 38,
    avatar: "/avatars/2.jpg",
    isOnline: true
  },
  {
    id: "3",
    username: "Bravo_Six",
    rank: 189,
    winRate: 82,
    totalBattles: 67,
    avatar: "/avatars/3.jpg",
    isOnline: false
  }
]

export function BattleMatchmaking({ onClose, onMatchFound }: BattleMatchmakingProps) {
  const [selectedBattleType, setSelectedBattleType] = useState<string | null>(null)
  const [isRanked, setIsRanked] = useState(true)
  const [isSearching, setIsSearching] = useState(false)
  const [searchTime, setSearchTime] = useState(0)
  const [availableOpponents, setAvailableOpponents] = useState(MOCK_OPPONENTS)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isSearching) {
      interval = setInterval(() => {
        setSearchTime(prev => prev + 1)
        
        // Simulate finding match after 3-8 seconds
        if (searchTime > 3 && Math.random() > 0.7) {
          const opponent = availableOpponents.find(op => op.isOnline)
          if (opponent) {
            const battle = {
              id: Date.now().toString(),
              opponent,
              battleType: selectedBattleType,
              isRanked,
              startTime: new Date(Date.now() + 60000) // Start in 1 minute
            }
            onMatchFound(battle)
          }
        }
      }, 1000)
    }
    
    return () => clearInterval(interval)
  }, [isSearching, searchTime, availableOpponents, selectedBattleType, isRanked, onMatchFound])

  const startMatchmaking = () => {
    if (!selectedBattleType) return
    setIsSearching(true)
    setSearchTime(0)
  }

  const cancelSearch = () => {
    setIsSearching(false)
    setSearchTime(0)
  }

  const challengeDirectly = (opponent: any) => {
    const battle = {
      id: Date.now().toString(),
      opponent,
      battleType: selectedBattleType,
      isRanked,
      startTime: new Date(Date.now() + 60000),
      isDirect: true
    }
    onMatchFound(battle)
  }

  if (isSearching) {
    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="hud-border bg-black/90 backdrop-blur-sm p-8 max-w-md w-full mx-4 text-center">
          <div className="mb-6">
            <div className="w-16 h-16 mx-auto mb-4 border-2 border-green-400 rounded-full flex items-center justify-center">
              <div className="w-8 h-8 border-2 border-green-400 border-t-transparent rounded-full animate-spin"></div>
            </div>
            <h2 className="text-xl font-bold status-active mb-2">SEARCHING FOR OPPONENT</h2>
            <p className="text-green-300/80 text-sm">
              Battle Type: {BATTLE_TYPES.find(bt => bt.id === selectedBattleType)?.name}
            </p>
          </div>

          <div className="space-y-4">
            <div className="text-center">
              <div className="text-2xl font-bold status-pending">
                {Math.floor(searchTime / 60)}:{(searchTime % 60).toString().padStart(2, '0')}
              </div>
              <div className="text-xs text-green-300/60">Search Time</div>
            </div>

            <div className="space-y-2 text-sm text-green-300/80">
              <div className="flex items-center justify-between">
                <span>Queue Position:</span>
                <span className="status-pending">#3</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Estimated Wait:</span>
                <span>2-5 minutes</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Mode:</span>
                <span className={isRanked ? 'status-danger' : 'status-active'}>
                  {isRanked ? 'RANKED' : 'CASUAL'}
                </span>
              </div>
            </div>

            <div className="pt-4 space-y-2">
              <button
                onClick={cancelSearch}
                className="w-full py-3 border border-red-400/50 text-red-400 hover:bg-red-400/10 font-bold transition-colors"
              >
                CANCEL SEARCH
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="hud-border bg-black/90 backdrop-blur-sm max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-red-500/20 to-orange-500/20 border border-red-400/50 flex items-center justify-center">
                <Sword className="w-6 h-6 text-red-400" />
              </div>
              <div>
                <h2 className="text-xl font-bold status-active">BATTLE MATCHMAKING</h2>
                <p className="text-sm text-green-300/80">Challenge opponents in 1v1 combat</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-green-300/60 hover:text-red-400 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold status-active mb-4">SELECT BATTLE TYPE</h3>
                <div className="space-y-3">
                  {BATTLE_TYPES.map((battleType) => (
                    <div
                      key={battleType.id}
                      className={`p-4 border cursor-pointer transition-all ${
                        selectedBattleType === battleType.id
                          ? 'border-green-400 bg-green-400/10'
                          : 'border-green-400/20 hover:border-green-400/50 hover:bg-green-400/5'
                      }`}
                      onClick={() => setSelectedBattleType(battleType.id)}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="text-green-400">
                          {battleType.icon}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold">{battleType.name}</h4>
                          <p className="text-sm text-green-300/80">{battleType.description}</p>
                          <div className="flex items-center space-x-4 mt-2 text-xs text-green-300/60">
                            <span>Duration: {battleType.estimatedTime}</span>
                          </div>
                        </div>
                        {selectedBattleType === battleType.id && (
                          <CheckCircle className="w-5 h-5 text-green-400" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold status-active mb-4">BATTLE MODE</h3>
                <div className="space-y-3">
                  <div
                    className={`p-4 border cursor-pointer transition-all ${
                      isRanked
                        ? 'border-red-400 bg-red-400/10'
                        : 'border-green-400/20 hover:border-green-400/50'
                    }`}
                    onClick={() => setIsRanked(true)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-bold text-red-400">RANKED BATTLE</h4>
                        <p className="text-sm text-green-300/80">Affects your ranking and stats</p>
                      </div>
                      {isRanked && <CheckCircle className="w-5 h-5 text-red-400" />}
                    </div>
                  </div>
                  
                  <div
                    className={`p-4 border cursor-pointer transition-all ${
                      !isRanked
                        ? 'border-green-400 bg-green-400/10'
                        : 'border-green-400/20 hover:border-green-400/50'
                    }`}
                    onClick={() => setIsRanked(false)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-bold">CASUAL BATTLE</h4>
                        <p className="text-sm text-green-300/80">Practice without affecting rank</p>
                      </div>
                      {!isRanked && <CheckCircle className="w-5 h-5 text-green-400" />}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={startMatchmaking}
                  disabled={!selectedBattleType}
                  className="w-full py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold hover:from-red-400 hover:to-orange-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
                >
                  <Sword className="w-5 h-5" />
                  <span>START MATCHMAKING</span>
                </button>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold status-active mb-4">AVAILABLE OPPONENTS</h3>
              <div className="space-y-3">
                {availableOpponents.map((opponent) => (
                  <div
                    key={opponent.id}
                    className="p-4 border border-green-400/20 bg-black/30 hover:bg-black/50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="relative">
                          <div className="w-10 h-10 bg-gradient-to-br from-green-400/20 to-orange-500/20 border border-green-400/50 rounded flex items-center justify-center">
                            <Users className="w-5 h-5" />
                          </div>
                          <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border border-black ${
                            opponent.isOnline ? 'bg-green-400' : 'bg-gray-500'
                          }`} />
                        </div>
                        <div>
                          <h4 className="font-bold">{opponent.username}</h4>
                          <div className="flex items-center space-x-3 text-xs text-green-300/60">
                            <span>Rank #{opponent.rank}</span>
                            <span>•</span>
                            <span>{opponent.winRate}% Win Rate</span>
                            <span>•</span>
                            <span>{opponent.totalBattles} Battles</span>
                          </div>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => challengeDirectly(opponent)}
                        disabled={!opponent.isOnline || !selectedBattleType}
                        className="px-4 py-2 border border-orange-400/50 text-orange-400 hover:bg-orange-400/10 text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        CHALLENGE
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-4 p-4 border border-green-400/20 bg-green-400/5">
                <div className="flex items-center space-x-2 mb-2">
                  <Trophy className="w-4 h-4 text-green-400" />
                  <span className="text-sm font-bold">BATTLE REWARDS</span>
                </div>
                <div className="text-xs text-green-300/80 space-y-1">
                  <div>Winner: +50-200 points (based on difficulty)</div>
                  <div>Ranked Win: +15 ELO rating</div>
                  <div>Participation: +10 points minimum</div>
                  <div>Streak Bonus: Up to +50% extra points</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}