import { Navbar } from "@/components/layout/navbar"
import { UserProfile } from "@/components/profile/user-profile"
import { UserStats } from "@/components/profile/user-stats"
import { UserBadges } from "@/components/profile/user-badges"
import { RecentActivity } from "@/components/profile/recent-activity"

export default function ProfilePage() {
  return (
    <div className="min-h-screen tactical-grid">
      <Navbar />
      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <UserProfile />
            <UserStats />
            <RecentActivity />
          </div>
          
          <div className="space-y-6">
            <UserBadges />
          </div>
        </div>
      </main>
    </div>
  )
}