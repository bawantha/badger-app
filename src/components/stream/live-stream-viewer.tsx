"use client"

import { useState, useEffect } from 'react'
import { 
  Play, 
  Users, 
  ThumbsUp, 
  ThumbsDown, 
  MessageSquare, 
  Trophy,
  Volume2,
  VolumeX,
  Maximize,
  X,
  Crown,
  Sword,
  Target,
  Flame,
  Share
} from 'lucide-react'
import { TacticalChat } from './tactical-chat'
import { VotingPanel } from './voting-panel'

// Mock battle data
const MOCK_BATTLE = {
  id: 'battle_001',
  title: 'Alpha Wolf vs Delta Force',
  subtitle: 'Tactical Combat Training - Live Battle',
  participants: {
    user1: {
      id: 'user_alpha',
      username: 'Alpha_Wolf',
      score: 147,
      avatar: '/avatars/alpha.jpg',
      rank: 23
    },
    user2: {
      id: 'user_delta', 
      username: 'Delta_Force',
      score: 132,
      avatar: '/avatars/delta.jpg',
      rank: 45
    }
  },
  viewers: 1247,
  duration: '00:15:23',
  category: 'TACTICAL_COMBAT',
  status: 'LIVE'
}

export function LiveStreamViewer() {
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [selectedView, setSelectedView] = useState<'dual' | 'user1' | 'user2'>('dual')
  const [showChat, setShowChat] = useState(true)
  const [showVoting, setShowVoting] = useState(true)
  const [volume, setVolume] = useState(75)
  const [muted, setMuted] = useState(false)
  const [userVote, setUserVote] = useState<'user1' | 'user2' | null>(null)
  const [reactions, setReactions] = useState<Array<{id: string, type: string, timestamp: number}>>([])

  // Mock call for demo - in production, this would be a real GetStream call
  const mockCall = null

  useEffect(() => {
    // Simulate real-time viewer count updates
    const interval = setInterval(() => {
      MOCK_BATTLE.viewers += Math.floor(Math.random() * 10) - 5
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const addReaction = (type: 'fire' | 'lightning' | 'target') => {
    const reaction = {
      id: Date.now().toString(),
      type,
      timestamp: Date.now()
    }
    setReactions(prev => [...prev, reaction])
    
    // Remove reaction after animation
    setTimeout(() => {
      setReactions(prev => prev.filter(r => r.id !== reaction.id))
    }, 3000)
  }

  const voteForUser = (userId: 'user1' | 'user2') => {
    setUserVote(userVote === userId ? null : userId)
  }

  const shareStream = () => {
    if (navigator.share) {
      navigator.share({
        title: MOCK_BATTLE.title,
        text: `Watch this live tactical battle on Badger!`,
        url: window.location.href
      })
    }
  }

  return (
    <div className={`w-full h-full ${isFullscreen ? 'fixed inset-0 z-50' : ''} bg-black`}>
      <div className="grid grid-cols-1 lg:grid-cols-4 h-full">
        
        {/* Main Stream Area */}
        <div className={`${showChat ? 'lg:col-span-3' : 'lg:col-span-4'} relative`}>
          
          {/* Stream Header */}
          <div className="hud-border bg-black/90 backdrop-blur-sm p-4 border-b border-green-400/20 relative z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full battle-live"></div>
                  <span className="font-bold status-danger">LIVE</span>
                </div>
                
                <div>
                  <h1 className="font-bold status-active">{MOCK_BATTLE.title}</h1>
                  <p className="text-sm text-green-300/80">{MOCK_BATTLE.subtitle}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-1">
                  <Users className="w-4 h-4 text-green-300/60" />
                  <span className="font-bold">{MOCK_BATTLE.viewers.toLocaleString()}</span>
                </div>
                
                <div className="flex items-center space-x-1">
                  <Play className="w-4 h-4 text-green-300/60" />
                  <span>{MOCK_BATTLE.duration}</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={shareStream}
                    className="p-2 hover:bg-green-400/10 text-green-400 transition-colors"
                  >
                    <Share className="w-4 h-4" />
                  </button>
                  
                  <button
                    onClick={() => setIsFullscreen(!isFullscreen)}
                    className="p-2 hover:bg-green-400/10 text-green-400 transition-colors"
                  >
                    <Maximize className="w-4 h-4" />
                  </button>
                  
                  <button
                    onClick={() => setShowChat(!showChat)}
                    className="p-2 hover:bg-green-400/10 text-green-400 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Stream View Controls */}
          <div className="bg-black/50 border-b border-green-400/10 px-4 py-2">
            <div className="flex space-x-2">
              <button
                onClick={() => setSelectedView('dual')}
                className={`px-3 py-1 text-xs font-bold transition-colors ${
                  selectedView === 'dual' 
                    ? 'bg-green-400/20 text-green-400 border border-green-400/50' 
                    : 'text-green-300/80 hover:text-green-400 border border-transparent hover:border-green-400/30'
                }`}
              >
                DUAL VIEW
              </button>
              <button
                onClick={() => setSelectedView('user1')}
                className={`px-3 py-1 text-xs font-bold transition-colors ${
                  selectedView === 'user1' 
                    ? 'bg-green-400/20 text-green-400 border border-green-400/50' 
                    : 'text-green-300/80 hover:text-green-400 border border-transparent hover:border-green-400/30'
                }`}
              >
                {MOCK_BATTLE.participants.user1.username}
              </button>
              <button
                onClick={() => setSelectedView('user2')}
                className={`px-3 py-1 text-xs font-bold transition-colors ${
                  selectedView === 'user2' 
                    ? 'bg-green-400/20 text-green-400 border border-green-400/50' 
                    : 'text-green-300/80 hover:text-green-400 border border-transparent hover:border-green-400/30'
                }`}
              >
                {MOCK_BATTLE.participants.user2.username}
              </button>
            </div>
          </div>

          {/* Main Video Area */}
          <div className="flex-1 relative bg-black">
            {/* Mock Video Streams */}
            {selectedView === 'dual' && (
              <div className="grid grid-cols-2 h-full">
                <MockStreamView participant={MOCK_BATTLE.participants.user1} position="left" />
                <MockStreamView participant={MOCK_BATTLE.participants.user2} position="right" />
              </div>
            )}
            
            {selectedView === 'user1' && (
              <MockStreamView participant={MOCK_BATTLE.participants.user1} position="full" />
            )}
            
            {selectedView === 'user2' && (
              <MockStreamView participant={MOCK_BATTLE.participants.user2} position="full" />
            )}

            {/* Battle Score Overlay */}
            <div className="absolute top-6 left-1/2 transform -translate-x-1/2 z-10">
              <div className="hud-border bg-black/90 backdrop-blur-sm p-4 min-w-[300px]">
                <div className="flex items-center justify-between">
                  <div className="text-center">
                    <div className="flex items-center space-x-2 mb-1">
                      <Crown className="w-4 h-4 text-yellow-400" />
                      <span className="text-sm font-bold">{MOCK_BATTLE.participants.user1.username}</span>
                    </div>
                    <div className="text-2xl font-bold status-active">{MOCK_BATTLE.participants.user1.score}</div>
                    <div className="text-xs text-green-300/60">Rank #{MOCK_BATTLE.participants.user1.rank}</div>
                  </div>
                  
                  <div className="px-4">
                    <Sword className="w-8 h-8 text-orange-500" />
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center space-x-2 mb-1 justify-center">
                      <span className="text-sm font-bold">{MOCK_BATTLE.participants.user2.username}</span>
                      <Crown className="w-4 h-4 text-yellow-400" />
                    </div>
                    <div className="text-2xl font-bold status-active">{MOCK_BATTLE.participants.user2.score}</div>
                    <div className="text-xs text-green-300/60">Rank #{MOCK_BATTLE.participants.user2.rank}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Reaction Overlay */}
            <div className="absolute inset-0 pointer-events-none z-20">
              {reactions.map((reaction) => (
                <div
                  key={reaction.id}
                  className="absolute animate-bounce"
                  style={{
                    left: `${Math.random() * 80 + 10}%`,
                    top: `${Math.random() * 60 + 20}%`,
                  }}
                >
                  {reaction.type === 'fire' && <Flame className="w-8 h-8 text-orange-500" />}
                  {reaction.type === 'lightning' && <Crown className="w-8 h-8 text-yellow-400" />}
                  {reaction.type === 'target' && <Target className="w-8 h-8 text-green-400" />}
                </div>
              ))}
            </div>
          </div>

          {/* Stream Controls */}
          <div className="hud-border bg-black/90 backdrop-blur-sm p-4 border-t border-green-400/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setMuted(!muted)}
                    className="p-2 hover:bg-green-400/20 text-green-400 transition-colors"
                  >
                    {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={volume}
                    onChange={(e) => setVolume(parseInt(e.target.value))}
                    className="w-16"
                  />
                  <span className="text-xs text-green-300/60">{volume}%</span>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-sm text-green-300/80">React:</span>
                  <button
                    onClick={() => addReaction('fire')}
                    className="p-2 hover:bg-orange-400/20 text-orange-400 transition-colors"
                  >
                    <Flame className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => addReaction('lightning')}
                    className="p-2 hover:bg-yellow-400/20 text-yellow-400 transition-colors"
                  >
                    <Crown className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => addReaction('target')}
                    className="p-2 hover:bg-green-400/20 text-green-400 transition-colors"
                  >
                    <Target className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <button
                  onClick={() => voteForUser('user1')}
                  className={`flex items-center space-x-2 px-4 py-2 border transition-colors ${
                    userVote === 'user1'
                      ? 'border-green-400 bg-green-400/20 text-green-400'
                      : 'border-green-400/50 hover:bg-green-400/10 text-green-300/80'
                  }`}
                >
                  <ThumbsUp className="w-4 h-4" />
                  <span className="text-sm font-bold">{MOCK_BATTLE.participants.user1.username}</span>
                </button>

                <button
                  onClick={() => voteForUser('user2')}
                  className={`flex items-center space-x-2 px-4 py-2 border transition-colors ${
                    userVote === 'user2'
                      ? 'border-green-400 bg-green-400/20 text-green-400'
                      : 'border-green-400/50 hover:bg-green-400/10 text-green-300/80'
                  }`}
                >
                  <ThumbsUp className="w-4 h-4" />
                  <span className="text-sm font-bold">{MOCK_BATTLE.participants.user2.username}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Chat/Voting Sidebar */}
        {showChat && (
          <div className="bg-black/90 border-l border-green-400/20 flex flex-col">
            <div className="flex-1">
              <TacticalChat battleId={MOCK_BATTLE.id} />
            </div>
            
            {showVoting && (
              <div className="border-t border-green-400/20">
                <VotingPanel 
                  participants={MOCK_BATTLE.participants}
                  userVote={userVote}
                  onVote={voteForUser}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

// Mock Stream View Component
function MockStreamView({ 
  participant, 
  position 
}: { 
  participant: any
  position: 'left' | 'right' | 'full' 
}) {
  return (
    <div className="relative h-full bg-gradient-to-br from-green-900/20 to-black border-r border-green-400/20">
      {/* Simulated video stream placeholder */}
      <div className="w-full h-full flex items-center justify-center">
        <div className="text-center">
          <div className="w-32 h-32 bg-green-400/20 border border-green-400/50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="w-16 h-16 text-green-400" />
          </div>
          <div className="text-xl font-bold status-active">{participant.username}</div>
          <div className="text-sm text-green-300/60">Live Stream Active</div>
        </div>
      </div>

      {/* Stream overlay info */}
      <div className="absolute top-4 left-4 right-4">
        <div className="flex items-center justify-between">
          <div className="hud-border bg-black/80 backdrop-blur-sm px-3 py-2">
            <div className="flex items-center space-x-2">
              <Trophy className="w-4 h-4 text-orange-500" />
              <span className="font-bold text-orange-500">{participant.score}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full battle-live"></div>
            <span className="text-xs font-bold text-red-500">LIVE</span>
          </div>
        </div>
      </div>
    </div>
  )
}