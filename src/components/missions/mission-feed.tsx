"use client"

import { useState } from "react"
import { 
  Target, 
  Clock, 
  Trophy, 
  Filter,
  MapPin,
  Camera,
  Video,
  Radio
} from "lucide-react"

const MOCK_MISSIONS = [
  {
    id: "1",
    title: "Mountain Reconnaissance",
    description: "Complete a 5-mile hike and document wildlife encounters",
    category: "FITNESS",
    difficulty: "HARD",
    points: 200,
    deadline: new Date(Date.now() + 24 * 60 * 60 * 1000),
    proofType: "PHOTO",
    submissions: 15,
    maxSubmissions: 50,
    creator: "Command_Alpha"
  },
  {
    id: "2", 
    title: "Code Deployment",
    description: "Deploy a working application to production environment",
    category: "TECH",
    difficulty: "MEDIUM",
    points: 150,
    deadline: new Date(Date.now() + 48 * 60 * 60 * 1000),
    proofType: "VIDEO",
    submissions: 8,
    maxSubmissions: 25,
    creator: "DevOps_Six"
  },
  {
    id: "3",
    title: "Live Combat Training",
    description: "Stream your training session for tactical review",
    category: "TRAINING", 
    difficulty: "EXPERT",
    points: 500,
    deadline: new Date(Date.now() + 6 * 60 * 60 * 1000),
    proofType: "LIVESTREAM",
    submissions: 3,
    maxSubmissions: 10,
    creator: "Tactical_Lead"
  }
]

const CATEGORIES = ["ALL", "FITNESS", "TECH", "TRAINING", "COMMUNITY"]
const DIFFICULTIES = ["ALL", "EASY", "MEDIUM", "HARD", "EXPERT"]

export function MissionFeed() {
  const [selectedCategory, setSelectedCategory] = useState("ALL")
  const [selectedDifficulty, setSelectedDifficulty] = useState("ALL")
  const [showFilters, setShowFilters] = useState(false)

  const filteredMissions = MOCK_MISSIONS.filter(mission => {
    const categoryMatch = selectedCategory === "ALL" || mission.category === selectedCategory
    const difficultyMatch = selectedDifficulty === "ALL" || mission.difficulty === selectedDifficulty
    return categoryMatch && difficultyMatch
  })

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold status-active">ACTIVE MISSIONS</h2>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center space-x-2 px-3 py-2 border border-green-400/50 hover:bg-green-400/10 text-sm"
        >
          <Filter className="w-4 h-4" />
          <span>FILTERS</span>
        </button>
      </div>

      {showFilters && (
        <div className="hud-border bg-black/30 p-4 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-green-300/80 mb-2 block">CATEGORY</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full bg-black border border-green-400/50 text-green-400 px-3 py-2 text-sm"
              >
                {CATEGORIES.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm text-green-300/80 mb-2 block">DIFFICULTY</label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full bg-black border border-green-400/50 text-green-400 px-3 py-2 text-sm"
              >
                {DIFFICULTIES.map(difficulty => (
                  <option key={difficulty} value={difficulty}>{difficulty}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {filteredMissions.map((mission) => (
          <MissionCard key={mission.id} mission={mission} />
        ))}
      </div>
    </div>
  )
}

function MissionCard({ mission }: { mission: any }) {
  const timeRemaining = mission.deadline.getTime() - Date.now()
  const hoursRemaining = Math.floor(timeRemaining / (1000 * 60 * 60))
  
  const isUrgent = hoursRemaining < 12
  const progress = (mission.submissions / mission.maxSubmissions) * 100

  return (
    <div className="hud-border bg-black/50 backdrop-blur-sm p-6 hover:bg-black/70 transition-colors scan-lines relative">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-green-400/20 to-orange-500/20 border border-green-400/50 flex items-center justify-center">
            <Target className="w-6 h-6 status-active" />
          </div>
          <div>
            <h3 className="font-bold status-active">{mission.title}</h3>
            <p className="text-sm text-green-300/80">{mission.description}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4 text-sm">
          <span className={`px-2 py-1 border ${getDifficultyColor(mission.difficulty)}`}>
            {mission.difficulty}
          </span>
          <span className="status-pending">{mission.points} PTS</span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
        <div className="flex items-center space-x-2">
          <MapPin className="w-4 h-4 text-green-300/60" />
          <span className="text-green-300/80">{mission.category}</span>
        </div>
        
        <div className="flex items-center space-x-2">
          <Clock className={`w-4 h-4 ${isUrgent ? 'text-red-500' : 'text-green-300/60'}`} />
          <span className={isUrgent ? 'status-danger' : 'text-green-300/80'}>
            {hoursRemaining}h remaining
          </span>
        </div>

        <div className="flex items-center space-x-2">
          {mission.proofType === 'PHOTO' && <Camera className="w-4 h-4 text-green-300/60" />}
          {mission.proofType === 'VIDEO' && <Video className="w-4 h-4 text-green-300/60" />}
          {mission.proofType === 'LIVESTREAM' && <Radio className="w-4 h-4 text-red-500" />}
          <span className="text-green-300/80">{mission.proofType}</span>
        </div>

        <div className="flex items-center space-x-2">
          <Trophy className="w-4 h-4 text-green-300/60" />
          <span className="text-green-300/80">
            {mission.submissions}/{mission.maxSubmissions} submissions
          </span>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-xs mb-1">
          <span className="text-green-300/60">Progress</span>
          <span className="text-green-300/60">{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-green-400/20 h-1">
          <div
            className="h-1 bg-gradient-to-r from-green-400 to-orange-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex justify-between items-center">
        <span className="text-xs text-green-300/60">
          Created by {mission.creator}
        </span>
        
        <div className="space-x-2">
          <button className="px-4 py-2 border border-green-400/50 hover:bg-green-400/10 text-sm transition-colors">
            VIEW DETAILS
          </button>
          <button className="px-4 py-2 bg-green-400 text-black hover:bg-green-300 text-sm transition-colors">
            ACCEPT MISSION
          </button>
        </div>
      </div>

      {mission.proofType === 'LIVESTREAM' && (
        <div className="absolute top-4 right-4">
          <div className="battle-live px-2 py-1 text-xs font-bold text-white rounded">
            LIVE
          </div>
        </div>
      )}
    </div>
  )
}

function getDifficultyColor(difficulty: string) {
  switch (difficulty) {
    case 'EASY':
      return 'border-green-400/50 text-green-400'
    case 'MEDIUM':
      return 'border-yellow-400/50 text-yellow-400'
    case 'HARD':
      return 'border-orange-400/50 text-orange-400'
    case 'EXPERT':
      return 'border-red-400/50 text-red-400'
    default:
      return 'border-green-400/50 text-green-400'
  }
}