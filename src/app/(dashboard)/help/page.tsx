'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  HelpCircle,
  MessageSquare,
  Phone,
  PlayCircle,
  Search,
  ChevronRight,
  Sparkles,
  LifeBuoy
} from 'lucide-react'
import { Input } from '@/components/ui/input'
import ChatInterface from '@/components/ChatInterface'

export default function HelpPage() {
  const [showAIChat, setShowAIChat] = useState(false)

  if (showAIChat) {
    return (
      <div className="space-y-6">
        <Button
          variant="ghost"
          onClick={() => setShowAIChat(false)}
          className="hover:bg-blue-50 text-blue-600 rounded-xl font-bold"
        >
          <ChevronLeft className="h-4 w-4 mr-2" />
          Back to Help
        </Button>
        <ChatInterface
          title="App Support AI"
          subtitle="How can I help you navigate Nexutor?"
          mode="general"
        />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-4 pt-8">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">How can we help?</h1>
        <p className="text-slate-500">Search for help articles or talk to our AI support team.</p>
        <div className="relative max-w-lg mx-auto">
          <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
          <Input
            placeholder="Search for articles, guides..."
            className="pl-12 h-14 rounded-2xl border-slate-100 bg-white shadow-lg shadow-slate-100/50"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
        <Card
          onClick={() => setShowAIChat(true)}
          className="border-slate-100 shadow-sm rounded-3xl bg-white hover:shadow-md hover:border-blue-200 transition-all cursor-pointer group p-4"
        >
          <CardContent className="pt-6 space-y-4 text-center">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
              <MessageSquare className="h-8 w-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Chat with AI</h3>
            <p className="text-xs text-slate-500 leading-relaxed">Get instant help with navigating the app and its features.</p>
          </CardContent>
        </Card>

        <Card className="border-slate-100 shadow-sm rounded-3xl bg-white hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer group p-4">
          <CardContent className="pt-6 space-y-4 text-center">
            <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
              <Phone className="h-8 w-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Helpline</h3>
            <p className="text-xs text-slate-500 leading-relaxed">Talk to our career support specialists for complex queries.</p>
          </CardContent>
        </Card>

        <Card className="border-slate-100 shadow-sm rounded-3xl bg-white hover:shadow-md hover:border-emerald-200 transition-all cursor-pointer group p-4">
          <CardContent className="pt-6 space-y-4 text-center">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
              <PlayCircle className="h-8 w-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Instructions</h3>
            <p className="text-xs text-slate-500 leading-relaxed">Restart the onboarding tour to learn about Nexutor features.</p>
          </CardContent>
        </Card>
      </div>

      <div className="max-w-3xl mx-auto space-y-4 pt-12">
        <h4 className="font-bold text-slate-900 text-xl px-2">Frequently Asked Questions</h4>
        {[
          "How do I unlock more AI coach sessions?",
          "Can I download my career summary as a PDF?",
          "How does the resume reader work?",
          "What is the difference between Basic and Advanced plans?"
        ].map((q, i) => (
          <div key={i} className="flex items-center justify-between p-6 bg-white rounded-2xl border border-slate-100 hover:border-blue-100 transition-all cursor-pointer group">
            <span className="text-sm font-bold text-slate-700 group-hover:text-blue-600 transition-colors">{q}</span>
            <ChevronRight className="h-4 w-4 text-slate-300" />
          </div>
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
