'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import {
  Sparkles,
  MessageSquare,
  BookOpen,
  GraduationCap,
  ArrowRight,
  Target,
  Zap,
  Award,
  Loader2,
  Calendar,
  Briefcase
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { useProfile } from '@/contexts/ProfileContext'
import Link from 'next/link'
import SkillAnalyticsCard from '@/components/dashboard/SkillAnalyticsCard'

export default function DashboardPage() {
  const { profile, isLoading: loading } = useProfile()

  // Time-based greeting
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[500px]">
        <Loader2 className="h-12 w-12 animate-spin text-blue-600" />
      </div>
    )
  }

  // Safe Stats
  const skillsCount = profile?.skills ? Object.keys(profile.skills).length : 0
  const interestsCount = profile?.interests ? Object.values(profile.interests).flat().length : 0
  const modulesCompleted = profile?.usageStats?.modulesCompletedCount || 0

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            {greeting}, {profile?.firstName || profile?.displayName?.split(' ')[0] || 'Scholar'}! 👋
          </h1>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-sm font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-lg border border-blue-100">
              @{profile?.username || 'user'}
            </span>
            <p className="text-slate-500 text-sm italic">
              {/* Use Intelligence Summary if available, else standard fallback */}
              "{profile?.intelligenceSummary ? (
                profile.intelligenceSummary.length > 80
                  ? profile.intelligenceSummary.substring(0, 80) + '...'
                  : profile.intelligenceSummary
              ) : (
                profile?.aspiration ? `Aspiring ${profile.aspiration}` : "Let's shape your journey."
              )}"
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <div className="px-4 py-2 bg-white rounded-2xl border border-slate-100 flex items-center gap-2 shadow-sm">
            <Zap className="h-4 w-4 text-amber-500 fill-amber-500" />
            <span className="text-sm font-bold text-slate-700">{skillsCount} Skills</span>
          </div>
          <div className="px-4 py-2 bg-white rounded-2xl border border-slate-100 flex items-center gap-2 shadow-sm">
            <Target className="h-4 w-4 text-blue-500" />
            <span className="text-sm font-bold text-slate-700">{interestsCount} Interests</span>
          </div>
        </div>
      </div>

      {/* Bento Grid Layout - Strict 3 Columns */}
      <div className="grid grid-cols-12 gap-6">

        {/* LEFT COLUMN (3 cols) - Profile Summary */}
        <div className="col-span-12 md:col-span-3 space-y-6">
          <Card className="border-slate-100 shadow-sm rounded-3xl overflow-hidden bg-white">
            <CardHeader className="text-center pb-2">
              <div className="w-20 h-20 mx-auto bg-slate-100 rounded-full mb-3 overflow-hidden">
                {/* Placeholder for Profile Pic */}
                <div className="w-full h-full flex items-center justify-center bg-blue-100 text-blue-600 font-bold text-2xl">
                  {profile?.firstName?.[0] || 'U'}
                </div>
              </div>
              <CardTitle className="text-xl font-bold text-slate-900">
                {profile?.firstName} {profile?.lastName}
              </CardTitle>
              <p className="text-sm text-blue-600 font-bold">@{profile?.username}</p>
            </CardHeader>
            <CardContent className="space-y-4 text-center">
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                <p className="text-xs text-slate-400 uppercase font-bold mb-1">Education</p>
                <p className="text-sm font-bold text-slate-900 line-clamp-1">{profile?.institutionName}</p>
                <p className="text-xs text-slate-500">{profile?.academic?.class || profile?.academic?.degree}</p>
              </div>
              <div className="flex flex-wrap gap-2 justify-center">
                {Object.keys(profile?.skills || {}).slice(0, 3).map(skill => (
                  <Badge key={skill} variant="secondary" className="bg-white border border-slate-200 text-slate-600">
                    {skill}
                  </Badge>
                ))}
              </div>
              <Link href="/profile" className="block">
                <Button variant="outline" className="w-full rounded-xl text-xs">Edit Profile</Button>
              </Link>
            </CardContent>
          </Card>

          {/* Current Plan Mini Card */}
          <Card className="bg-slate-900 text-white rounded-3xl shadow-lg border-none">
            <CardContent className="p-6">
              <p className="text-xs font-bold text-slate-400 uppercase mb-2">Current Plan</p>
              <div className="flex justify-between items-end">
                <div>
                  <h3 className="text-2xl font-bold">Free</h3>
                  <p className="text-xs text-slate-400">Basic Access</p>
                </div>
                <Button size="sm" className="bg-white text-slate-900 hover:bg-slate-100 rounded-lg text-xs font-bold">
                  Upgrade
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* CENTER COLUMN (6 cols) - AI Coach & Modules */}
        <div className="col-span-12 md:col-span-6 space-y-6">
          {/* AI Career Coach Card */}
          <Card className="border-slate-100 shadow-sm rounded-3xl overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700 relative group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
              <MessageSquare className="h-40 w-40 text-white" />
            </div>
            <CardContent className="p-8 space-y-6 relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 border border-white/20 text-white text-[10px] font-bold uppercase tracking-widest">
                <Sparkles className="h-3 w-3" />
                AI Career Counselor
              </div>
              <h3 className="text-3xl font-bold text-white tracking-tight leading-tight max-w-md">
                {profile?.aspiration
                  ? `Let's work on becoming a ${profile.aspiration}.`
                  : "Discover your true potential today."}
              </h3>
              <p className="text-blue-100/80 text-sm max-w-sm">
                {modulesCompleted < 2
                  ? "Complete 2 more modules to unlock personalized mentorship."
                  : "Your AI coach is ready to analyze your latest progress."}
              </p>

              {modulesCompleted < 2 ? (
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-black/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white/80 w-1/3"></div>
                  </div>
                  <span className="text-xs font-bold text-white">1/2 Modules</span>
                </div>
              ) : (
                <Link href="/coach">
                  <Button className="bg-white text-blue-600 hover:bg-blue-50 rounded-2xl px-6 py-6 h-auto font-bold shadow-lg border-b-4 border-blue-50/20 active:border-b-0 active:translate-y-1 transition-all">
                    Chat with AI Coach
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>

          {/* Recommended Modules - Horizontal Stack */}
          <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-blue-600" /> Recommended Modules
              </h3>
              <Button variant="ghost" size="sm" className="text-xs text-slate-500">View All</Button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 hover:bg-blue-50 transition-colors cursor-pointer group border border-slate-100 hover:border-blue-100">
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform">
                  🚀
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-slate-900 text-sm">Intro to {Object.keys(profile?.interests || {})[0] || 'Innovation'}</h4>
                  <p className="text-xs text-slate-500">Beginner • 15 mins</p>
                </div>
                <Button size="sm" variant="secondary" className="rounded-xl px-4 font-bold bg-white text-slate-900 border border-slate-200">Start</Button>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 hover:bg-blue-50 transition-colors cursor-pointer group border border-slate-100 hover:border-blue-100">
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform">
                  🧠
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-slate-900 text-sm">Critical Thinking Basics</h4>
                  <p className="text-xs text-slate-500">Core Skill • 20 mins</p>
                </div>
                <Button size="sm" variant="secondary" className="rounded-xl px-4 font-bold bg-white text-slate-900 border border-slate-200">Start</Button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (3 cols) - Analytics & Scholarships */}
        <div className="col-span-12 md:col-span-3 space-y-6">

          {/* Skill Analytics Snapshot */}
          <SkillAnalyticsCard
            skills={profile?.skills || {}}
            limit={5}
            className="shadow-sm border-slate-100"
          />

          {/* Scholarships / Opportunites */}
          <Card className="border-slate-100 shadow-sm rounded-3xl overflow-hidden bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-emerald-600" />
                {profile?.userType === 'college' ? 'Internships' : 'Scholarships'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[1, 2].map((_, i) => (
                <div key={i} className="p-3 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-emerald-50/50 transition-colors cursor-pointer">
                  <div className="flex justify-between items-start mb-1">
                    <Badge className="text-[10px] bg-white border-slate-200 text-slate-500">
                      {profile?.userType === 'college' ? 'Internship' : 'Merit'}
                    </Badge>
                    <span className="text-[10px] font-bold text-slate-400">Due in 5d</span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 line-clamp-1">
                    {profile?.userType === 'college' ? 'Frontend Dev React' : 'National Talent Search'}
                  </h4>
                  <p className="text-[10px] text-slate-500 mt-1">Global opportunity for students.</p>
                </div>
              ))}
              <Button variant="ghost" className="w-full text-xs font-bold text-slate-500 hover:text-slate-900">
                View All
              </Button>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  )
}
