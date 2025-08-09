import { Navbar } from "@/components/layout/navbar"
import { MissionFeed } from "@/components/missions/mission-feed"
import { LiveBattles } from "@/components/battles/live-battles"
import { StatsOverview } from "@/components/dashboard/stats-overview"

export default function Home() {
  return (
    <div className="min-h-screen tactical-grid">
      <Navbar />
      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="hud-border bg-black/50 backdrop-blur-sm p-6">
              <h1 className="text-2xl font-bold mb-2 status-active">
                MISSION CONTROL
              </h1>
              <p className="text-green-300/80 text-sm">
                Operation Badger • Tactical Command Interface
              </p>
            </div>
            <MissionFeed />
          </div>
          
          <div className="space-y-6">
            <StatsOverview />
            <LiveBattles />
          </div>
        </div>
      </main>
    </div>
  )
}
