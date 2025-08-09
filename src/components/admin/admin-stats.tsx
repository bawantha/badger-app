"use client"

import { Users, Target, Sword, TrendingUp, AlertTriangle, CheckCircle } from "lucide-react"

const MOCK_ADMIN_STATS = {
  totalUsers: 1337,
  activeUsers: 892,
  totalMissions: 456,
  activeMissions: 78,
  totalBattles: 2341,
  liveBattles: 12,
  pendingSubmissions: 43,
  flaggedContent: 5
}

export function AdminStats() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <StatCard
        icon={<Users />}
        title="ACTIVE USERS"
        value={MOCK_ADMIN_STATS.activeUsers.toLocaleString()}
        subtitle={`${MOCK_ADMIN_STATS.totalUsers.toLocaleString()} total`}
        color="status-active"
      />
      
      <StatCard
        icon={<Target />}
        title="ACTIVE MISSIONS"
        value={MOCK_ADMIN_STATS.activeMissions}
        subtitle={`${MOCK_ADMIN_STATS.totalMissions} total`}
        color="status-active"
      />
      
      <StatCard
        icon={<Sword />}
        title="LIVE BATTLES"
        value={MOCK_ADMIN_STATS.liveBattles}
        subtitle={`${MOCK_ADMIN_STATS.totalBattles.toLocaleString()} total`}
        color="status-danger"
      />
      
      <StatCard
        icon={<AlertTriangle />}
        title="PENDING REVIEW"
        value={MOCK_ADMIN_STATS.pendingSubmissions}
        subtitle={`${MOCK_ADMIN_STATS.flaggedContent} flagged`}
        color="status-pending"
      />
    </div>
  )
}

function StatCard({ 
  icon, 
  title, 
  value, 
  subtitle, 
  color 
}: {
  icon: React.ReactNode
  title: string
  value: string | number
  subtitle: string
  color: string
}) {
  return (
    <div className="hud-border bg-black/50 backdrop-blur-sm p-4">
      <div className="flex items-center space-x-3 mb-3">
        <div className="text-green-400">{icon}</div>
        <span className="text-sm font-bold text-green-300/80">{title}</span>
      </div>
      <div className={`text-2xl font-bold ${color}`}>{value}</div>
      <div className="text-xs text-green-300/60 mt-1">{subtitle}</div>
    </div>
  )
}