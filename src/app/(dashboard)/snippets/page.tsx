'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  Search, 
  Bookmark, 
  Trash2, 
  ExternalLink,
  MessageSquare,
  Sparkles,
  BookOpen,
  Edit3,
  StickyNote,
  ChevronRight
} from 'lucide-react'
import { cn } from '@/lib/utils'

const initialSnippets = [
  {
    id: '1',
    source: 'AI Counselor',
    text: "Based on your skills in Python and UX, I'd recommend looking into Creative Technologist roles. It combines technical implementation with design strategy.",
    timestamp: '2 hours ago',
    notes: 'Look up specific job descriptions for Creative Technologist roles in India.',
    tags: ['Career Path', 'AI']
  },
  {
    id: '2',
    source: 'Getting Started Module',
    text: "Your core strengths lean towards analytical thinking and problem-solving. This aligns well with engineering and data science fields.",
    timestamp: 'Yesterday',
    notes: 'Discuss this with my mentor.',
    tags: ['Assessment']
  },
  {
    id: '3',
    source: 'Aptitude Mastery',
    text: "To improve your quantitative score, focus on permutation and combination problems. These currently represent 40% of your incorrect answers.",
    timestamp: '3 days ago',
    notes: 'Practice 10 problems daily.',
    tags: ['Aptitude', 'Improvement']
  }
]

export default function SnippetsPage() {
  const [snippets, setSnippets] = useState(initialSnippets)
  const [selectedSnippet, setSelectedSnippet] = useState(initialSnippets[0])
  const [searchQuery, setSearchQuery] = useState('')

  const filteredSnippets = snippets.filter(s => 
    s.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.source.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Saved Snippets</h1>
        <p className="text-slate-500 mt-1">Quick access to important parts of your AI conversations.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* List of Snippets */}
        <div className="lg:col-span-1 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <Input 
              placeholder="Search snippets..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 rounded-xl border-slate-100 bg-white"
            />
          </div>
          
          <div className="space-y-3 max-h-[calc(100vh-300px)] overflow-y-auto no-scrollbar pr-1">
            {filteredSnippets.map((snippet) => (
              <div 
                key={snippet.id}
                onClick={() => setSelectedSnippet(snippet)}
                className={cn(
                  "p-4 rounded-2xl border transition-all cursor-pointer group",
                  selectedSnippet.id === snippet.id 
                    ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-100" 
                    : "bg-white border-slate-100 hover:border-blue-200"
                )}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {snippet.source === 'AI Counselor' ? (
                      <Sparkles className={cn("h-3 w-3", selectedSnippet.id === snippet.id ? "text-blue-100" : "text-blue-600")} />
                    ) : (
                      <BookOpen className={cn("h-3 w-3", selectedSnippet.id === snippet.id ? "text-blue-100" : "text-emerald-600")} />
                    )}
                    <span className={cn("text-[10px] font-bold uppercase tracking-widest", selectedSnippet.id === snippet.id ? "text-blue-100" : "text-slate-400")}>
                      {snippet.source}
                    </span>
                  </div>
                  <span className={cn("text-[10px] font-medium", selectedSnippet.id === snippet.id ? "text-blue-200" : "text-slate-400")}>
                    {snippet.timestamp}
                  </span>
                </div>
                <p className={cn("text-xs line-clamp-2 leading-relaxed font-medium", selectedSnippet.id === snippet.id ? "text-white" : "text-slate-700")}>
                  {snippet.text}
                </p>
                <div className="flex gap-2 mt-3">
                  {snippet.tags.map(tag => (
                    <Badge key={tag} className={cn(
                      "text-[9px] px-1.5 py-0 border-none rounded-md font-bold",
                      selectedSnippet.id === snippet.id ? "bg-white/20 text-white" : "bg-slate-50 text-slate-400"
                    )}>
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Snippet Detail & Notes */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-slate-100 shadow-sm rounded-3xl overflow-hidden bg-white">
            <CardHeader className="border-b border-slate-50 flex flex-row items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 rounded-xl">
                  <Bookmark className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <CardTitle className="text-lg font-bold">Saved Snippet</CardTitle>
                  <p className="text-xs text-slate-400 font-medium">From {selectedSnippet.source} • {selectedSnippet.timestamp}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="rounded-xl text-slate-400 hover:text-blue-600">
                  <ExternalLink className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              <div className="relative">
                <div className="absolute -left-4 top-0 bottom-0 w-1 bg-blue-600 rounded-full" />
                <p className="text-lg font-medium text-slate-700 leading-relaxed italic">
                  "{selectedSnippet.text}"
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-100 shadow-sm rounded-3xl overflow-hidden bg-white">
            <CardHeader>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <StickyNote className="h-5 w-5 text-yellow-500" />
                Personal Notes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <textarea 
                value={selectedSnippet.notes}
                onChange={(e) => setSelectedSnippet({...selectedSnippet, notes: e.target.value})}
                placeholder="Add your thoughts or action items here..."
                className="w-full min-h-[200px] bg-slate-50 rounded-2xl border-none outline-none p-6 text-slate-600 text-sm leading-relaxed placeholder:text-slate-400 focus:ring-2 focus:ring-blue-100 transition-all resize-none"
              />
              <div className="flex justify-end">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-6 font-bold shadow-lg shadow-blue-100">
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
