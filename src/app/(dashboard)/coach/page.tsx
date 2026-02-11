'use client'

import ChatInterface from '@/components/ChatInterface'

export default function CoachPage() {
    return (
        <div className="h-full flex flex-col p-6 bg-gradient-to-br from-blue-50 via-white to-purple-50">
            <ChatInterface
                title="AI Career Coach"
                subtitle="Your personal career counselor, powered by AI"
                mode="counselor"
            />
        </div>
    )
}
