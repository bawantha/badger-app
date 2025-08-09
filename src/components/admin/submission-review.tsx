"use client"

import { CheckCircle, X, Flag, Eye } from "lucide-react"

const MOCK_SUBMISSIONS = [
  {
    id: "1",
    user: "Alpha_Wolf",
    mission: "Mountain Reconnaissance", 
    type: "PHOTO",
    status: "PENDING",
    timestamp: new Date(Date.now() - 30 * 60 * 1000)
  },
  {
    id: "2",
    user: "Delta_Force", 
    mission: "Code Deployment",
    type: "VIDEO",
    status: "PENDING",
    timestamp: new Date(Date.now() - 45 * 60 * 1000)
  }
]

export function SubmissionReview() {
  const timeAgo = (date: Date) => {
    const minutes = Math.floor((Date.now() - date.getTime()) / (1000 * 60))
    return `${minutes}m ago`
  }

  return (
    <div className="hud-border bg-black/50 backdrop-blur-sm p-6">
      <h2 className="text-lg font-bold status-active mb-6 flex items-center">
        <Eye className="w-5 h-5 mr-2" />
        SUBMISSION REVIEW
      </h2>
      
      <div className="space-y-4">
        {MOCK_SUBMISSIONS.map((submission) => (
          <div key={submission.id} className="p-4 border border-orange-400/30 bg-orange-400/5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="font-bold">{submission.user}</div>
                <div className="text-sm text-green-300/80">{submission.mission}</div>
              </div>
              <div className="text-xs text-green-300/60">{timeAgo(submission.timestamp)}</div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="px-2 py-1 bg-orange-400/20 text-orange-400 text-xs">
                  {submission.type}
                </span>
                <span className="px-2 py-1 bg-yellow-400/20 text-yellow-400 text-xs">
                  {submission.status}
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <button className="p-2 bg-green-400/20 hover:bg-green-400/30 text-green-400 transition-colors">
                  <CheckCircle className="w-4 h-4" />
                </button>
                <button className="p-2 bg-red-400/20 hover:bg-red-400/30 text-red-400 transition-colors">
                  <X className="w-4 h-4" />
                </button>
                <button className="p-2 bg-orange-400/20 hover:bg-orange-400/30 text-orange-400 transition-colors">
                  <Flag className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 text-center">
        <button className="px-6 py-2 border border-green-400/50 hover:bg-green-400/10 text-sm transition-colors">
          VIEW ALL SUBMISSIONS
        </button>
      </div>
    </div>
  )
}