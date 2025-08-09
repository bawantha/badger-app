"use client"

import { useState } from "react"
import { 
  Target, 
  Sword, 
  Filter, 
  MapPin, 
  Clock, 
  Users, 
  TrendingUp,
  Radio,
  Camera,
  Video
} from "lucide-react"

const MOCK_MISSIONS = [
  {
    id: "1",
    title: "Mountain Reconnaissance",
    description: "Complete a 5-mile hike and document wildlife encounters",
    location: "San Francisco, CA",
    category: "FITNESS",
    difficulty: "HARD",
    points: 200,
    deadline: new Date(Date.now() + 24 * 60 * 60 * 1000),
    proofType: "PHOTO",
    participants: 15,
    maxParticipants: 50,
    creator: "Command_Alpha",
    type: "MISSION"
  },
  {
    id: "2", 
    title: "Urban Surveillance",
    description: "Monitor and document urban tactical movements",
    location: "New York, NY",
    category: "TACTICAL",
    difficulty: "MEDIUM",
    points: 150,
    deadline: new Date(Date.now() + 48 * 60 * 60 * 1000),
    proofType: "VIDEO",
    participants: 23,
    maxParticipants: 40,
    creator: "Ops_Leader",
    type: "MISSION"
  },
  {
    id: "3",
    title: "Alpha vs Delta Battle",
    description: "Live 1v1 combat training session",
    location: "Chicago, IL",
    category: "BATTLE",
    difficulty: "LIVE",
    points: 500,
    deadline: new Date(Date.now() + 2 * 60 * 60 * 1000),
    proofType: "LIVESTREAM",
    participants: 234,
    maxParticipants: 1000,
    creator: "Battle_Command",
    type: "BATTLE"
  },
  {
    id: "4",
    title: "Desert Training",
    description: "Extreme endurance and survival training",
    location: "Las Vegas, NV", 
    category: "SURVIVAL",
    difficulty: "EXPERT",
    points: 300,
    deadline: new Date(Date.now() + 72 * 60 * 60 * 1000),
    proofType: "VIDEO",
    participants: 8,
    maxParticipants: 20,
    creator: "Desert_Ops",
    type: "MISSION"
  }
]

const CATEGORIES = ["ALL", "FITNESS", "TACTICAL", "BATTLE", "SURVIVAL", "TECH"]
const DIFFICULTIES = ["ALL", "EASY", "MEDIUM", "HARD", "EXPERT", "LIVE"]

