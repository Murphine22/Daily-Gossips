import { Link, NavLink, Outlet } from 'react-router-dom'
import Clock from '@/components/Clock'
import { useAuth } from '@/contexts/AuthContext'
import { useState } from 'react'
import ThemeToggle from '@/components/ThemeToggle'

export default function App() {
  const { user, logout } = useAuth()
  const [logoLoaded, setLogoLoaded] = useState(false)
  return (
    <div className="min-h-screen flex flex-col text-gray-900 dark:text-gray-100">
      <header className="sticky top-0 z-30 border-b dark:border-gray-800 bg-white/80 dark:bg-gray-950/90 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-white border rounded px-3 py-2">Skip to content</a>
        <div className="max-w-6xl mx-auto px-4 py-3 sm:py-4 flex items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-rose-500 text-white shadow-sm border border-white/70 overflow-hidden">
              <img
                src="/logo.svg"
                alt="Daily Gossips logo"
                className={`h-9 w-9 object-cover ${logoLoaded ? 'block' : 'hidden'}`}
                onLoad={() => setLogoLoaded(true)}
                onError={(e) => (e.currentTarget.style.display = 'none')}
              />
              {!logoLoaded && (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                  <path d="M12 2.25l2.317 4.696 5.18.753-3.748 3.655.885 5.159L12 14.896l-4.634 2.617.885-5.159L4.503 7.7l5.18-.753L12 2.25z"/>
                </svg>
              )}
            </span>
            <span className="text-xl font-semibold tracking-tight">Daily Gossips</span>
          </Link>
          <div className="flex items-center gap-3">
            <nav className="hidden sm:flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
              <NavLink
                to="/puzzles"
                className={({ isActive }) => `inline-flex items-center px-3 py-1.5 rounded-full border transition-colors ${isActive ? 'bg-gray-900 text-white border-gray-900 dark:bg-white dark:text-gray-900 dark:border-gray-700' : 'hover:bg-gray-100 dark:hover:bg-gray-800 dark:border-gray-700'}`}
              >
                Puzzles
              </NavLink>
              <NavLink
                to="/bookmarks"
                className={({ isActive }) => `inline-flex items-center px-3 py-1.5 rounded-full border transition-colors ${isActive ? 'bg-gray-900 text-white border-gray-900 dark:bg-white dark:text-gray-900 dark:border-gray-700' : 'hover:bg-gray-100 dark:hover:bg-gray-800 dark:border-gray-700'}`}
              >
                Bookmarks
              </NavLink>
            </nav>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Clock />
            </div>
            {user ? (
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-700">Hi, {user.name}</span>
                <button
                  onClick={logout}
                  className="px-3 py-1.5 text-sm rounded-full border hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/signup" className="px-3 py-1.5 text-sm rounded-full bg-brand-600 text-white hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-500">Sign up</Link>
              </div>
            )}
          </div>
        </div>
      </header>
      <main id="content" className="flex-1">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <Outlet />
        </div>
      </main>
      <footer className="mt-8 border-t bg-white/70 dark:bg-gray-950/80">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-rose-500 text-white border border-white/70 overflow-hidden">
                {logoLoaded ? (
                  <img src="/logo.svg" alt="Daily Gossips logo" className="h-8 w-8 object-cover" />
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                    <path d="M12 2.25l2.317 4.696 5.18.753-3.748 3.655.885 5.159L12 14.896l-4.634 2.617.885-5.159L4.503 7.7l5.18-.753L12 2.25z"/>
                  </svg>
                )}
              </span>
              <span className="font-semibold">Daily Gossips</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300">Fresh takes, trends, and stories. Updated daily.</p>
            <div className="text-xs text-gray-500 dark:text-gray-400"> {new Date().getFullYear()} Daily Gossips. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  )
}
