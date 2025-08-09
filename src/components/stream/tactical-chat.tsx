"use client"

import { useState, useEffect, useRef } from 'react'
import { 
  MessageSquare, 
  Send, 
  Shield, 
  Crown, 
  Sword,
  Target,
  Flame,
  Users,
  Settings
} from 'lucide-react'

interface ChatMessage {
  id: string
  username: string
  message: string
  timestamp: Date
  type: 'normal' | 'system' | 'moderator' | 'reaction'
  badge?: 'vip' | 'moderator' | 'veteran' | 'winner'
}

// Mock chat messages
const MOCK_MESSAGES: ChatMessage[] = [
  {
    id: '1',
    username: 'SYSTEM',
    message: 'Battle commenced - Alpha Wolf vs Delta Force',
    timestamp: new Date(Date.now() - 900000),
    type: 'system'
  },
  {
    id: '2',
    username: 'TacticalLead',
    message: 'Alpha Wolf looking strong in the opening rounds! 💪',
    timestamp: new Date(Date.now() - 800000),
    type: 'normal',
    badge: 'moderator'
  },
  {
    id: '3',
    username: 'VeteranSquad',
    message: 'Delta Force has excellent form though, this could go either way',
    timestamp: new Date(Date.now() - 700000),
    type: 'normal',
    badge: 'veteran'
  },
  {
    id: '4',
    username: 'BattleFan92',
    message: 'ALPHA WOLF! 🔥🔥🔥',
    timestamp: new Date(Date.now() - 600000),
    type: 'normal'
  },
  {
    id: '5',
    username: 'ProGamer',
    message: 'Delta Force making a comeback! 🚀',
    timestamp: new Date(Date.now() - 500000),
    type: 'normal',
    badge: 'vip'
  },
  {
    id: '6',
    username: 'SYSTEM',
    message: 'Score update: Alpha Wolf 147 - Delta Force 132',
    timestamp: new Date(Date.now() - 400000),
    type: 'system'
  }
]

