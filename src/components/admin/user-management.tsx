"use client"

import { Users, Shield, Ban, Search } from "lucide-react"

const MOCK_USERS = [
  {
    id: "1",
    username: "Alpha_Wolf",
    email: "alpha@badger.com",
    role: "USER",
    status: "ACTIVE",
    lastActive: new Date(Date.now() - 2 * 60 * 60 * 1000),
    totalPoints: 2850
  },
  {
    id: "2", 
    username: "Delta_Commander",
    email: "delta@badger.com",
    role: "ORGANIZER",
    status: "ACTIVE", 
    lastActive: new Date(Date.now() - 30 * 60 * 1000),
    totalPoints: 14850
  }
]

export function UserManagement() {
  const timeAgo = (date: Date) => {
    const hours = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60))
    return `${hours}h ago`
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'ADMIN': return 'text-red-400 border-red-400/50'
      case 'ORGANIZER': return 'text-orange-400 border-orange-400/50' 
      case 'USER': return 'text-green-400 border-green-400/50'
      default: return 'text-gray-400 border-gray-400/50'
    }
  }

  return (
    <div className="hud-border bg-black/50 backdrop-blur-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold status-active flex items-center">
          <Users className="w-5 h-5 mr-2" />
          USER MANAGEMENT
        </h2>
        
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-green-400/60" />
            <input
              type="text"
              placeholder="Search users..."
              className="pl-10 pr-4 py-2 bg-black/50 border border-green-400/50 text-green-400 text-sm focus:border-green-400 focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-green-400/20">
              <th className="text-left p-3 text-sm font-bold text-green-400">USERNAME</th>
              <th className="text-left p-3 text-sm font-bold text-green-400">EMAIL</th>
              <th className="text-left p-3 text-sm font-bold text-green-400">ROLE</th>
              <th className="text-left p-3 text-sm font-bold text-green-400">STATUS</th>
              <th className="text-left p-3 text-sm font-bold text-green-400">LAST ACTIVE</th>
              <th className="text-left p-3 text-sm font-bold text-green-400">POINTS</th>
              <th className="text-left p-3 text-sm font-bold text-green-400">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_USERS.map((user) => (
              <tr key={user.id} className="border-b border-green-400/10 hover:bg-green-400/5">
                <td className="p-3 font-bold">{user.username}</td>
                <td className="p-3 text-green-300/80">{user.email}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 border text-xs ${getRoleColor(user.role)}`}>
                    {user.role}
                  </span>
                </td>
                <td className="p-3">
                  <span className="px-2 py-1 bg-green-400/20 text-green-400 text-xs">
                    {user.status}
                  </span>
                </td>
                <td className="p-3 text-green-300/80">{timeAgo(user.lastActive)}</td>
                <td className="p-3 font-bold status-pending">{user.totalPoints.toLocaleString()}</td>
                <td className="p-3">
                  <div className="flex items-center space-x-2">
                    <button className="p-1 hover:bg-orange-400/10 text-orange-400 transition-colors">
                      <Shield className="w-4 h-4" />
                    </button>
                    <button className="p-1 hover:bg-red-400/10 text-red-400 transition-colors">
                      <Ban className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}