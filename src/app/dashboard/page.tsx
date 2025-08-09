"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Navbar } from "@/components/layout/navbar"
import { Shield, Trophy, Target, Users, Zap } from "lucide-react"

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === "loading") return // Still loading
    if (!session) router.push("/auth/signin") // Not signed in
  }, [session, status, router])

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="hud-border bg-black/90 backdrop-blur-sm p-8 text-center">
          <div className="w-12 h-12 mx-auto mb-4 border-2 border-green-400 rounded-full flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-green-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
          <h2 className="text-lg font-bold status-active mb-2">LOADING TACTICAL INTERFACE</h2>
          <p className="text-green-300/80 text-sm">Initializing command center...</p>
        </div>
      </div>
    )
  }

  if (!session) {
    return null // Will redirect
  }

  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="hud-border bg-black/90 backdrop-blur-sm p-6 mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <Shield className="w-8 h-8 text-green-400" />
            <div>
              <h1 className="text-2xl font-bold status-active">
                WELCOME, {session.user?.name?.toUpperCase() || 'OPERATIVE'}
              </h1>
              <p className="text-green-300/80">Tactical Command Center - {session.user?.role || 'USER'} Level Access</p>
            </div>
          </div>
          
          <div className="text-sm text-green-300/60">
            Email: {session.user?.email} • Last Login: {new Date().toLocaleString()}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="hud-border bg-black/50 p-4">
            <div className="flex items-center space-x-3">
              <Trophy className="w-6 h-6 text-orange-500" />
              <div>
                <div className="text-2xl font-bold status-active">0</div>
                <div className="text-sm text-green-300/80">Missions Complete</div>
              </div>
            </div>
          </div>
          
          <div className="hud-border bg-black/50 p-4">
            <div className="flex items-center space-x-3">
              <Target className="w-6 h-6 text-green-400" />
              <div>
                <div className="text-2xl font-bold status-active">0</div>
                <div className="text-sm text-green-300/80">Battle Wins</div>
              </div>
            </div>
          </div>
          
          <div className="hud-border bg-black/50 p-4">
            <div className="flex items-center space-x-3">
              <Users className="w-6 h-6 text-blue-400" />
              <div>
                <div className="text-2xl font-bold status-active">--</div>
                <div className="text-sm text-green-300/80">Global Rank</div>
              </div>
            </div>
          </div>
          
          <div className="hud-border bg-black/50 p-4">
            <div className="flex items-center space-x-3">
              <Zap className="w-6 h-6 text-yellow-400" />
              <div>
                <div className="text-2xl font-bold status-active">100</div>
                <div className="text-sm text-green-300/80">Battle Points</div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="hud-border bg-black/50 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Target className="w-6 h-6 text-green-400" />
              <h2 className="text-xl font-bold status-active">ACTIVE MISSIONS</h2>
            </div>
            <p className="text-green-300/80 mb-4">
              Join tactical missions and complete challenges to earn battle points and climb the ranks.
            </p>
            <button 
              onClick={() => router.push('/missions')}
              className="w-full py-2 hud-border bg-green-400/20 border-green-400/50 hover:bg-green-400/30 text-green-400 font-bold transition-colors"
            >
              BROWSE MISSIONS
            </button>
          </div>
          
          <div className="hud-border bg-black/50 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Zap className="w-6 h-6 text-orange-500" />
              <h2 className="text-xl font-bold status-active">LIVE BATTLES</h2>
            </div>
            <p className="text-green-300/80 mb-4">
              Watch live tactical battles, vote for winners, and learn from top operatives.
            </p>
            <button 
              onClick={() => router.push('/stream')}
              className="w-full py-2 hud-border bg-orange-400/20 border-orange-400/50 hover:bg-orange-400/30 text-orange-400 font-bold transition-colors"
            >
              JOIN STREAM
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}