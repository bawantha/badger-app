"use client"

import { useState } from "react"
import { Plus, Edit, Trash2, Target, Clock } from "lucide-react"

const MOCK_MISSIONS = [
  {
    id: "1",
    title: "Mountain Reconnaissance",
    category: "FITNESS", 
    difficulty: "HARD",
    points: 200,
    submissions: 15,
    status: "ACTIVE"
  },
  {
    id: "2",
    title: "Code Deployment",
    category: "TECH",
    difficulty: "MEDIUM", 
    points: 150,
    submissions: 8,
    status: "ACTIVE"
  }
]

export function MissionManager() {
  const [showCreateForm, setShowCreateForm] = useState(false)

  return (
    <div className="hud-border bg-black/50 backdrop-blur-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold status-active flex items-center">
          <Target className="w-5 h-5 mr-2" />
          MISSION CONTROL
        </h2>
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="flex items-center space-x-2 px-4 py-2 bg-green-400/20 border border-green-400/50 hover:bg-green-400/30 text-green-400 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>CREATE MISSION</span>
        </button>
      </div>

      {showCreateForm && (
        <div className="mb-6 p-4 border border-green-400/30 bg-green-400/5">
          <h3 className="font-bold mb-4">NEW MISSION</h3>
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Mission Title"
              className="bg-black/50 border border-green-400/50 text-green-400 px-3 py-2 text-sm"
            />
            <select className="bg-black/50 border border-green-400/50 text-green-400 px-3 py-2 text-sm">
              <option>FITNESS</option>
              <option>TECH</option>
              <option>TRAINING</option>
            </select>
            <select className="bg-black/50 border border-green-400/50 text-green-400 px-3 py-2 text-sm">
              <option>EASY</option>
              <option>MEDIUM</option>
              <option>HARD</option>
              <option>EXPERT</option>
            </select>
            <input
              type="number"
              placeholder="Points"
              className="bg-black/50 border border-green-400/50 text-green-400 px-3 py-2 text-sm"
            />
          </div>
          <textarea
            placeholder="Mission Description"
            rows={3}
            className="w-full mt-4 bg-black/50 border border-green-400/50 text-green-400 px-3 py-2 text-sm"
          />
          <div className="flex space-x-2 mt-4">
            <button className="px-4 py-2 bg-green-400 text-black hover:bg-green-300 transition-colors">
              CREATE
            </button>
            <button
              onClick={() => setShowCreateForm(false)}
              className="px-4 py-2 border border-green-400/50 hover:bg-green-400/10 transition-colors"
            >
              CANCEL
            </button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {MOCK_MISSIONS.map((mission) => (
          <div key={mission.id} className="p-4 border border-green-400/20 bg-black/30">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold">{mission.title}</h4>
                <div className="flex items-center space-x-4 text-sm text-green-300/80 mt-1">
                  <span>{mission.category}</span>
                  <span>•</span>
                  <span>{mission.difficulty}</span>
                  <span>•</span>
                  <span>{mission.points} pts</span>
                  <span>•</span>
                  <span>{mission.submissions} submissions</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <span className="px-2 py-1 bg-green-400/20 text-green-400 text-xs font-bold">
                  {mission.status}
                </span>
                <button className="p-2 hover:bg-green-400/10 text-green-400 transition-colors">
                  <Edit className="w-4 h-4" />
                </button>
                <button className="p-2 hover:bg-red-400/10 text-red-400 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}