import { Navbar } from "@/components/layout/navbar"
import { LiveStreamViewer } from "@/components/stream/live-stream-viewer"
import { StreamProvider } from "@/components/providers/stream-provider"

export default function StreamPage() {
  return (
    <StreamProvider>
      <div className="min-h-screen bg-black">
        <Navbar />
        <main className="h-[calc(100vh-64px)]">
          <LiveStreamViewer />
        </main>
      </div>
    </StreamProvider>
  )
}