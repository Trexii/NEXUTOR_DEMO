'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { 
  Sparkles, 
  TrendingUp, 
  MessageSquare, 
  BookOpen, 
  GraduationCap, 
  ArrowRight,
  Brain,
  Target,
  Zap,
  BarChart3
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Welcome back, Aryan! 👋</h1>
        <p className="text-slate-500 mt-1">Here's what's happening with your career journey today.</p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Basic Student Data Card */}
        <Card className="md:col-span-1 border-slate-100 shadow-sm rounded-3xl overflow-hidden bg-white hover:shadow-md transition-all group">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <div className="p-2 bg-blue-50 rounded-xl group-hover:scale-110 transition-transform">
                <Target className="h-4 w-4 text-blue-600" />
              </div>
              My Profile
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Education</p>
              <p className="text-sm font-bold text-slate-700">Engineering Student (Year 3)</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Interest Areas</p>
              <div className="flex flex-wrap gap-2 pt-1">
                <Badge variant="secondary" className="bg-slate-50 text-slate-600 border-none rounded-lg font-medium">AI & ML</Badge>
                <Badge variant="secondary" className="bg-slate-50 text-slate-600 border-none rounded-lg font-medium">UI Design</Badge>
              </div>
            </div>
            <div className="pt-2">
              <Button variant="ghost" className="w-full justify-between text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-xl text-xs font-bold group/btn">
                Complete Profile
                <ArrowRight className="h-3 w-3 group-hover/btn:translate-x-1 transition-transform" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Analytics Card */}
        <Card className="md:col-span-2 border-slate-100 shadow-sm rounded-3xl overflow-hidden bg-white hover:shadow-md transition-all group">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <div className="p-2 bg-indigo-50 rounded-xl group-hover:scale-110 transition-transform">
                <BarChart3 className="h-4 w-4 text-indigo-600" />
              </div>
              Skill Analytics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: 'Technical', value: 75, color: 'bg-blue-500' },
                { label: 'Soft Skills', value: 60, color: 'bg-emerald-500' },
                { label: 'Creativity', value: 90, color: 'bg-orange-500' },
                { label: 'Leadership', value: 45, color: 'bg-indigo-500' }
              ].map((skill, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase">
                    <span>{skill.label}</span>
                    <span>{skill.value}%</span>
                  </div>
                  <Progress value={skill.value} className="h-1.5 bg-slate-100" />
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-slate-50 rounded-2xl flex items-center gap-4 border border-slate-100/50">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm shrink-0">
                <Zap className="h-5 w-5 text-yellow-500 fill-yellow-500" />
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                <span className="font-bold text-slate-900">Pro Tip:</span> Based on your recent module, your <span className="font-bold text-blue-600">Problem Solving</span> skills are in the top 10% of engineering students.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* AI Counselor Card */}
        <Card className="md:col-span-2 border-slate-100 shadow-sm rounded-3xl overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700 hover:shadow-xl hover:shadow-blue-200 transition-all group relative">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
            <MessageSquare className="h-32 w-32 text-white" />
          </div>
          <CardContent className="p-8 space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 border border-white/20 text-white text-[10px] font-bold uppercase tracking-widest">
              <Sparkles className="h-3 w-3" />
              AI Career Counselor
            </div>
            <h3 className="text-3xl font-bold text-white tracking-tight leading-tight max-w-md">
              Get personalized career<br />guidance 24/7.
            </h3>
            <p className="text-blue-100/80 text-sm max-w-sm">
              Your AI coach knows your profile and is ready to help you navigate through your career choices.
            </p>
            <Button className="bg-white text-blue-600 hover:bg-blue-50 rounded-2xl px-6 py-6 h-auto font-bold shadow-lg">
              Start Counseling
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>

        {/* Recommended Modules Card */}
        <Card className="md:col-span-1 border-slate-100 shadow-sm rounded-3xl overflow-hidden bg-white hover:shadow-md transition-all group">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <div className="p-2 bg-emerald-50 rounded-xl group-hover:scale-110 transition-transform">
                <BookOpen className="h-4 w-4 text-emerald-600" />
              </div>
              Current Module
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-900">Career Foundations</h4>
                  <p className="text-xs text-slate-500">Step 3 of 5: Interest Analysis</p>
                </div>
                <Badge className="bg-emerald-100 text-emerald-700 border-none text-[10px]">IN PROGRESS</Badge>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[11px] font-bold text-slate-400">
                  <span>Progress</span>
                  <span>65%</span>
                </div>
                <Progress value={65} className="h-2 bg-slate-50" />
              </div>
            </div>
            <Button className="w-full rounded-2xl py-6 h-auto bg-slate-900 hover:bg-slate-800 text-white font-bold group/btn">
              Resume Module
              <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
            </Button>
          </CardContent>
        </Card>

        {/* Recommended Scholarships Card */}
        <Card className="md:col-span-3 border-slate-100 shadow-sm rounded-3xl overflow-hidden bg-white hover:shadow-md transition-all">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <div className="p-2 bg-yellow-50 rounded-xl">
                <GraduationCap className="h-4 w-4 text-yellow-600" />
              </div>
              Recommended for You
            </CardTitle>
            <Button variant="ghost" className="text-xs font-bold text-blue-600 hover:bg-blue-50 rounded-xl">
              View All
            </Button>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { 
                  title: 'Merit-Based Engineering Scholarship', 
                  desc: 'For students with 85%+ in Physics, Chemistry & Math.',
                  tag: 'Scholarship',
                  deadline: '15 Feb 2026'
                },
                { 
                  title: 'Nexutor Excellence Grant', 
                  desc: 'Financial support for outstanding engineering projects.',
                  tag: 'Grant',
                  deadline: '01 Mar 2026'
                },
                { 
                  title: 'Google Summer of Code 2026', 
                  desc: 'Global program focused on bringing more student developers into open source.',
                  tag: 'Opportunity',
                  deadline: '20 Mar 2026'
                },
                { 
                  title: 'JS Foundation Fellowship', 
                  desc: 'Advanced training and mentorship for frontend developers.',
                  tag: 'Fellowship',
                  deadline: '10 Apr 2026'
                }
              ].map((item, i) => (
                <div key={i} className="p-4 rounded-2xl border border-slate-100 hover:border-blue-100 hover:bg-blue-50/20 transition-all flex items-start gap-4 group cursor-pointer">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 group-hover:bg-blue-600 transition-colors">
                    <Sparkles className="h-5 w-5 text-slate-400 group-hover:text-white transition-colors" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <h5 className="font-bold text-slate-900 text-sm group-hover:text-blue-600 transition-colors">{item.title}</h5>
                      <span className="text-[10px] font-bold text-slate-400">{item.deadline}</span>
                    </div>
                    <p className="text-xs text-slate-500 line-clamp-1">{item.desc}</p>
                    <div className="pt-1">
                      <Badge variant="outline" className="text-[9px] font-bold text-slate-400 border-slate-200 rounded-lg px-2 py-0">
                        {item.tag}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  )
}
