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
  Book, 
  FileText, 
  Download, 
  Eye,
  Star,
  Clock,
  ChevronRight
} from 'lucide-react'
import { cn } from '@/lib/utils'

const books = [
  {
    id: 'b1',
    title: 'Designing Your Life',
    author: 'Bill Burnett & Dave Evans',
    category: 'Career Strategy',
    rating: 4.8,
    recommended: true,
    pages: 240
  },
  {
    id: 'b2',
    title: 'Clean Code',
    author: 'Robert C. Martin',
    category: 'Engineering',
    rating: 4.9,
    recommended: true,
    pages: 464
  },
  {
    id: 'b3',
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Productivity',
    rating: 4.9,
    recommended: false,
    pages: 320
  }
]

const papers = [
  {
    id: 'p1',
    title: 'GCET 2024 Physics Paper',
    type: 'Entrance Exam',
    year: '2024',
    difficulty: 'Medium',
    recommended: true
  },
  {
    id: 'p2',
    title: 'JEE Advanced 2025 Mock',
    type: 'Mock Test',
    year: '2025',
    difficulty: 'Hard',
    recommended: true
  }
]

export default function ResourcesPage() {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Curated Resources</h1>
        <p className="text-slate-500 mt-1">Hand-picked books and papers to accelerate your career growth.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
          <Input 
            placeholder="Search books or exam papers..." 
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

      <Tabs defaultValue="books" className="space-y-8">
        <TabsList className="bg-slate-100/50 p-1.5 rounded-2xl border border-slate-100 h-auto gap-2">
          <TabsTrigger 
            value="books" 
            className="rounded-xl px-8 py-3 font-bold text-sm data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm"
          >
            Recommended Books
          </TabsTrigger>
          <TabsTrigger 
            value="papers" 
            className="rounded-xl px-8 py-3 font-bold text-sm data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm"
          >
            Exam Papers
          </TabsTrigger>
        </TabsList>

        <TabsContent value="books" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {books.filter(b => b.title.toLowerCase().includes(searchQuery.toLowerCase())).map((book) => (
              <Card key={book.id} className="border-slate-100 shadow-sm rounded-3xl bg-white hover:shadow-md transition-all group overflow-hidden flex flex-col">
                <div className="h-48 bg-slate-100 flex items-center justify-center relative overflow-hidden">
                  <Book className="h-16 w-16 text-slate-300 group-hover:scale-110 transition-transform" />
                  {book.recommended && (
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-blue-600 text-white border-none text-[9px] font-bold">RECOMMENDED</Badge>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                    <Button variant="secondary" size="sm" className="rounded-xl font-bold bg-white text-slate-900 border-none">
                      <Eye className="h-4 w-4 mr-2" /> Read
                    </Button>
                    <Button variant="secondary" size="icon" className="rounded-xl bg-white/20 text-white border-none backdrop-blur-md">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <CardContent className="p-6 space-y-4 flex-1">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" className="bg-blue-50 text-blue-600 border-none text-[10px] rounded-lg">{book.category}</Badge>
                      <div className="flex items-center gap-1 text-yellow-500">
                        <Star className="h-3 w-3 fill-current" />
                        <span className="text-xs font-bold">{book.rating}</span>
                      </div>
                    </div>
                    <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors pt-2">{book.title}</h4>
                    <p className="text-xs text-slate-500">by {book.author}</p>
                  </div>
                  <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest pt-2">
                    <span className="flex items-center gap-1"><FileText className="h-3 w-3" /> {book.pages} pages</span>
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> 8h read</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="papers" className="space-y-6">
          <div className="grid grid-cols-1 gap-4">
            {papers.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase())).map((paper) => (
              <Card key={paper.id} className="border-slate-100 shadow-sm rounded-3xl bg-white hover:shadow-md hover:border-indigo-100 transition-all cursor-pointer group">
                <CardContent className="p-6 flex items-center justify-between">
                  <div className="flex items-center gap-5">
                    <div className={cn(
                      "p-4 rounded-2xl transition-colors shrink-0",
                      paper.recommended ? "bg-indigo-600 text-white" : "bg-slate-50 text-slate-400"
                    )}>
                      <FileText className="h-6 w-6" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{paper.title}</h4>
                        <Badge variant="secondary" className="bg-slate-50 text-slate-500 border-none font-bold text-[10px] rounded-lg">{paper.type}</Badge>
                      </div>
                      <div className="flex gap-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                        <span>Year: {paper.year}</span>
                        <span>Difficulty: {paper.difficulty}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button variant="ghost" size="icon" className="rounded-xl text-slate-400 hover:text-indigo-600 hover:bg-indigo-50">
                      <Download className="h-5 w-5" />
                    </Button>
                    <Button className="rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-6">
                      Solve Now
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
