import { Navbar } from "@/components/layout/navbar"
import { LeaderboardTable } from "@/components/leaderboard/leaderboard-table"
import { LeaderboardFilters } from "@/components/leaderboard/leaderboard-filters"

export default function LeaderboardPage() {
  return (
    <div className="min-h-screen tactical-grid">
      <Navbar />
      <main className="container mx-auto px-4 py-6">
        <div className="hud-border bg-black/50 backdrop-blur-sm p-6 mb-6">
          <h1 className="text-3xl font-bold mb-2 status-active">
            TACTICAL LEADERBOARD
          </h1>
          <p className="text-green-300/80">
            Global rankings • Updated in real-time • Honor the elite
          </p>
        </div>
        
        <div className="space-y-6">
          <LeaderboardFilters />
          <LeaderboardTable />
        </div>
      </main>
    </div>
  )
}