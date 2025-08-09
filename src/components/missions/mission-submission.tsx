"use client"

import { useState, useRef } from "react"
import { 
  Upload, 
  Camera, 
  Video, 
  Radio, 
  X, 
  Check,
  AlertTriangle,
  Play
} from "lucide-react"

interface MissionSubmissionProps {
  mission: {
    id: string
    title: string
    proofType: "PHOTO" | "VIDEO" | "LIVESTREAM"
    description: string
    points: number
  }
  onClose: () => void
  onSubmit: (submission: any) => void
}

export function MissionSubmission({ mission, onClose, onSubmit }: MissionSubmissionProps) {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [caption, setCaption] = useState("")
  const [notes, setNotes] = useState("")
  const [isUploading, setIsUploading] = useState(false)
  const [isLiveStreaming, setIsLiveStreaming] = useState(false)
  const [streamUrl, setStreamUrl] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
      
      // Create preview for images and videos
      const fileUrl = URL.createObjectURL(selectedFile)
      setPreview(fileUrl)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsUploading(true)

    try {
      // Simulate upload process
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const submission = {
        missionId: mission.id,
        proofUrl: preview || streamUrl,
        caption,
        notes,
        proofType: mission.proofType,
        isLive: isLiveStreaming
      }
      
      onSubmit(submission)
      onClose()
    } catch (error) {
      console.error('Upload failed:', error)
    } finally {
      setIsUploading(false)
    }
  }

  const startLiveStream = async () => {
    setIsLiveStreaming(true)
    // Simulate getting stream URL
    setTimeout(() => {
      setStreamUrl(`https://stream.badger.com/live/${Date.now()}`)
    }, 1000)
  }

  const getProofTypeIcon = () => {
    switch (mission.proofType) {
      case 'PHOTO':
        return <Camera className="w-5 h-5" />
      case 'VIDEO':
        return <Video className="w-5 h-5" />
      case 'LIVESTREAM':
        return <Radio className="w-5 h-5" />
    }
  }

  const getAcceptedFileTypes = () => {
    switch (mission.proofType) {
      case 'PHOTO':
        return 'image/*'
      case 'VIDEO':
        return 'video/*'
      case 'LIVESTREAM':
        return ''
    }
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="hud-border bg-black/90 backdrop-blur-sm max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-400/20 to-orange-500/20 border border-green-400/50 flex items-center justify-center">
                {getProofTypeIcon()}
              </div>
              <div>
                <h2 className="text-xl font-bold status-active">{mission.title}</h2>
                <p className="text-sm text-green-300/80">Submit {mission.proofType} proof</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-green-300/60 hover:text-red-400 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="mb-6 p-4 border border-green-400/20 bg-green-400/5">
            <h3 className="font-bold status-active mb-2">MISSION BRIEF</h3>
            <p className="text-sm text-green-300/80 mb-3">{mission.description}</p>
            <div className="flex items-center space-x-4 text-sm">
              <span className="status-pending">{mission.points} POINTS</span>
              <span className="text-green-300/60">PROOF: {mission.proofType}</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {mission.proofType === 'LIVESTREAM' ? (
              <div className="space-y-4">
                {!isLiveStreaming ? (
                  <div className="border-2 border-dashed border-green-400/30 p-8 text-center">
                    <Radio className="w-12 h-12 mx-auto mb-4 text-green-300/60" />
                    <h3 className="font-bold mb-2">GO LIVE</h3>
                    <p className="text-sm text-green-300/80 mb-4">
                      Start your livestream to complete this mission
                    </p>
                    <button
                      type="button"
                      onClick={startLiveStream}
                      className="px-6 py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold hover:from-red-400 hover:to-orange-400 transition-colors"
                    >
                      START STREAM
                    </button>
                  </div>
                ) : (
                  <div className="hud-border bg-black/50 p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full battle-live"></div>
                        <span className="font-bold status-danger">LIVE</span>
                      </div>
                      <span className="text-sm text-green-300/60">
                        {streamUrl}
                      </span>
                    </div>
                    <div className="bg-black/70 aspect-video flex items-center justify-center">
                      <div className="text-center">
                        <Play className="w-16 h-16 mx-auto mb-4 text-green-300/60" />
                        <p className="text-green-300/80">Stream Active</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {!file ? (
                  <div 
                    className="border-2 border-dashed border-green-400/30 p-8 text-center cursor-pointer hover:border-green-400/50 transition-colors"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className="w-12 h-12 mx-auto mb-4 text-green-300/60" />
                    <h3 className="font-bold mb-2">UPLOAD {mission.proofType}</h3>
                    <p className="text-sm text-green-300/80 mb-4">
                      Click to select {mission.proofType.toLowerCase()} file or drag and drop
                    </p>
                    <div className="text-xs text-green-300/60">
                      Max file size: 50MB • {mission.proofType === 'PHOTO' ? 'JPG, PNG, GIF' : 'MP4, MOV, AVI'}
                    </div>
                  </div>
                ) : (
                  <div className="hud-border bg-black/50 p-4">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-bold status-active">{file.name}</span>
                      <button
                        type="button"
                        onClick={() => {
                          setFile(null)
                          setPreview(null)
                        }}
                        className="text-red-400 hover:text-red-300"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                    
                    {preview && (
                      <div className="mb-4">
                        {mission.proofType === 'PHOTO' ? (
                          <img 
                            src={preview} 
                            alt="Preview" 
                            className="w-full h-48 object-cover border border-green-400/30"
                          />
                        ) : (
                          <video 
                            src={preview} 
                            controls 
                            className="w-full h-48 object-cover border border-green-400/30"
                          />
                        )}
                      </div>
                    )}
                    
                    <div className="flex items-center space-x-4 text-sm text-green-300/60">
                      <span>{(file.size / (1024 * 1024)).toFixed(2)} MB</span>
                      <span>•</span>
                      <span>{file.type}</span>
                    </div>
                  </div>
                )}
                
                <input
                  ref={fileInputRef}
                  type="file"
                  accept={getAcceptedFileTypes()}
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold status-active mb-2">
                  CAPTION
                </label>
                <input
                  type="text"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Describe your submission..."
                  className="w-full bg-black/50 border border-green-400/50 text-green-400 px-3 py-2 text-sm focus:border-green-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold status-active mb-2">
                  TACTICAL NOTES (Optional)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Additional mission details, challenges faced, etc."
                  rows={3}
                  className="w-full bg-black/50 border border-green-400/50 text-green-400 px-3 py-2 text-sm focus:border-green-400 focus:outline-none resize-none"
                />
              </div>
            </div>

            <div className="flex items-center space-x-2 p-4 border border-yellow-400/50 bg-yellow-400/5">
              <AlertTriangle className="w-5 h-5 status-pending" />
              <p className="text-sm text-yellow-300/80">
                Submissions are reviewed by moderators. False or inappropriate content may result in penalties.
              </p>
            </div>

            <div className="flex space-x-4 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 border border-green-400/50 hover:bg-green-400/10 font-bold transition-colors"
              >
                CANCEL
              </button>
              <button
                type="submit"
                disabled={(!file && !isLiveStreaming) || isUploading}
                className="flex-1 py-3 bg-gradient-to-r from-green-400 to-orange-500 text-black font-bold hover:from-green-300 hover:to-orange-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
              >
                {isUploading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                    <span>SUBMITTING...</span>
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4" />
                    <span>SUBMIT MISSION</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}