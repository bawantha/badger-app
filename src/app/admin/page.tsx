import { Navbar } from "@/components/layout/navbar"
import { AdminStats } from "@/components/admin/admin-stats"
import { MissionManager } from "@/components/admin/mission-manager"
import { SubmissionReview } from "@/components/admin/submission-review"
import { UserManagement } from "@/components/admin/user-management"

export default function AdminPage() {
  return (
    <div className="min-h-screen tactical-grid">
      <Navbar />
      <main className="container mx-auto px-4 py-6">
        <div className="hud-border bg-black/50 backdrop-blur-sm p-6 mb-6">
          <h1 className="text-3xl font-bold mb-2 status-danger">
            COMMAND CENTER
          </h1>
          <p className="text-green-300/80">
            Administrative Control • Mission Oversight • Platform Management
          </p>
        </div>
        
        <div className="space-y-6">
          <AdminStats />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <MissionManager />
            <SubmissionReview />
          </div>
          
          <UserManagement />
        </div>
      </main>
    </div>
  )
}