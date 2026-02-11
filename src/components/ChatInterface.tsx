'use client'

import { useState, useRef, useEffect } from 'react'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  Send,
  Paperclip,
  Mic,
  MoreVertical,
  Power,
  Sparkles,
  ChevronLeft,
  Bookmark,
  History,
  Info
} from 'lucide-react'
import { cn } from '@/lib/utils'

import { useChat, ChatMode } from '@/hooks/useChat'

interface Packet {
  title?: string
  subtitle?: string
  mode?: ChatMode
  moduleId?: string
}

export default function ChatInterface({ title = "AI Career Counselor", subtitle = "Ask me anything about your career path", mode = 'general', moduleId }: Packet) {
  const { messages, sendMessage, isLoading, startSession, completeSession } = useChat({ mode, moduleId })
  const [input, setInput] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    startSession()
  }, [startSession])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return
    const text = input
    setInput('') // Clear immediately for better UX
    await sendMessage(text)
  }

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
      {/* Chat Header */}
      <header className="p-6 border-b border-slate-50 flex items-center justify-between bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-100">
            <Sparkles className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="font-bold text-slate-900 leading-none mb-1">{title}</h2>
            <p className="text-xs text-slate-500 font-medium">{subtitle}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="rounded-xl text-slate-400 hover:text-blue-600 hover:bg-blue-50">
            <History className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-xl text-slate-400 hover:text-blue-600 hover:bg-blue-50">
            <Bookmark className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={completeSession}
            title="End Session"
            className="rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50"
          >
            <Power className="h-5 w-5" />
          </Button>
        </div>
      </header>

      {/* Messages Area */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/20"
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={cn(
              "flex items-end gap-3 max-w-[85%]",
              msg.sender === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
            )}
          >
            <Avatar className="h-8 w-8 shrink-0 border border-white shadow-sm">
              <AvatarFallback className={cn(
                "text-[10px] font-bold",
                msg.sender === 'user' ? "bg-slate-900 text-white" : "bg-blue-600 text-white"
              )}>
                {msg.sender === 'user' ? 'AS' : 'AI'}
              </AvatarFallback>
            </Avatar>
            <div className={cn(
              "p-4 rounded-2xl text-sm leading-relaxed shadow-sm transition-all",
              msg.sender === 'user'
                ? "bg-blue-600 text-white rounded-br-none"
                : "bg-white border border-slate-100 text-slate-700 rounded-bl-none"
            )}>
              {msg.text}
              <div className={cn(
                "text-[10px] mt-2 opacity-50 font-medium",
                msg.sender === 'user' ? "text-right" : "text-left"
              )}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
            {msg.sender === 'ai' && (
              <button className="opacity-0 group-hover:opacity-100 p-2 text-slate-400 hover:text-blue-600 transition-all">
                <Bookmark className="h-4 w-4" />
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Input Area */}
      <footer className="p-6 bg-white border-t border-slate-50">
        <div className="max-w-4xl mx-auto flex items-end gap-3">
          <div className="flex-1 relative bg-slate-50 rounded-2xl border border-slate-100 focus-within:ring-2 focus-within:ring-blue-100 focus-within:border-blue-200 transition-all p-2 flex items-end">
            <Button variant="ghost" size="icon" className="h-10 w-10 text-slate-400 hover:text-blue-600 hover:bg-white rounded-xl">
              <Paperclip className="h-5 w-5" />
            </Button>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
              placeholder="Ask anything..."
              className="flex-1 bg-transparent border-none outline-none resize-none py-2 px-2 text-sm text-slate-700 min-h-[40px] max-h-[120px] placeholder:text-slate-400"
              rows={1}
            />
            <Button variant="ghost" size="icon" className="h-10 w-10 text-slate-400 hover:text-blue-600 hover:bg-white rounded-xl">
              <Mic className="h-5 w-5" />
            </Button>
          </div>
          <Button
            onClick={handleSend}
            disabled={isLoading}
            className={cn(
              "h-14 w-14 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-100 transition-transform active:scale-95 shrink-0",
              isLoading && "opacity-50 cursor-not-allowed"
            )}
          >
            {isLoading ? <div className="animate-spin h-6 w-6 border-2 border-white/30 border-t-white rounded-full" /> : <Send className="h-6 w-6" />}
          </Button>
        </div>
        <p className="text-center text-[10px] text-slate-400 mt-4 font-medium uppercase tracking-widest flex items-center justify-center gap-1.5">
          <Info className="h-3 w-3" />
          AI may provide inaccurate info. Always double check important career decisions.
        </p>
      </footer>
    </div>
  )
}
