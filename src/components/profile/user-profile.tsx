"use client"

import { useState } from "react"
import { 
  User, 
  Edit, 
  MapPin, 
  Calendar, 
  Shield, 
  Award,
  Trophy,
  Target,
  Sword,
  Flame
} from "lucide-react"

const MOCK_USER_DATA = {
  id: "user_123",
  username: "Alpha_Wolf",
  email: "alpha@badger.com",
  name: "Alex Rodriguez",
  organization: "MILITARY",
  affiliation: "US Army - 82nd Airborne",
  location: "Fort Bragg, NC",
  joinedDate: new Date("2023-01-15"),
  totalPoints: 2850,
  rank: 47,
  missionCount: 23,
  battleWins: 8,
  battleLosses: 3,
  currentStreak: 5,
  longestStreak: 12,
  badges: 15
}

export function UserProfile() {
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: MOCK_USER_DATA.name,
    organization: MOCK_USER_DATA.organization,
    affiliation: MOCK_USER_DATA.affiliation,
    location: MOCK_USER_DATA.location
  })

  const handleSave = () => {
    // TODO: Save to backend
    setIsEditing(false)
  }

  const winRate = MOCK_USER_DATA.battleWins / (MOCK_USER_DATA.battleWins + MOCK_USER_DATA.battleLosses) * 100

  return (
    <div className="hud-border bg-black/50 backdrop-blur-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold status-active">OPERATOR PROFILE</h2>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="flex items-center space-x-2 px-4 py-2 border border-green-400/50 hover:bg-green-400/10 text-sm transition-colors"
        >
          <Edit className="w-4 h-4" />
          <span>{isEditing ? 'CANCEL' : 'EDIT'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="flex items-center space-x-4">
            <div className="w-24 h-24 bg-gradient-to-br from-green-400/20 to-orange-500/20 border-2 border-green-400/50 rounded flex items-center justify-center">
              <User className="w-12 h-12 text-green-400" />
            </div>
            <div>
              <h3 className="text-2xl font-bold status-active">{MOCK_USER_DATA.username}</h3>
              <div className="flex items-center space-x-2 text-sm text-green-300/80">
                <Shield className="w-4 h-4" />
                <span>Rank #{MOCK_USER_DATA.rank}</span>
                <span>•</span>
                <span>{MOCK_USER_DATA.totalPoints.toLocaleString()} points</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {isEditing ? (
              <>
                <div>
                  <label className="block text-sm font-bold status-active mb-2">REAL NAME</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-black/50 border border-green-400/50 text-green-400 px-3 py-2 text-sm focus:border-green-400 focus:outline-none"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-bold status-active mb-2">ORGANIZATION</label>
                  <select
                    value={formData.organization}
                    onChange={(e) => setFormData({...formData, organization: e.target.value})}
                    className="w-full bg-black/50 border border-green-400/50 text-green-400 px-3 py-2 text-sm focus:border-green-400 focus:outline-none"
                  >
                    <option value="MILITARY">Military</option>
                    <option value="VETERANS">Veterans</option>
                    <option value="SPORTS">Sports Organization</option>
                    <option value="NONPROFITS">Non-Profit</option>
                    <option value="SCHOOLS">Educational</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-bold status-active mb-2">AFFILIATION</label>
                  <input
                    type="text"
                    value={formData.affiliation}
                    onChange={(e) => setFormData({...formData, affiliation: e.target.value})}
                    className="w-full bg-black/50 border border-green-400/50 text-green-400 px-3 py-2 text-sm focus:border-green-400 focus:outline-none"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-bold status-active mb-2">LOCATION</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    className="w-full bg-black/50 border border-green-400/50 text-green-400 px-3 py-2 text-sm focus:border-green-400 focus:outline-none"
                  />
                </div>
                
                <button
                  onClick={handleSave}
                  className="w-full py-3 bg-green-400 text-black font-bold hover:bg-green-300 transition-colors"
                >
                  SAVE CHANGES
                </button>
              </>
            ) : (
              <>
                <div className="flex items-center space-x-2 text-green-300/80">
                  <User className="w-4 h-4 text-green-300/60" />
                  <span>{MOCK_USER_DATA.name}</span>
                </div>
                
                <div className="flex items-center space-x-2 text-green-300/80">
                  <Shield className="w-4 h-4 text-green-300/60" />
                  <span>{MOCK_USER_DATA.affiliation}</span>
                </div>
                
                <div className="flex items-center space-x-2 text-green-300/80">
                  <MapPin className="w-4 h-4 text-green-300/60" />
                  <span>{MOCK_USER_DATA.location}</span>
                </div>
                
                <div className="flex items-center space-x-2 text-green-300/80">
                  <Calendar className="w-4 h-4 text-green-300/60" />
                  <span>Joined {MOCK_USER_DATA.joinedDate.toLocaleDateString()}</span>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h4 className="font-bold status-active mb-4">COMBAT STATISTICS</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="border border-green-400/20 bg-black/30 p-3">
                <div className="flex items-center space-x-2 mb-2">
                  <Target className="w-4 h-4 text-green-300/60" />
                  <span className="text-xs text-green-300/60">MISSIONS</span>
                </div>
                <div className="text-xl font-bold status-active">{MOCK_USER_DATA.missionCount}</div>
              </div>
              
              <div className="border border-green-400/20 bg-black/30 p-3">
                <div className="flex items-center space-x-2 mb-2">
                  <Sword className="w-4 h-4 text-green-300/60" />
                  <span className="text-xs text-green-300/60">BATTLES</span>
                </div>
                <div className="text-xl font-bold status-active">
                  {MOCK_USER_DATA.battleWins}W/{MOCK_USER_DATA.battleLosses}L
                </div>
              </div>
              
              <div className="border border-green-400/20 bg-black/30 p-3">
                <div className="flex items-center space-x-2 mb-2">
                  <Trophy className="w-4 h-4 text-green-300/60" />
                  <span className="text-xs text-green-300/60">WIN RATE</span>
                </div>
                <div className="text-xl font-bold status-pending">{Math.round(winRate)}%</div>
              </div>
              
              <div className="border border-green-400/20 bg-black/30 p-3">
                <div className="flex items-center space-x-2 mb-2">
                  <Flame className="w-4 h-4 text-green-300/60" />
                  <span className="text-xs text-green-300/60">STREAK</span>
                </div>
                <div className="text-xl font-bold status-danger">{MOCK_USER_DATA.currentStreak}</div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold status-active mb-4">ACHIEVEMENTS</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 border border-green-400/20 bg-green-400/5">
                <div className="flex items-center space-x-3">
                  <Award className="w-5 h-5 text-green-400" />
                  <span className="text-sm">Longest Streak</span>
                </div>
                <span className="font-bold text-green-400">{MOCK_USER_DATA.longestStreak} missions</span>
              </div>
              
              <div className="flex items-center justify-between p-3 border border-green-400/20 bg-green-400/5">
                <div className="flex items-center space-x-3">
                  <Trophy className="w-5 h-5 text-green-400" />
                  <span className="text-sm">Total Points</span>
                </div>
                <span className="font-bold text-green-400">{MOCK_USER_DATA.totalPoints.toLocaleString()}</span>
              </div>
              
              <div className="flex items-center justify-between p-3 border border-green-400/20 bg-green-400/5">
                <div className="flex items-center space-x-3">
                  <Shield className="w-5 h-5 text-green-400" />
                  <span className="text-sm">Badges Earned</span>
                </div>
                <span className="font-bold text-green-400">{MOCK_USER_DATA.badges}/50</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}