'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import {
  Search,
  Filter,
  Play,
  CheckCircle2,
  Clock,
  Lock,
  ArrowRight,
  BookOpen,
  Sparkles
} from 'lucide-react'
import ChatInterface from '@/components/ChatInterface'
import { cn } from '@/lib/utils'

const modules = [
  {
    id: 1,
    title: "Getting Started",
    description: "The fundamental module to assess your interests and current career standing.",
    duration: "15-20 mins",
    progress: 100,
    locked: false,
    category: "Assessment"
  },
  {
    id: 2,
    title: "Aptitude Mastery",
    description: "Practice quantitative and qualitative reasoning with real-time AI feedback.",
    duration: "45 mins",
    progress: 45,
    locked: false,
    category: "Skills"
  },
  {
    id: 3,
    title: "Resume Builder AI",
    description: "Learn how to structure your resume to beat ATS systems and impress recruiters.",
    duration: "30 mins",
    progress: 0,
    locked: false,
    category: "Career"
  },
  {
    id: 4,
    title: "Mock Interview: Technical",
    description: "Simulate a real-world technical interview with our specialized AI agent.",
    duration: "60 mins",
    progress: 0,
    locked: true,
    category: "Interview"
  },
  {
    id: 5,
    title: "Soft Skills Deep Dive",
    description: "Focus on communication, empathy, and leadership in professional settings.",
    duration: "40 mins",
    progress: 0,
    locked: true,
    category: "Skills"
  },
  {
    id: 6,
    title: "Entrepreneurship 101",
    description: "Explore the basics of starting your own venture and finding product-market fit.",
    duration: "50 mins",
    progress: 0,
    locked: true,
    category: "Business"
  }
]

export default function ModulesPage() {
  const [selectedModule, setSelectedModule] = useState<typeof modules[0] | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  if (selectedModule) {
    return (
      <div className="space-y-6">
        <Button
          variant="ghost"
          onClick={() => setSelectedModule(null)}
          className="hover:bg-blue-50 text-blue-600 rounded-xl font-bold"
        >
          <ChevronLeft className="h-4 w-4 mr-2" />
          Back to Modules
        </Button>
        <ChatInterface
          title={selectedModule.title}
          subtitle={`Interactive Module • ${selectedModule.category}`}
        />
      </div>
    )
  }

  const filteredModules = modules.filter(m =>
    m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Learning Modules</h1>
          <p className="text-slate-500 mt-1">Complete modules to unlock more features and insights.</p>
        </div>

        <div className="flex items-center gap-4 bg-white p-2 rounded-2xl border border-slate-100 shadow-sm">
          <div className="px-4 border-r border-slate-100">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Progress</p>
            <p className="text-lg font-bold text-slate-900">4 / 12</p>
          </div>
          <div className="w-32 px-4">
            <Progress value={33} className="h-2 bg-slate-50" />
          </div>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
          <Input
            placeholder="Search modules..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 h-12 rounded-2xl border-slate-100 bg-white focus:ring-blue-100 transition-all"
          />
        </div>
        <Button variant="outline" className="h-12 rounded-2xl border-slate-100 bg-white gap-2 text-slate-600 font-bold px-6">
          <Filter className="h-4 w-4" />
          Filters
        </Button>
      </div>

      {/* Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredModules.map((module) => (
          <Card key={module.id} className={cn(
            "border-slate-100 shadow-sm rounded-3xl overflow-hidden bg-white hover:shadow-md transition-all group flex flex-col",
            module.locked && "opacity-75"
          )}>
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start mb-4">
                <div className={cn(
                  "p-3 rounded-2xl group-hover:scale-110 transition-transform",
                  module.locked ? "bg-slate-100 text-slate-400" : "bg-blue-50 text-blue-600"
                )}>
                  {module.locked ? <Lock className="h-5 w-5" /> : <BookOpen className="h-5 w-5" />}
                </div>
                <Badge variant="secondary" className="bg-slate-50 text-slate-500 border-none font-bold text-[10px] uppercase tracking-wider rounded-lg">
                  {module.category}
                </Badge>
              </div>
              <CardTitle className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                {module.title}
              </CardTitle>
              <p className="text-sm text-slate-500 line-clamp-2 mt-2 leading-relaxed">
                {module.description}
              </p>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-xs font-bold text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {module.duration}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5" />
                    AI-Assisted
                  </div>
                </div>
                {module.progress > 0 && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase">
                      <span>Progress</span>
                      <span>{module.progress}%</span>
                    </div>
                    <Progress value={module.progress} className="h-1.5 bg-slate-50" />
                  </div>
                )}
              </div>
            </CardContent>
            <CardFooter className="pt-2 pb-6 px-6">
              {module.locked ? (
                <Button className="w-full rounded-2xl py-6 h-auto bg-slate-100 text-slate-400 font-bold border-none" disabled>
                  <Lock className="h-4 w-4 mr-2" />
                  Basic Plan Required
                </Button>
              ) : (
                <Button
                  onClick={() => setSelectedModule(module)}
                  className={cn(
                    "w-full rounded-2xl py-6 h-auto font-bold transition-all active:scale-[0.98]",
                    module.progress === 100
                      ? "bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
                      : "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-100"
                  )}
                >
                  {module.progress === 100 ? (
                    <><CheckCircle2 className="h-4 w-4 mr-2" /> Review Module</>
                  ) : module.progress > 0 ? (
                    "Resume Learning"
                  ) : (
                    "Start Module"
                  )}
                  {module.progress < 100 && <ArrowRight className="h-4 w-4 ml-2" />}
                </Button>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}

function ChevronLeft({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
  )
}
