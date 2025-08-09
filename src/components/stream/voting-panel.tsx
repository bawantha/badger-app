"use client"

import { useState, useEffect } from 'react'
import { 
  Trophy, 
  ThumbsUp, 
  Users, 
  TrendingUp, 
  Crown,
  Target,
  Flame
} from 'lucide-react'

interface VotingPanelProps {
  participants: {
    user1: {
      id: string
      username: string
      score: number
      rank: number
    }
    user2: {
      id: string
      username: string
      score: number
      rank: number
    }
  }
  userVote: 'user1' | 'user2' | null
  onVote: (userId: 'user1' | 'user2') => void
}

interface VoteStats {
  user1Votes: number
  user2Votes: number
  totalVotes: number
  predictions: {
    user1Prediction: number
    user2Prediction: number
  }
}

export function VotingPanel({ participants, userVote, onVote }: VotingPanelProps) {
  const [voteStats, setVoteStats] = useState<VoteStats>({
    user1Votes: 847,
    user2Votes: 623,
    totalVotes: 1470,
    predictions: {
      user1Prediction: 67,
      user2Prediction: 33
    }
  })
  
  const [showResults, setShowResults] = useState(true)
  const [timeRemaining, setTimeRemaining] = useState(180) // 3 minutes

  useEffect(() => {
    // Simulate real-time vote updates
    const voteInterval = setInterval(() => {
      setVoteStats(prev => ({
        ...prev,
        user1Votes: prev.user1Votes + Math.floor(Math.random() * 3),
        user2Votes: prev.user2Votes + Math.floor(Math.random() * 3),
        totalVotes: prev.totalVotes + Math.floor(Math.random() * 5)
      }))
    }, 2000)

    // Countdown timer
    const timerInterval = setInterval(() => {
      setTimeRemaining(prev => Math.max(0, prev - 1))
    }, 1000)

    return () => {
      clearInterval(voteInterval)
      clearInterval(timerInterval)
    }
  }, [])

  // Recalculate predictions based on votes
  useEffect(() => {
    const total = voteStats.user1Votes + voteStats.user2Votes
    if (total > 0) {
      setVoteStats(prev => ({
        ...prev,
        predictions: {
          user1Prediction: Math.round((prev.user1Votes / total) * 100),
          user2Prediction: Math.round((prev.user2Votes / total) * 100)
        }
      }))
    }
  }, [voteStats.user1Votes, voteStats.user2Votes])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getWinProbability = (userId: 'user1' | 'user2') => {
    const user = participants[userId]
    const opponent = participants[userId === 'user1' ? 'user2' : 'user1']
    
    // Calculate based on current score, rank, and community votes
    const scoreAdvantage = (user.score - opponent.score) / Math.max(user.score, opponent.score) * 100
    const rankAdvantage = (opponent.rank - user.rank) / Math.max(user.rank, opponent.rank) * 100
    const voteAdvantage = voteStats.predictions[`${userId}Prediction`]
    
    return Math.max(5, Math.min(95, Math.round((scoreAdvantage + rankAdvantage + voteAdvantage) / 3 + 50)))
  }

  return (
    <div className="bg-black/80 border-t border-green-400/20 p-4">
      <div className="space-y-4">
        
        {/* Voting Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Trophy className="w-5 h-5 text-orange-500" />
            <span className="font-bold status-active">CROWD PREDICTION</span>
          </div>
          
          <div className="text-xs text-green-300/60">
            {timeRemaining > 0 ? `Voting ends in ${formatTime(timeRemaining)}` : 'Voting closed'}
          </div>
        </div>

        {/* Vote Stats */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-green-300/80">Total Votes:</span>
            <span className="font-bold status-pending">{voteStats.totalVotes.toLocaleString()}</span>
          </div>
          
          {/* Prediction Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-green-300/80">{participants.user1.username}</span>
              <span className="font-bold">{voteStats.predictions.user1Prediction}%</span>
            </div>
            
            <div className="w-full bg-green-400/20 h-2 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-green-400 to-orange-500 transition-all duration-1000"
                style={{ width: `${voteStats.predictions.user1Prediction}%` }}
              />
            </div>
            
            <div className="flex justify-between text-xs">
              <span className="text-green-300/80">{participants.user2.username}</span>
              <span className="font-bold">{voteStats.predictions.user2Prediction}%</span>
            </div>
          </div>
        </div>

        {/* Vote Buttons */}
        <div className="space-y-2">
          <button
            onClick={() => onVote('user1')}
            disabled={timeRemaining === 0}
            className={`w-full p-3 border transition-all ${
              userVote === 'user1'
                ? 'border-green-400 bg-green-400/20 text-green-400'
                : 'border-green-400/50 hover:bg-green-400/10 text-green-300/80'
            } ${timeRemaining === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <ThumbsUp className="w-4 h-4" />
                <div className="text-left">
                  <div className="font-bold text-sm">{participants.user1.username}</div>
                  <div className="text-xs text-green-300/60">
                    Score: {participants.user1.score} • Rank #{participants.user1.rank}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-lg">{voteStats.predictions.user1Prediction}%</div>
                <div className="text-xs text-green-300/60">
                  {voteStats.user1Votes.toLocaleString()} votes
                </div>
              </div>
            </div>
          </button>

          <button
            onClick={() => onVote('user2')}
            disabled={timeRemaining === 0}
            className={`w-full p-3 border transition-all ${
              userVote === 'user2'
                ? 'border-green-400 bg-green-400/20 text-green-400'
                : 'border-green-400/50 hover:bg-green-400/10 text-green-300/80'
            } ${timeRemaining === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <ThumbsUp className="w-4 h-4" />
                <div className="text-left">
                  <div className="font-bold text-sm">{participants.user2.username}</div>
                  <div className="text-xs text-green-300/60">
                    Score: {participants.user2.score} • Rank #{participants.user2.rank}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-lg">{voteStats.predictions.user2Prediction}%</div>
                <div className="text-xs text-green-300/60">
                  {voteStats.user2Votes.toLocaleString()} votes
                </div>
              </div>
            </div>
          </button>
        </div>

        {/* Win Probability Analysis */}
        {showResults && (
          <div className="border-t border-green-400/20 pt-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold status-active">TACTICAL ANALYSIS</span>
              <button
                onClick={() => setShowResults(!showResults)}
                className="text-xs text-green-300/60 hover:text-green-300"
              >
                {showResults ? 'Hide' : 'Show'}
              </button>
            </div>
            
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2 bg-green-400/5 border border-green-400/20">
                <div className="flex items-center space-x-2">
                  <Target className="w-3 h-3 text-green-400" />
                  <span>{participants.user1.username} Win Probability</span>
                </div>
                <span className="font-bold text-green-400">
                  {getWinProbability('user1')}%
                </span>
              </div>
              
              <div className="flex items-center justify-between p-2 bg-green-400/5 border border-green-400/20">
                <div className="flex items-center space-x-2">
                  <Target className="w-3 h-3 text-green-400" />
                  <span>{participants.user2.username} Win Probability</span>
                </div>
                <span className="font-bold text-green-400">
                  {getWinProbability('user2')}%
                </span>
              </div>
              
              <div className="text-center pt-2 text-green-300/60">
                <div className="flex items-center justify-center space-x-1">
                  <TrendingUp className="w-3 h-3" />
                  <span>Analysis based on score, rank & community votes</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Your Vote Status */}
        {userVote && (
          <div className="border-t border-green-400/20 pt-3">
            <div className="flex items-center justify-center space-x-2 text-sm">
              <Crown className="w-4 h-4 text-yellow-400" />
              <span className="text-green-300/80">
                You voted for{' '}
                <span className="font-bold text-green-400">
                  {participants[userVote].username}
                </span>
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}