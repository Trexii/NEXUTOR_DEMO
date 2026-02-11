'use client'

import Sidebar from '@/components/Sidebar'
import { Sparkles, Bell, Search, Loader2 } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { useProfile } from '@/contexts/ProfileContext'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { profile, isLoading: loading } = useProfile()

  return (
    <div className="min-h-screen bg-white flex">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-8 sticky top-0 z-40">
          <div className="flex items-center gap-4 bg-slate-50 px-4 py-2 rounded-2xl w-full max-w-md border border-slate-100 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search modules, scholarships, or careers..."
              className="bg-transparent border-none outline-none text-sm w-full text-slate-600 placeholder:text-slate-400"
            />
          </div>

          <div className="flex items-center gap-6">
            {!loading && profile ? (
              <>
                <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100">
                  <Sparkles className="h-3.5 w-3.5 text-blue-600" />
                  <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">
                    {profile.plan === 'free' ? 'Starter Plan' : profile.plan + ' Plan'}
                  </span>
                </div>

                <Button variant="ghost" size="icon" className="text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-xl relative">
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-blue-600 rounded-full border-2 border-white" />
                </Button>

                <div className="flex items-center gap-3 pl-4 border-l border-slate-100">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-bold text-slate-900">
                      {profile.displayName || profile.fullName || 'Student'}
                    </p>
                    <p className="text-[11px] text-slate-500 capitalize">
                      {profile.userType || 'Student'}
                    </p>
                  </div>
                  <Avatar className="h-10 w-10 border-2 border-slate-50 shadow-sm transition-transform hover:scale-105 cursor-pointer">
                    <AvatarImage src={profile.photoURL || ''} />
                    <AvatarFallback className="bg-blue-600 text-white font-bold text-xs uppercase">
                      {(profile.displayName || profile.fullName || 'U').substring(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <div className="h-8 w-24 bg-slate-100 rounded-full animate-pulse" />
                <div className="h-10 w-10 bg-slate-100 rounded-full animate-pulse" />
              </div>
            )}
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-slate-50/30 p-8 transition-all">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
