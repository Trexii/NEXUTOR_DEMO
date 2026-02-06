'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  Edit3, 
  MapPin, 
  Mail, 
  Phone, 
  Globe, 
  Camera,
  Plus,
  Brain,
  Zap,
  Star,
  BookOpen,
  Award
} from 'lucide-react'

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)

  return (
    <div className="space-y-8">
      {/* Header with Profile Info */}
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="relative group">
          <Avatar className="h-32 w-32 border-4 border-white shadow-xl">
            <AvatarImage src="" />
            <AvatarFallback className="bg-blue-600 text-white text-3xl font-bold">AS</AvatarFallback>
          </Avatar>
          <button className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-lg border border-slate-100 hover:bg-slate-50 transition-all">
            <Camera className="h-4 w-4 text-slate-600" />
          </button>
        </div>
        
        <div className="flex-1 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Aryan Sawant</h1>
              <p className="text-slate-500 font-medium">Aspiring AI Engineer & UI Designer</p>
            </div>
            <Button 
              onClick={() => setIsEditing(!isEditing)}
              variant={isEditing ? "default" : "outline"}
              className={isEditing ? "bg-blue-600" : "border-slate-200 rounded-xl"}
            >
              {isEditing ? "Save Profile" : <><Edit3 className="h-4 w-4 mr-2" /> Edit Profile</>}
            </Button>
          </div>
          
          <div className="flex flex-wrap gap-4 text-sm text-slate-500 font-medium">
            <div className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-slate-400" />
              Panaji, Goa
            </div>
            <div className="flex items-center gap-1.5">
              <Mail className="h-4 w-4 text-slate-400" />
              aryan@nexutorai.com
            </div>
            <div className="flex items-center gap-1.5">
              <Globe className="h-4 w-4 text-slate-400" />
              nexutorai.com
            </div>
          </div>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* About / Bio */}
        <Card className="md:col-span-2 border-slate-100 shadow-sm rounded-3xl bg-white overflow-hidden">
          <CardHeader>
            <CardTitle className="text-lg font-bold">About Me</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              I am a 3rd-year Engineering student passionate about the intersection of Artificial Intelligence and Human-Centered Design. My goal is to build tools that empower students to navigate their careers with clarity and confidence. Currently exploring Large Language Models and their application in personalized education.
            </p>
            <div className="pt-4 border-t border-slate-50">
              <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Preferred Career Paths</h5>
              <div className="flex flex-wrap gap-3">
                <div className="px-4 py-2 rounded-2xl bg-blue-50 border border-blue-100 flex items-center gap-2">
                  <Brain className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-bold text-blue-700">AI Research Engineer</span>
                </div>
                <div className="px-4 py-2 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center gap-2">
                  <Zap className="h-4 w-4 text-indigo-600" />
                  <span className="text-sm font-bold text-indigo-700">Product Designer</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Dynamic Skills Box */}
        <Card className="md:col-span-1 border-slate-100 shadow-sm rounded-3xl bg-white overflow-hidden group">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-bold">Skills Intelligence</CardTitle>
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-blue-50 hover:text-blue-600">
              <Plus className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              {[
                { name: 'Python', frequency: 12, level: 85 },
                { name: 'React', frequency: 8, level: 70 },
                { name: 'UX Design', frequency: 15, level: 90 },
                { name: 'Data Analysis', frequency: 5, level: 40 }
              ].map((skill, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-700">{skill.name}</span>
                      <Badge variant="secondary" className="bg-slate-50 text-[9px] text-slate-400 border-none px-1.5 py-0">
                        {skill.frequency} chats
                      </Badge>
                    </div>
                    <span className="text-xs font-bold text-slate-400">{skill.level}%</span>
                  </div>
                  <Progress value={skill.level} className="h-1.5 bg-slate-100" />
                </div>
              ))}
            </div>
            <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100/50">
              <div className="flex items-center gap-2 text-blue-600 mb-1">
                <Star className="h-3 w-3 fill-current" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Top Skill</span>
              </div>
              <p className="text-xs text-slate-600">
                AI analysis suggests <span className="font-bold text-slate-900">Empathy</span> is your strongest soft skill across all modules.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Education History */}
        <Card className="md:col-span-1 border-slate-100 shadow-sm rounded-3xl bg-white overflow-hidden">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Education</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="relative pl-6 border-l-2 border-slate-100 space-y-6">
              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-blue-600 border-4 border-white shadow-sm" />
                <h5 className="text-sm font-bold text-slate-900">B.E. Computer Engineering</h5>
                <p className="text-xs text-slate-500">Goa College of Engineering • 2022 - Present</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-slate-200 border-4 border-white shadow-sm" />
                <h5 className="text-sm font-bold text-slate-900">Higher Secondary (Science)</h5>
                <p className="text-xs text-slate-500">Mushtifund Aryaan Higher Secondary School • 2020 - 2022</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Module Progress */}
        <Card className="md:col-span-2 border-slate-100 shadow-sm rounded-3xl bg-white overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-bold">Module Mastery</CardTitle>
            <div className="text-xs font-bold text-slate-400">4 / 12 Completed</div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: 'Getting Started', progress: 100, icon: Zap, color: 'text-yellow-500' },
                { title: 'Aptitude Mastery', progress: 45, icon: BookOpen, color: 'text-blue-500' },
                { title: 'Mock Interviews', progress: 0, icon: MessageSquare, color: 'text-indigo-500' },
                { title: 'Profile Building', progress: 80, icon: Award, color: 'text-emerald-500' }
              ].map((module, i) => (
                <div key={i} className="p-4 rounded-2xl border border-slate-50 bg-slate-50/30 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 bg-white rounded-xl shadow-sm ${module.color}`}>
                        {<module.icon className="h-4 w-4" />}
                      </div>
                      <span className="text-sm font-bold text-slate-700">{module.title}</span>
                    </div>
                    {module.progress === 100 && <Badge className="bg-emerald-100 text-emerald-700 border-none text-[9px]">COMPLETED</Badge>}
                  </div>
                  <Progress value={module.progress} className="h-1.5 bg-white" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  )
}

function MessageSquare({ className }: { className?: string }) {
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
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    </svg>
  )
}
