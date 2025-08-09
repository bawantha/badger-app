"use client"

import { useState } from "react"
import { useSession, signOut } from "next-auth/react"
import Link from "next/link"
import { 
  Target, 
  Sword, 
  Trophy, 
  User, 
  Settings, 
  LogOut,
  Shield,
  Zap
} from "lucide-react"

export function Navbar() {
  const { data: session } = useSession()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="hud-border bg-black/80 backdrop-blur-sm border-b border-green-400/30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-orange-500 rounded flex items-center justify-center">
              <Shield className="w-5 h-5 text-black" />
            </div>
            <span className="font-bold text-xl status-active">BADGER</span>
            <span className="text-orange-500 text-xs">v2.1</span>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <NavLink href="/missions" icon={<Target className="w-4 h-4" />}>
              MISSIONS
            </NavLink>
            <NavLink href="/battles" icon={<Sword className="w-4 h-4" />}>
              BATTLES
            </NavLink>
            <NavLink href="/leaderboard" icon={<Trophy className="w-4 h-4" />}>
              LEADERBOARD
            </NavLink>
            <NavLink href="/stream" icon={<Zap className="w-4 h-4" />}>
              LIVE
            </NavLink>
          </div>

          <div className="flex items-center space-x-4">
            {session ? (
              <div className="relative">
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="flex items-center space-x-2 hud-border px-3 py-2 text-sm hover:bg-green-400/10 transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span className="status-active">{session.user.username}</span>
                </button>
                
                {isMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 hud-border bg-black/90 backdrop-blur-sm py-2 z-50">
                    <Link href="/profile" className="flex items-center px-4 py-2 hover:bg-green-400/10 text-sm">
                      <User className="w-4 h-4 mr-2" />
                      Profile
                    </Link>
                    <Link href="/settings" className="flex items-center px-4 py-2 hover:bg-green-400/10 text-sm">
                      <Settings className="w-4 h-4 mr-2" />
                      Settings
                    </Link>
                    <button
                      onClick={() => signOut()}
                      className="flex items-center w-full px-4 py-2 hover:bg-red-500/10 text-sm status-danger"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Log Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-x-2">
                <Link
                  href="/auth/signin"
                  className="px-4 py-2 text-sm border border-green-400/50 hover:bg-green-400/10 transition-colors"
                >
                  SIGN IN
                </Link>
                <Link
                  href="/auth/signup"
                  className="px-4 py-2 text-sm bg-green-400 text-black hover:bg-green-300 transition-colors"
                >
                  JOIN FORCE
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

function NavLink({ 
  href, 
  icon, 
  children 
}: { 
  href: string
  icon: React.ReactNode
  children: React.ReactNode 
}) {
  return (
    <Link 
      href={href}
      className="flex items-center space-x-2 text-sm hover:text-orange-500 transition-colors group"
    >
      <span className="group-hover:text-orange-500">{icon}</span>
      <span>{children}</span>
    </Link>
  )
}