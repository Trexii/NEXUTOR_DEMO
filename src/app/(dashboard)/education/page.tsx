'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Search,
  Filter,
  GraduationCap,
  FileText,
  Sparkles,
  ArrowRight,
  MapPin,
  Calendar,
  ExternalLink,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import ChatInterface from '@/components/ChatInterface'
import { cn } from '@/lib/utils'

const scholarships = [
  {
    id: 's1',
    title: 'Merit-Based Engineering Scholarship',
    description: 'A comprehensive scholarship for engineering students with excellent academic records. Covers tuition fees and living expenses.',
    eligibility: '85%+ in PCM, Goa Resident',
    deadline: '15 Feb 2026',
    amount: '₹50,000 / year',
    recommended: true
  },
  {
    id: 's2',
    title: 'Nexutor Excellence Grant',
    description: 'Financial support for students working on innovative technology projects or social impact startups.',
    eligibility: 'All students',
    deadline: '01 Mar 2026',
    amount: 'Up to ₹1,00,000',
    recommended: true
  },
  {
    id: 's3',
    title: 'Women in Tech Foundation',
    description: 'Scholarship specifically for female students pursuing computer science or related fields.',
    eligibility: 'Female students, 2nd year+',
    deadline: '20 Mar 2026',
    amount: '₹75,000',
    recommended: false
  }
]

const exams = [
  {
    id: 'e1',
    title: 'GCET 2026',
    description: 'Goa Common Entrance Test for admissions to Professional Degree courses in the State of Goa.',
    eligibility: '12th Science Students',
    date: 'May 2026',
    registration: 'Open Feb 2026',
    recommended: true
  },
  {
    id: 'e2',
    title: 'JEE Advanced',
    description: 'The second stage of the Joint Entrance Examination for admission to IITs.',
    eligibility: 'Top JEE Main rankers',
    date: 'June 2026',
    registration: 'Starts April 2026',
    recommended: true
  }
]

