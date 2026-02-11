'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import {
  LayoutDashboard,
  UserCircle,
  BookOpen,
  GraduationCap,
  Briefcase,
  MessageSquare,
  Bookmark,
  Settings,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Sparkles,
  Search,
  Brain
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { auth } from '@/lib/firebase'

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { icon: UserCircle, label: 'Profile', href: '/profile' },
  { icon: MessageSquare, label: 'AI Counselor', href: '/coach' },
  { icon: BookOpen, label: 'Modules', href: '/modules' },
  { icon: Bookmark, label: 'Snippets', href: '/snippets' },
  { icon: GraduationCap, label: 'Education', href: '/education' },
  { icon: Briefcase, label: 'Opportunities', href: '/opportunities' },
  { icon: Search, label: 'Resources', href: '/resources' },
]

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = async () => {
    try {
      await auth.signOut()
      router.push('/login')
    } catch (error) {
      console.error('Error logging out:', error)
    }
  }

  return (
    <aside
      className={cn(
        "h-screen bg-white border-r border-slate-100 transition-all duration-300 z-50 flex flex-col sticky top-0",
        isCollapsed ? "w-20" : "w-64"
      )}
    >
      {/* Logo Section */}
      {/* Logo Section */}
      <div className={cn(
        "flex items-center gap-3 p-6 overflow-hidden transition-all duration-300",
        isCollapsed ? "justify-center px-4" : "justify-start"
      )}>
        <div className="relative w-8 h-8 shrink-0">
          <Image
            src="/logo/Nexutor_icon.png"
            alt="Nexutor Logo"
            fill
            className="object-contain"
          />
        </div>
        {!isCollapsed && (
          <div className="text-xl font-bold truncate">
            <span className="text-slate-900">Nexutor</span>
            <span className="text-blue-600">Ai</span>
          </div>
        )}
      </div>

      {/* Toggle Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-20 bg-white border border-slate-100 rounded-full p-1 shadow-sm hover:bg-slate-50 transition-colors"
      >
        {isCollapsed ? (
          <ChevronRight className="h-4 w-4 text-slate-400" />
        ) : (
          <ChevronLeft className="h-4 w-4 text-slate-400" />
        )}
      </button>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto no-scrollbar">
        {menuItems.map((item) => {
          const isActive = pathname.startsWith(item.href)
          return (
            <Link key={item.href} href={item.href}>
              <div className={cn(
                "flex items-center gap-4 px-3 py-3 rounded-xl transition-all group",
                isActive
                  ? "bg-blue-50 text-blue-600 shadow-sm shadow-blue-50"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              )}>
                <item.icon className={cn(
                  "h-5 w-5 shrink-0 transition-transform group-hover:scale-110",
                  isActive ? "text-blue-600" : "text-slate-400 group-hover:text-slate-600"
                )} />
                {!isCollapsed && (
                  <span className="font-medium text-sm whitespace-nowrap">{item.label}</span>
                )}
              </div>
            </Link>
          )
        })}
      </nav>

      {/* Bottom Section */}
      <div className="p-4 border-t border-slate-50 space-y-2">
        <Link href="/help">
          <div className={cn(
            "flex items-center gap-4 px-3 py-3 rounded-xl text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-all group",
            pathname === '/help' && "bg-slate-50 text-slate-900"
          )}>
            <HelpCircle className="h-5 w-5 shrink-0 text-slate-400 group-hover:text-slate-600" />
            {!isCollapsed && <span className="font-medium text-sm">Help</span>}
          </div>
        </Link>
        <Link href="/settings">
          <div className={cn(
            "flex items-center gap-4 px-3 py-3 rounded-xl text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-all group",
            pathname === '/settings' && "bg-slate-50 text-slate-900"
          )}>
            <Settings className="h-5 w-5 shrink-0 text-slate-400 group-hover:text-slate-600" />
            {!isCollapsed && <span className="font-medium text-sm">Settings</span>}
          </div>
        </Link>

        <div className="pt-2">
          <Button
            variant="ghost"
            onClick={handleLogout}
            className={cn(
              "w-full justify-start gap-4 px-3 py-6 rounded-xl text-red-500 hover:text-red-600 hover:bg-red-50 transition-all",
              isCollapsed && "px-0 justify-center"
            )}
          >
            <LogOut className="h-5 w-5 shrink-0" />
            {!isCollapsed && <span className="font-medium">Logout</span>}
          </Button>
        </div>

      </div>
    </aside>
  )
}
