'use client'

import { useState, useCallback } from 'react'
import { apiClient } from '@/lib/api'
import { useProfile } from '@/contexts/ProfileContext'
import { toast } from 'sonner'

export type ChatMode = 'general' | 'module' | 'counselor' | 'scholarship'

export interface Message {
    id: string
    text: string
    sender: 'user' | 'ai'
    timestamp: Date
}

interface UseChatOptions {
    mode: ChatMode
    moduleId?: string // For module chat
    initialSessionId?: string
}

export function useChat({ mode, moduleId, initialSessionId }: UseChatOptions) {
    const { refreshProfile } = useProfile()
    const [messages, setMessages] = useState<Message[]>([])
    const [isLoading, setIsLoading] = useState(false)
    const [sessionId, setSessionId] = useState<string | null>(initialSessionId || null)
    const [sessionSummary, setSessionSummary] = useState<Record<string, unknown> | null>(null)

    // Initialize chat (mostly for Module mode to start session)
    const startSession = useCallback(async () => {
        if (sessionId) return // Already started

        setIsLoading(true)
        try {
            if (mode === 'module' && moduleId) {
                const res = await apiClient.startModule(moduleId)
                setSessionId(res.session_id)
                // Add welcome message
                if (res.welcome_message) {
                    setMessages([{
                        id: 'welcome',
                        text: res.welcome_message,
                        sender: 'ai',
                        timestamp: new Date()
                    }])
                }
            } else if (mode === 'general') {
                // General chat creates session on first message usually, 
                // but backend API has /general-chat/start if we want explicit start
                const res = await apiClient.startGeneralChat()
                setSessionId(res.session_id)
                if (res.welcome_message) {
                    setMessages([{
                        id: 'welcome',
                        text: res.welcome_message,
                        sender: 'ai',
                        timestamp: new Date()
                    }])
                }
            }
            // Counselor/Scholarship might handle session lazily
        } catch (error) {
            console.error('Failed to start session:', error)
            toast.error('Failed to start chat session')
        } finally {
            setIsLoading(false)
        }
    }, [mode, moduleId, sessionId])

    const sendMessage = useCallback(async (text: string) => {
        if (!text.trim()) return

        // Optimistic update
        const userMsg: Message = {
            id: Date.now().toString(),
            text,
            sender: 'user',
            timestamp: new Date()
        }
        setMessages(prev => [...prev, userMsg])
        setIsLoading(true)

        try {
            let response

            if (mode === 'general') {
                if (!sessionId) {
                    const start = await apiClient.startGeneralChat()
                    setSessionId(start.session_id)
                    response = await apiClient.sendGeneralChatMessage(text, start.session_id)
                } else {
                    response = await apiClient.sendGeneralChatMessage(text, sessionId)
                }
            } else if (mode === 'module' && moduleId) {
                // Determine session ID (must have started)
                if (!sessionId) throw new Error("Module session not started")

                response = await apiClient.sendChatMessage(text, sessionId, moduleId)

            } else if (mode === 'counselor') {
                response = await apiClient.sendCounselorMessage(text, sessionId || undefined)
                if (response.session_id && !sessionId) setSessionId(response.session_id)

            } else if (mode === 'scholarship') {
                response = await apiClient.sendScholarshipChatMessage(text, sessionId || undefined)
                if (response.session_id && !sessionId) setSessionId(response.session_id)
            }

            if (response && response.response) {
                const aiMsg: Message = {
                    id: (Date.now() + 1).toString(),
                    text: response.response,
                    sender: 'ai',
                    timestamp: new Date()
                }
                setMessages(prev => [...prev, aiMsg])
            }

        } catch (error) {
            console.error('Failed to send message:', error)
            toast.error('Failed to send message')
            // Optionally remove optimistic message
        } finally {
            setIsLoading(false)
        }
    }, [mode, moduleId, sessionId])

    const completeSession = useCallback(async () => {
        if (!sessionId) return

        setIsLoading(true)
        try {
            let res
            if (mode === 'general') {
                res = await apiClient.completeGeneralChat(sessionId)
            } else if (mode === 'module' && moduleId) {
                res = await apiClient.completeModule(sessionId, moduleId)
            } else if (mode === 'counselor') {
                res = await apiClient.completeCounselorChat(sessionId)
            } else if (mode === 'scholarship') {
                res = await apiClient.completeScholarshipChat(sessionId)
            }

            if (res && res.success) {
                setSessionSummary(res.summary)
                toast.success('Session completed & Profile updated!')
                // Important: Update profile context as it likely changed
                await refreshProfile()
            }

        } catch (error) {
            console.error('Failed to complete session:', error)
            toast.error('Failed to complete session')
        } finally {
            setIsLoading(false)
        }
    }, [sessionId, mode, moduleId, refreshProfile])

    return {
        messages,
        isLoading,
        startSession,
        sendMessage,
        completeSession,
        sessionId,
        sessionSummary
    }
}