export function TacticalChat({ battleId }: { battleId: string }) {
  const [messages, setMessages] = useState<ChatMessage[]>(MOCK_MESSAGES)
  const [newMessage, setNewMessage] = useState('')
  const [isConnected, setIsConnected] = useState(true)
  const [viewerCount, setViewerCount] = useState(1247)
  const chatEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Simulate real-time messages
    const interval = setInterval(() => {
      if (Math.random() > 0.7) { // 30% chance of new message every 3 seconds
        const mockMessages = [
          'This is intense! 🔥',
          'What a battle!',
          'Go Alpha Wolf!',
          'Delta Force is making moves! 💪',
          'Best battle I\'ve seen all week',
          'The tactical skills are incredible',
          'Who else thinks Alpha Wolf will win?',
          'Delta Force has this! 🚀',
          'This is why I love Badger battles',
          'Stream quality is perfect! 👌'
        ]
        
        const randomMessage: ChatMessage = {
          id: Date.now().toString(),
          username: `Viewer${Math.floor(Math.random() * 999)}`,
          message: mockMessages[Math.floor(Math.random() * mockMessages.length)],
          timestamp: new Date(),
          type: 'normal'
        }
        
        setMessages(prev => [...prev, randomMessage])
      }
      
      // Update viewer count
      setViewerCount(prev => prev + Math.floor(Math.random() * 6) - 3)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = () => {
    if (newMessage.trim()) {
      const message: ChatMessage = {
        id: Date.now().toString(),
        username: 'You',
        message: newMessage,
        timestamp: new Date(),
        type: 'normal'
      }
      
      setMessages(prev => [...prev, message])
      setNewMessage('')
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const getBadgeIcon = (badge?: string) => {
    switch (badge) {
      case 'moderator':
        return <Shield className="w-3 h-3 text-red-400" />
      case 'vip':
        return <Crown className="w-3 h-3 text-yellow-400" />
      case 'veteran':
        return <Sword className="w-3 h-3 text-blue-400" />
      case 'winner':
        return <Target className="w-3 h-3 text-green-400" />
      default:
        return null
    }
  }

  const getMessageStyle = (type: string, badge?: string) => {
    switch (type) {
      case 'system':
        return 'text-orange-400 bg-orange-400/10 border border-orange-400/20'
      case 'moderator':
        return 'text-red-400 bg-red-400/10'
      default:
        return badge ? 'text-green-300' : 'text-green-300/80'
    }
  }

  return (
    <div className="h-full flex flex-col">
      {/* Chat Header */}
      <div className="hud-border bg-black/90 backdrop-blur-sm p-4 border-b border-green-400/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MessageSquare className="w-5 h-5 text-green-400" />
            <span className="font-bold status-active">TACTICAL CHAT</span>
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-400'}`} />
          </div>
          
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-1">
              <Users className="w-4 h-4 text-green-300/60" />
              <span className="text-green-300/80">{viewerCount.toLocaleString()}</span>
            </div>
            <button className="p-1 hover:bg-green-400/10 text-green-400 transition-colors">
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin scrollbar-track-black scrollbar-thumb-green-400/50">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`text-sm transition-all hover:bg-green-400/5 p-2 rounded ${
              message.type === 'system' ? 'text-center' : ''
            }`}
          >
            {message.type === 'system' ? (
              <div className="text-orange-400 bg-orange-400/10 border border-orange-400/20 px-3 py-2 rounded">
                <span className="font-bold text-xs">{message.message}</span>
              </div>
            ) : (
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  {getBadgeIcon(message.badge)}
                  <span className={`font-bold text-xs ${
                    message.badge ? 'text-green-400' : 'text-green-300'
                  }`}>
                    {message.username}
                  </span>
                  <span className="text-xs text-green-300/40">
                    {message.timestamp.toLocaleTimeString()}
                  </span>
                </div>
                <div className={getMessageStyle(message.type, message.badge)}>
                  {message.message}
                </div>
              </div>
            )}
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      {/* Quick Reactions */}
      <div className="border-t border-green-400/20 p-3">
        <div className="flex items-center space-x-2 mb-3">
          <span className="text-xs text-green-300/80">Quick React:</span>
          <div className="flex space-x-1">
            <button 
              onClick={() => setNewMessage('🔥')}
              className="px-2 py-1 text-xs hover:bg-orange-400/20 border border-orange-400/30 text-orange-400 transition-colors"
            >
              🔥
            </button>
            <button 
              onClick={() => setNewMessage('💪')}
              className="px-2 py-1 text-xs hover:bg-green-400/20 border border-green-400/30 text-green-400 transition-colors"
            >
              💪
            </button>
            <button 
              onClick={() => setNewMessage('🚀')}
              className="px-2 py-1 text-xs hover:bg-blue-400/20 border border-blue-400/30 text-blue-400 transition-colors"
            >
              🚀
            </button>
            <button 
              onClick={() => setNewMessage('👏')}
              className="px-2 py-1 text-xs hover:bg-yellow-400/20 border border-yellow-400/30 text-yellow-400 transition-colors"
            >
              👏
            </button>
          </div>
        </div>
      </div>

      {/* Message Input */}
      <div className="border-t border-green-400/20 p-4">
        <div className="flex space-x-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type tactical message..."
            className="flex-1 bg-black/50 border border-green-400/50 text-green-400 px-3 py-2 text-sm focus:border-green-400 focus:outline-none placeholder-green-400/40"
            maxLength={200}
          />
          <button
            onClick={sendMessage}
            disabled={!newMessage.trim()}
            className="px-4 py-2 bg-green-400/20 border border-green-400/50 hover:bg-green-400/30 text-green-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        
        <div className="flex justify-between text-xs text-green-300/60 mt-2">
          <span>{isConnected ? 'Connected' : 'Reconnecting...'}</span>
          <span>{newMessage.length}/200</span>
        </div>
      </div>
    </div>
  )
}