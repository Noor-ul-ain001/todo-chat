// frontend/components/Layout.js
import Link from 'next/link'
import { useRouter } from 'next/router'

export default function Layout({ children }) {
  const router = useRouter()
  
  // Determine active page based on current route
  const isActive = (path) => router.pathname === path
  
  return (
    <div className="min-h-screen bg-navy-900 flex">
      {/* Left Sidebar */}
      <div className="w-20 bg-navy-950 flex flex-col items-center py-6 space-y-6">
        {/* Logo */}
        <Link href="/">
          <div className="w-12 h-12 bg-cyan-400 rounded-lg flex items-center justify-center cursor-pointer hover:bg-cyan-300 transition-colors">
            <svg className="w-7 h-7 text-navy-900" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
              <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
        </Link>

        {/* Navigation Icons */}
        <nav className="flex-1 flex flex-col space-y-4">
          <Link href="/dashboard">
            <button className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
              isActive('/dashboard') 
                ? 'bg-navy-800 text-white' 
                : 'hover:bg-navy-800 text-navy-400 hover:text-white'
            }`}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </button>
          </Link>
          <Link href="/analytics">
            <button className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
              isActive('/analytics') 
                ? 'bg-navy-800 text-white' 
                : 'hover:bg-navy-800 text-navy-400 hover:text-white'
            }`}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </button>
          </Link>
          <Link href="/projects">
            <button className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
              isActive('/projects') 
                ? 'bg-navy-800 text-white' 
                : 'hover:bg-navy-800 text-navy-400 hover:text-white'
            }`}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </button>
          </Link>
          <Link href="/profile">
            <button className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
              isActive('/profile') 
                ? 'bg-navy-800 text-white' 
                : 'hover:bg-navy-800 text-navy-400 hover:text-white'
            }`}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>
          </Link>
          <Link href="/chat">
            <button className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
              isActive('/chat') 
                ? 'bg-navy-800 text-white' 
                : 'hover:bg-navy-800 text-navy-400 hover:text-white'
            }`}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </button>
          </Link>
        </nav>

        {/* Settings */}
        <Link href="/settings">
          <button className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
            isActive('/settings') 
              ? 'bg-navy-800 text-white' 
              : 'hover:bg-navy-800 text-navy-400 hover:text-white'
          }`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        </Link>
        
        {/* Help */}
        <Link href="/help">
          <button className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
            isActive('/help') 
              ? 'bg-navy-800 text-white' 
              : 'hover:bg-navy-800 text-navy-400 hover:text-white'
          }`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>
        </Link>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {children}
      </div>
    </div>
  )
}