"use client"

import { useState, useEffect } from "react"
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  MessageSquare, 
  Users, 
  Clock, 
  Trophy,
  Target,
  Sword,
  ThumbsUp,
  ThumbsDown,
  Send,
  Maximize,
  X,
  Flame
} from "lucide-react"

interface BattleInterfaceProps {
  battle: {
    id: string
    user1: { username: string, score: number }
    user2: { username: string, score: number }
    mission: string
    viewers: number
    status: 'LIVE' | 'SCHEDULED' | 'COMPLETED'
    startTime: Date
    endTime?: Date
  }
  onClose: () => void
}

const MOCK_CHAT_MESSAGES = [
  { id: '1', username: 'Tactical_Lead', message: 'This is intense!', timestamp: new Date(Date.now() - 30000) },
  { id: '2', username: 'Alpha_Squad', message: 'Go Delta_Force! 💪', timestamp: new Date(Date.now() - 25000) },
  { id: '3', username: 'Bravo_Six', message: 'Alpha_Wolf is crushing it', timestamp: new Date(Date.now() - 20000) },
  { id: '4', username: 'Echo_One', message: 'What a comeback!', timestamp: new Date(Date.now() - 15000) },
  { id: '5', username: 'Charlie_Two', message: 'BATTLE OF THE CENTURY!', timestamp: new Date(Date.now() - 10000) },
]

