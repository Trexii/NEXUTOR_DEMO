'use client'

import ChatInterface from '@/components/ChatInterface'

export default function AICoachPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">AI Career Counselor</h1>
        <p className="text-slate-500 mt-1">Get instant guidance tailored to your unique profile.</p>
      </div>
      
      <ChatInterface 
        title="Nexutor Career Coach" 
        subtitle="Powered by Google Gemini & RAG"
      />
    </div>
  )
}