export default function EducationPage() {
  const [selectedItem, setSelectedItem] = useState<any | null>(null)
  const [showAIChat, setShowAIChat] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  if (showAIChat && selectedItem) {
    return (
      <div className="space-y-6">
        <Button
          variant="ghost"
          onClick={() => setShowAIChat(false)}
          className="hover:bg-blue-50 text-blue-600 rounded-xl font-bold"
        >
          <ChevronLeft className="h-4 w-4 mr-2" />
          Back to Details
        </Button>
        <ChatInterface
          title={`Help with ${selectedItem.title}`}
          subtitle="AI Assistant for Applications"
          mode="scholarship"
        />
      </div>
    )
  }

  if (selectedItem) {
    return (
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
        <Button
          variant="ghost"
          onClick={() => setSelectedItem(null)}
          className="hover:bg-blue-50 text-blue-600 rounded-xl font-bold"
        >
          <ChevronLeft className="h-4 w-4 mr-2" />
          Back to List
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2 border-slate-100 shadow-sm rounded-3xl bg-white overflow-hidden">
            <CardHeader className="p-8 border-b border-slate-50">
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge className="bg-blue-50 text-blue-600 border-none font-bold uppercase tracking-widest text-[10px]">
                  {selectedItem.amount ? 'Scholarship' : 'Entrance Exam'}
                </Badge>
                {selectedItem.recommended && (
                  <Badge className="bg-yellow-50 text-yellow-600 border-none font-bold uppercase tracking-widest text-[10px] flex items-center gap-1">
                    <Sparkles className="h-3 w-3" /> Recommended
                  </Badge>
                )}
              </div>
              <CardTitle className="text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
                {selectedItem.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              <div className="space-y-4">
                <h4 className="font-bold text-slate-900 text-lg">Description</h4>
                <p className="text-slate-600 leading-relaxed">{selectedItem.description}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100/50">
                  <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Eligibility</h5>
                  <p className="text-sm font-bold text-slate-700">{selectedItem.eligibility}</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100/50">
                  <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                    {selectedItem.deadline ? 'Deadline' : 'Exam Date'}
                  </h5>
                  <p className="text-sm font-bold text-slate-700">{selectedItem.deadline || selectedItem.date}</p>
                </div>
                {selectedItem.amount && (
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100/50">
                    <h5 className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-1">Scholarship Amount</h5>
                    <p className="text-sm font-bold text-emerald-700">{selectedItem.amount}</p>
                  </div>
                )}
              </div>

              <div className="pt-8 flex flex-col sm:flex-row gap-4">
                <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl py-7 h-auto font-bold shadow-xl shadow-blue-100">
                  Apply Now
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
                <Button
                  onClick={() => setShowAIChat(true)}
                  variant="outline"
                  className="flex-1 border-slate-200 rounded-2xl py-7 h-auto font-bold text-slate-700 hover:bg-slate-50 gap-2"
                >
                  <Sparkles className="h-4 w-4 text-blue-600" />
                  Get AI Help
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="border-slate-100 shadow-sm rounded-3xl bg-white overflow-hidden">
              <CardHeader>
                <CardTitle className="text-lg font-bold">Important Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-slate-50">
                  <span className="text-sm text-slate-500">Success Rate</span>
                  <span className="text-sm font-bold text-slate-900">12%</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-slate-50">
                  <span className="text-sm text-slate-500">Applications</span>
                  <span className="text-sm font-bold text-slate-900">2.5k+</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-sm text-slate-500">Competition</span>
                  <Badge className="bg-orange-100 text-orange-700 border-none text-[10px]">HIGH</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="border-blue-100 shadow-sm rounded-3xl bg-blue-600 overflow-hidden text-white">
              <CardContent className="p-6 space-y-4">
                <Sparkles className="h-8 w-8 text-blue-200" />
                <h4 className="font-bold text-lg">AI Tip</h4>
                <p className="text-sm text-blue-100 leading-relaxed">
                  "Based on your profile, you should highlight your 'Goa Innovation Project' in your application for this scholarship."
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Education & Excellence</h1>
        <p className="text-slate-500 mt-1">Discover scholarships and exams tailored to your profile.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
          <Input
            placeholder="Search scholarships or exams..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 h-12 rounded-2xl border-slate-100 bg-white"
          />
        </div>
        <Button variant="outline" className="h-12 rounded-2xl border-slate-100 bg-white gap-2 font-bold px-6">
          <Filter className="h-4 w-4" />
          Filters
        </Button>
      </div>

      <Tabs defaultValue="scholarships" className="space-y-8">
        <TabsList className="bg-slate-100/50 p-1.5 rounded-2xl border border-slate-100 h-auto gap-2">
          <TabsTrigger
            value="scholarships"
            className="rounded-xl px-8 py-3 font-bold text-sm data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm"
          >
            Scholarships
          </TabsTrigger>
          <TabsTrigger
            value="exams"
            className="rounded-xl px-8 py-3 font-bold text-sm data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm"
          >
            Entrance Exams
          </TabsTrigger>
        </TabsList>

        <TabsContent value="scholarships" className="space-y-6">
          <div className="grid grid-cols-1 gap-4">
            {scholarships.filter(s => s.title.toLowerCase().includes(searchQuery.toLowerCase())).sort((a, b) => (a.recommended === b.recommended ? 0 : a.recommended ? -1 : 1)).map((s) => (
              <Card
                key={s.id}
                onClick={() => setSelectedItem(s)}
                className="border-slate-100 shadow-sm rounded-3xl bg-white hover:shadow-md hover:border-blue-200 transition-all cursor-pointer group"
              >
                <CardContent className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-start gap-5">
                    <div className={cn(
                      "p-4 rounded-2xl transition-colors shrink-0",
                      s.recommended ? "bg-blue-600 text-white" : "bg-slate-50 text-slate-400"
                    )}>
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{s.title}</h4>
                        {s.recommended && (
                          <Badge className="bg-blue-50 text-blue-600 border-none font-bold text-[9px] px-2 py-0">RECOMMENDED</Badge>
                        )}
                      </div>
                      <p className="text-sm text-slate-500 line-clamp-1">{s.description}</p>
                      <div className="flex flex-wrap gap-4 pt-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                        <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {s.deadline}</span>
                        <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {s.eligibility}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 border-t md:border-t-0 md:border-l border-slate-50 pt-4 md:pt-0 md:pl-6">
                    <div className="text-right hidden sm:block">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Amount</p>
                      <p className="text-lg font-bold text-emerald-600">{s.amount}</p>
                    </div>
                    <Button variant="ghost" size="icon" className="rounded-full hover:bg-blue-50 hover:text-blue-600">
                      <ChevronRight className="h-5 w-5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="exams" className="space-y-6">
          <div className="grid grid-cols-1 gap-4">
            {exams.filter(e => e.title.toLowerCase().includes(searchQuery.toLowerCase())).sort((a, b) => (a.recommended === b.recommended ? 0 : a.recommended ? -1 : 1)).map((e) => (
              <Card
                key={e.id}
                onClick={() => setSelectedItem(e)}
                className="border-slate-100 shadow-sm rounded-3xl bg-white hover:shadow-md hover:border-blue-200 transition-all cursor-pointer group"
              >
                <CardContent className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-start gap-5">
                    <div className={cn(
                      "p-4 rounded-2xl transition-colors shrink-0",
                      e.recommended ? "bg-indigo-600 text-white" : "bg-slate-50 text-slate-400"
                    )}>
                      <FileText className="h-6 w-6" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{e.title}</h4>
                        {e.recommended && (
                          <Badge className="bg-indigo-50 text-indigo-600 border-none font-bold text-[9px] px-2 py-0">RECOMMENDED</Badge>
                        )}
                      </div>
                      <p className="text-sm text-slate-500 line-clamp-1">{e.description}</p>
                      <div className="flex flex-wrap gap-4 pt-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                        <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {e.date}</span>
                        <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {e.eligibility}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 border-t md:border-t-0 md:border-l border-slate-50 pt-4 md:pt-0 md:pl-6">
                    <div className="text-right hidden sm:block">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Status</p>
                      <p className="text-lg font-bold text-indigo-600">{e.registration}</p>
                    </div>
                    <Button variant="ghost" size="icon" className="rounded-full hover:bg-indigo-50 hover:text-indigo-600">
                      <ChevronRight className="h-5 w-5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