export function BattleInterface({ battle, onClose }: BattleInterfaceProps) {
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [selectedStream, setSelectedStream] = useState<'user1' | 'user2' | 'dual'>('dual')
  const [chatMessages, setChatMessages] = useState(MOCK_CHAT_MESSAGES)
  const [newMessage, setNewMessage] = useState("")
  const [userVote, setUserVote] = useState<'user1' | 'user2' | null>(null)
  const [battleTime, setBattleTime] = useState(0)
  const [volume1, setVolume1] = useState(50)
  const [volume2, setVolume2] = useState(50)
  const [muted1, setMuted1] = useState(false)
  const [muted2, setMuted2] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      if (battle.status === 'LIVE') {
        const elapsed = Math.floor((Date.now() - battle.startTime.getTime()) / 1000)
        setBattleTime(elapsed)
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [battle.status, battle.startTime])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const sendMessage = () => {
    if (newMessage.trim()) {
      const message = {
        id: Date.now().toString(),
        username: 'You',
        message: newMessage,
        timestamp: new Date()
      }
      setChatMessages(prev => [...prev, message])
      setNewMessage("")
    }
  }

  const voteForUser = (user: 'user1' | 'user2') => {
    setUserVote(userVote === user ? null : user)
  }

  return (
    <div className={`fixed inset-0 bg-black z-50 ${isFullscreen ? '' : 'p-4'}`}>
      <div className={`w-full h-full ${isFullscreen ? '' : 'hud-border bg-black/95 backdrop-blur-sm'} flex flex-col`}>
        
        {/* Battle Header */}
        <div className="hud-border bg-black/80 backdrop-blur-sm p-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full battle-live"></div>
              <span className="font-bold status-danger">LIVE BATTLE</span>
            </div>
            
            <div className="text-sm text-green-300/80">
              {battle.mission}
            </div>
            
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-1">
                <Users className="w-4 h-4 text-green-300/60" />
                <span className="text-green-300/80">{battle.viewers.toLocaleString()}</span>
              </div>
              
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4 text-green-300/60" />
                <span className="text-green-300/80">{formatTime(battleTime)}</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-2 border border-green-400/50 hover:bg-green-400/10 text-green-400 transition-colors"
            >
              <Maximize className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 border border-red-400/50 hover:bg-red-400/10 text-red-400 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 flex">
          {/* Main Stream Area */}
          <div className="flex-1 flex flex-col">
            
            {/* Stream View Selector */}
            <div className="flex bg-black/50 border-b border-green-400/20">
              <button
                onClick={() => setSelectedStream('dual')}
                className={`px-4 py-2 text-sm font-bold transition-colors ${
                  selectedStream === 'dual' 
                    ? 'bg-green-400/20 text-green-400 border-b-2 border-green-400' 
                    : 'text-green-300/80 hover:text-green-400'
                }`}
              >
                DUAL VIEW
              </button>
              <button
                onClick={() => setSelectedStream('user1')}
                className={`px-4 py-2 text-sm font-bold transition-colors ${
                  selectedStream === 'user1' 
                    ? 'bg-green-400/20 text-green-400 border-b-2 border-green-400' 
                    : 'text-green-300/80 hover:text-green-400'
                }`}
              >
                {battle.user1.username}
              </button>
              <button
                onClick={() => setSelectedStream('user2')}
                className={`px-4 py-2 text-sm font-bold transition-colors ${
                  selectedStream === 'user2' 
                    ? 'bg-green-400/20 text-green-400 border-b-2 border-green-400' 
                    : 'text-green-300/80 hover:text-green-400'
                }`}
              >
                {battle.user2.username}
              </button>
            </div>

            {/* Stream Container */}
            <div className="flex-1 relative bg-black">
              
              {selectedStream === 'dual' && (
                <div className="grid grid-cols-2 h-full">
                  <StreamPlayer
                    username={battle.user1.username}
                    score={battle.user1.score}
                    volume={volume1}
                    muted={muted1}
                    onVolumeChange={setVolume1}
                    onMuteToggle={() => setMuted1(!muted1)}
                    position="left"
                  />
                  <StreamPlayer
                    username={battle.user2.username}
                    score={battle.user2.score}
                    volume={volume2}
                    muted={muted2}
                    onVolumeChange={setVolume2}
                    onMuteToggle={() => setMuted2(!muted2)}
                    position="right"
                  />
                </div>
              )}

              {selectedStream === 'user1' && (
                <StreamPlayer
                  username={battle.user1.username}
                  score={battle.user1.score}
                  volume={volume1}
                  muted={muted1}
                  onVolumeChange={setVolume1}
                  onMuteToggle={() => setMuted1(!muted1)}
                  position="full"
                />
              )}

              {selectedStream === 'user2' && (
                <StreamPlayer
                  username={battle.user2.username}
                  score={battle.user2.score}
                  volume={volume2}
                  muted={muted2}
                  onVolumeChange={setVolume2}
                  onMuteToggle={() => setMuted2(!muted2)}
                  position="full"
                />
              )}

              {/* Battle Stats Overlay */}
              <div className="absolute top-4 left-1/2 transform -translate-x-1/2 hud-border bg-black/80 backdrop-blur-sm p-4 min-w-[300px]">
                <div className="flex items-center justify-between">
                  <div className="text-center">
                    <div className="text-2xl font-bold status-active">{battle.user1.score}</div>
                    <div className="text-sm text-green-300/80">{battle.user1.username}</div>
                  </div>
                  
                  <div className="px-4">
                    <Sword className="w-6 h-6 text-orange-500" />
                  </div>
                  
                  <div className="text-center">
                    <div className="text-2xl font-bold status-active">{battle.user2.score}</div>
                    <div className="text-sm text-green-300/80">{battle.user2.username}</div>
                  </div>
                </div>
              </div>

            </div>

            {/* Battle Controls */}
            <div className="bg-black/80 border-t border-green-400/20 p-4">
              <div className="flex items-center justify-center space-x-6">
                <button
                  onClick={() => voteForUser('user1')}
                  className={`flex items-center space-x-2 px-4 py-2 border transition-colors ${
                    userVote === 'user1'
                      ? 'border-green-400 bg-green-400/20 text-green-400'
                      : 'border-green-400/50 hover:bg-green-400/10'
                  }`}
                >
                  <ThumbsUp className="w-4 h-4" />
                  <span>{battle.user1.username}</span>
                </button>

                <div className="text-center">
                  <div className="text-lg font-bold status-active">CROWD FAVORITE</div>
                  <div className="text-xs text-green-300/60">Vote for your pick</div>
                </div>

                <button
                  onClick={() => voteForUser('user2')}
                  className={`flex items-center space-x-2 px-4 py-2 border transition-colors ${
                    userVote === 'user2'
                      ? 'border-green-400 bg-green-400/20 text-green-400'
                      : 'border-green-400/50 hover:bg-green-400/10'
                  }`}
                >
                  <ThumbsUp className="w-4 h-4" />
                  <span>{battle.user2.username}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Chat Sidebar */}
          <div className="w-80 bg-black/90 border-l border-green-400/20 flex flex-col">
            <div className="p-4 border-b border-green-400/20">
              <div className="flex items-center space-x-2">
                <MessageSquare className="w-5 h-5 text-green-400" />
                <span className="font-bold">BATTLE CHAT</span>
                <span className="text-xs text-green-300/60">({battle.viewers} watching)</span>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {chatMessages.map((msg) => (
                <div key={msg.id} className="text-sm">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-green-400">{msg.username}:</span>
                    <span className="text-xs text-green-300/60">
                      {msg.timestamp.toLocaleTimeString()}
                    </span>
                  </div>
                  <div className="text-green-300/80">{msg.message}</div>
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-green-400/20">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Type your message..."
                  className="flex-1 bg-black/50 border border-green-400/50 text-green-400 px-3 py-2 text-sm focus:border-green-400 focus:outline-none"
                />
                <button
                  onClick={sendMessage}
                  className="px-3 py-2 bg-green-400/20 border border-green-400/50 hover:bg-green-400/30 text-green-400 transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

interface StreamPlayerProps {
  username: string
  score: number
  volume: number
  muted: boolean
  onVolumeChange: (volume: number) => void
  onMuteToggle: () => void
  position: 'left' | 'right' | 'full'
}

function StreamPlayer({ 
  username, 
  score, 
  volume, 
  muted, 
  onVolumeChange, 
  onMuteToggle, 
  position 
}: StreamPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(true)

  return (
    <div className="relative h-full bg-black/70 border-green-400/20 border">
      {/* Simulated video stream */}
      <div className="w-full h-full bg-gradient-to-br from-green-900/20 to-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-green-400/20 border border-green-400/50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Target className="w-12 h-12 text-green-400" />
          </div>
          <div className="text-lg font-bold status-active">{username}</div>
          <div className="text-sm text-green-300/60">Live Stream Active</div>
        </div>
      </div>

      {/* Stream Overlay */}
      <div className="absolute top-4 left-4 right-4">
        <div className="flex items-center justify-between">
          <div className="hud-border bg-black/80 backdrop-blur-sm px-3 py-2">
            <div className="flex items-center space-x-2">
              <Flame className="w-4 h-4 text-orange-500" />
              <span className="font-bold text-orange-500">{score}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full battle-live"></div>
            <span className="text-xs font-bold text-red-500">LIVE</span>
          </div>
        </div>
      </div>

      {/* Stream Controls */}
      <div className="absolute bottom-4 left-4 right-4">
        <div className="hud-border bg-black/80 backdrop-blur-sm p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-2 hover:bg-green-400/20 text-green-400 transition-colors"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              
              <button
                onClick={onMuteToggle}
                className="p-2 hover:bg-green-400/20 text-green-400 transition-colors"
              >
                {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-xs text-green-300/60">{volume}%</span>
              <input
                type="range"
                min="0"
                max="100"
                value={volume}
                onChange={(e) => onVolumeChange(parseInt(e.target.value))}
                className="w-16"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}