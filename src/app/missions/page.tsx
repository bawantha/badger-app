import { Navbar } from "@/components/layout/navbar"
import { TacticalMap } from "@/components/missions/tactical-map"
import { MissionPanel } from "@/components/missions/mission-panel"

export default function MissionsPage() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <main className="h-[calc(100vh-64px)] relative">
        <div className="grid grid-cols-1 lg:grid-cols-3 h-full">
          <div className="lg:col-span-2 relative">
            <TacticalMap />
            
            {/* Map overlay UI */}
            <div className="absolute top-4 left-4 right-4 z-10">
              <div className="hud-border bg-black/90 backdrop-blur-sm p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-xl font-bold status-active">TACTICAL COMMAND MAP</h1>
                    <p className="text-sm text-green-300/80">
                      Global Mission Deployment • Real-time Intelligence
                    </p>
                  </div>
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                      <span className="text-green-300/80">Active Missions</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-orange-400 rounded-full"></div>
                      <span className="text-green-300/80">High Priority</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                      <span className="text-green-300/80">Live Battles</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom control panel */}
            <div className="absolute bottom-4 left-4 right-4 z-10">
              <div className="hud-border bg-black/90 backdrop-blur-sm p-3">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-6">
                    <div>
                      <span className="text-green-300/60">GLOBAL MISSIONS: </span>
                      <span className="font-bold status-active">247</span>
                    </div>
                    <div>
                      <span className="text-green-300/60">ACTIVE OPERATORS: </span>
                      <span className="font-bold status-pending">1,337</span>
                    </div>
                    <div>
                      <span className="text-green-300/60">LIVE BATTLES: </span>
                      <span className="font-bold status-danger">12</span>
                    </div>
                  </div>
                  <div className="text-green-300/60">
                    Last Updated: {new Date().toLocaleTimeString()}
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-black/80 border-l border-green-400/20 overflow-hidden">
            <MissionPanel />
          </div>
        </div>
      </main>
    </div>
  )
}