export function MissionPanel() {
  const [selectedCategory, setSelectedCategory] = useState("ALL")
  const [selectedDifficulty, setSelectedDifficulty] = useState("ALL")
  const [selectedMission, setSelectedMission] = useState<any>(null)

  const filteredMissions = MOCK_MISSIONS.filter(mission => {
    const categoryMatch = selectedCategory === "ALL" || mission.category === selectedCategory
    const difficultyMatch = selectedDifficulty === "ALL" || mission.difficulty === selectedDifficulty
    return categoryMatch && difficultyMatch
  })

  const timeRemaining = (deadline: Date) => {
    const now = Date.now()
    const remaining = deadline.getTime() - now
    const hours = Math.floor(remaining / (1000 * 60 * 60))
    
    if (hours < 1) {
      const minutes = Math.floor(remaining / (1000 * 60))
      return `${minutes}m`
    } else if (hours < 24) {
      return `${hours}h`
    } else {
      const days = Math.floor(hours / 24)
      return `${days}d`
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'EASY': return 'border-green-400 text-green-400'
      case 'MEDIUM': return 'border-yellow-400 text-yellow-400'
      case 'HARD': return 'border-orange-400 text-orange-400'
      case 'EXPERT': return 'border-red-400 text-red-400'
      case 'LIVE': return 'border-red-500 text-red-500'
      default: return 'border-green-400 text-green-400'
    }
  }

  const getProofIcon = (proofType: string) => {
    switch (proofType) {
      case 'PHOTO': return <Camera className="w-4 h-4" />
      case 'VIDEO': return <Video className="w-4 h-4" />
      case 'LIVESTREAM': return <Radio className="w-4 h-4" />
      default: return <Camera className="w-4 h-4" />
    }
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="hud-border bg-black/90 backdrop-blur-sm p-4 border-b border-green-400/20">
        <h2 className="text-lg font-bold status-active mb-4 flex items-center">
          <Target className="w-5 h-5 mr-2" />
          MISSION BRIEFINGS
        </h2>
        
        {/* Quick Filters */}
        <div className="space-y-3">
          <div>
            <label className="text-xs text-green-300/80 mb-1 block">CATEGORY</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-black/50 border border-green-400/50 text-green-400 px-2 py-1 text-xs"
            >
              {CATEGORIES.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="text-xs text-green-300/80 mb-1 block">DIFFICULTY</label>
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="w-full bg-black/50 border border-green-400/50 text-green-400 px-2 py-1 text-xs"
            >
              {DIFFICULTIES.map(difficulty => (
                <option key={difficulty} value={difficulty}>{difficulty}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Mission Stats */}
      <div className="border-b border-green-400/20 bg-black/50 p-3">
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="text-center">
            <div className="font-bold text-lg status-active">{filteredMissions.length}</div>
            <div className="text-green-300/60">AVAILABLE</div>
          </div>
          <div className="text-center">
            <div className="font-bold text-lg status-danger">
              {filteredMissions.filter(m => m.type === 'BATTLE').length}
            </div>
            <div className="text-green-300/60">LIVE BATTLES</div>
          </div>
        </div>
      </div>

      {/* Mission List */}
      <div className="flex-1 overflow-y-auto">
        <div className="space-y-1">
          {filteredMissions.map((mission) => (
            <div
              key={mission.id}
              className={`p-4 border-l-2 cursor-pointer transition-all hover:bg-green-400/5 ${
                selectedMission?.id === mission.id 
                  ? 'bg-green-400/10 border-l-green-400' 
                  : 'border-l-transparent hover:border-l-green-400/50'
              }`}
              onClick={() => setSelectedMission(mission)}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  {mission.type === 'BATTLE' ? (
                    <Sword className="w-4 h-4 text-red-400" />
                  ) : (
                    <Target className="w-4 h-4 text-green-400" />
                  )}
                  <span className="font-bold text-sm">{mission.title}</span>
                </div>
                
                {mission.difficulty === 'LIVE' && (
                  <div className="w-2 h-2 bg-red-500 rounded-full battle-live"></div>
                )}
              </div>

              <p className="text-xs text-green-300/80 mb-3 line-clamp-2">
                {mission.description}
              </p>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-3 h-3 text-green-300/60" />
                    <span className="text-green-300/80">{mission.location}</span>
                  </div>
                  <span className={`px-2 py-1 border text-xs ${getDifficultyColor(mission.difficulty)}`}>
                    {mission.difficulty}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-3 h-3 text-green-300/60" />
                    <span className="text-green-300/80">{timeRemaining(mission.deadline)}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="w-3 h-3 text-green-300/60" />
                    <span className="text-green-300/80">
                      {mission.participants}/{mission.maxParticipants}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-1">
                    {getProofIcon(mission.proofType)}
                    <span className="text-green-300/80">{mission.proofType}</span>
                  </div>
                  <span className="font-bold status-pending">{mission.points} PTS</span>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-green-400/20 h-1 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-green-400 to-orange-500 transition-all duration-300"
                    style={{ 
                      width: `${(mission.participants / mission.maxParticipants) * 100}%` 
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Selected Mission Details */}
      {selectedMission && (
        <div className="border-t border-green-400/20 bg-black/90 p-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold status-active">MISSION SELECTED</span>
              <span className="text-xs text-green-300/60">
                Created by {selectedMission.creator}
              </span>
            </div>
            
            <div className="space-y-2">
              <button className="w-full py-2 border border-green-400/50 hover:bg-green-400/10 text-sm font-bold transition-colors">
                VIEW ON MAP
              </button>
              <button className="w-full py-2 bg-green-400 text-black hover:bg-green-300 text-sm font-bold transition-colors">
                {selectedMission.type === 'BATTLE' ? 'JOIN BATTLE' : 'ACCEPT MISSION'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}