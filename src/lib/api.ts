/**
 * API Client for NexutorAI Backend
 * Handles all HTTP requests to Flask backend with Firebase Auth tokens
 */

import { auth } from './firebase'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'

class APIClient {
    private async getAuthToken(): Promise<string | null> {
        return new Promise((resolve, reject) => {
            // Wait for auth state to be ready
            const unsubscribe = auth.onAuthStateChanged(
                async (user) => {
                    unsubscribe()
                    if (!user) {
                        reject(new Error('User not authenticated'))
                        return
                    }
                    try {
                        const token = await user.getIdToken()
                        resolve(token)
                    } catch (error) {
                        reject(error)
                    }
                },
                (error) => {
                    unsubscribe()
                    reject(error)
                }
            )
        })
    }

    private async request<T>(
        endpoint: string,
        options: RequestInit = {}
    ): Promise<T> {
        try {
            const token = await this.getAuthToken()

            const headers: HeadersInit = {
                'Content-Type': 'application/json',
                ...(token && { Authorization: `Bearer ${token}` }),
                ...options.headers,
            }

            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                ...options,
                headers,
            })

            if (!response.ok) {
                const error = await response.json().catch(() => ({ error: 'Request failed' }))

                // Don't log 404 for profile check (expected for new users)
                if (response.status === 404 && endpoint === '/api/profile') {
                    throw new Error('Profile not found')
                }

                throw new Error(error.error || `HTTP ${response.status}`)
            }

            return await response.json()
        } catch (error: any) {
            // Suppress logging for expected profile 404s
            if (error.message !== 'Profile not found') {
                console.error(`API request failed: ${endpoint}`, error)
            }
            throw error
        }
    }

    // ============================================
    // GENERAL CHAT
    // ============================================

    async startGeneralChat() {
        return this.request<{ success: boolean; session_id: string; welcome_message: string }>('/api/general-chat/start', {
            method: 'POST'
        })
    }

    async sendGeneralChatMessage(message: string, sessionId: string) {
        return this.request<{ success: boolean; response: string }>('/api/general-chat/message', {
            method: 'POST',
            body: JSON.stringify({ session_id: sessionId, message }),
        })
    }

    async completeGeneralChat(sessionId: string) {
        return this.request<{ success: boolean; message: string; summary: any }>('/api/general-chat/complete', {
            method: 'POST',
            body: JSON.stringify({ session_id: sessionId }),
        })
    }

    async completeCounselorChat(sessionId: string) {
        return this.request<{ success: boolean; message: string; summary: any }>('/api/counselor/complete', {
            method: 'POST',
            body: JSON.stringify({ session_id: sessionId }),
        })
    }

    async completeScholarshipChat(sessionId: string) {
        return this.request<{ success: boolean; message: string; summary: any }>('/api/scholarship-chat/complete', {
            method: 'POST',
            body: JSON.stringify({ session_id: sessionId }),
        })
    }

    // ============================================
    // MODULES
    // ============================================

    async getModules() {
        return this.request<{ success: boolean; modules: any }>('/api/modules')
    }

    async startModule(moduleId: string) {
        return this.request<{
            session_id: string
            module: any
            welcome_message: string
            timestamp: string
        }>('/api/start-module', {
            method: 'POST',
            body: JSON.stringify({ module_id: moduleId }),
        })
    }

    async sendChatMessage(message: string, sessionId: string, moduleId: string) {
        return this.request<{ response: string; timestamp: string }>('/api/chat', {
            method: 'POST',
            body: JSON.stringify({ message, session_id: sessionId, module_id: moduleId }),
        })
    }

    async completeModule(sessionId: string, moduleId: string) {
        return this.request<{ success: boolean; message: string; summary: any }>('/api/complete-module', {
            method: 'POST',
            body: JSON.stringify({ session_id: sessionId, module_id: moduleId }),
        })
    }

    // ============================================
    // AI COUNSELOR
    // ============================================

    async sendCounselorMessage(message: string, sessionId?: string) {
        return this.request<{ success: boolean; response: string; session_id: string }>(
            '/api/counselor/chat',
            {
                method: 'POST',
                body: JSON.stringify({ message, session_id: sessionId }),
            }
        )
    }

    // ============================================
    // SCHOLARSHIPS
    // ============================================

    async getScholarships() {
        return this.request<{ success: boolean; scholarships: any[] }>('/api/scholarships')
    }

    async sendScholarshipChatMessage(message: string, sessionId?: string) {
        return this.request<{ success: boolean; response: string; session_id: string }>(
            '/api/scholarship-chat',
            {
                method: 'POST',
                body: JSON.stringify({ message, session_id: sessionId }),
            }
        )
    }

    // ============================================
    // PROFILE & DASHBOARD
    // ============================================

    async getDashboardData() {
        return this.request<{ success: boolean; dashboard: any }>('/api/dashboard')
    }

    async getProfile() {
        return this.request<{ success: boolean; profile: any }>('/api/profile')
    }

    async syncProfile(profileData: any) {
        return this.request<{ success: boolean; message: string }>('/api/profile/sync', {
            method: 'POST',
            body: JSON.stringify(profileData),
        })
    }

    async savePsychometricResults(results: any) {
        return this.request<{ success: boolean; message: string }>('/api/psychometric', {
            method: 'POST',
            body: JSON.stringify(results),
        })
    }

    // ============================================
    // CHAT HISTORY
    // ============================================

    async getChatHistory(limit = 50) {
        return this.request<{ success: boolean; sessions: any[] }>(
            `/api/chat-history?limit=${limit}`
        )
    }

    async getSession(sessionId: string) {
        return this.request<{ success: boolean; session: any }>(`/api/session/${sessionId}`)
    }

    async deleteSession(sessionId: string) {
        return this.request<{ success: boolean; message: string }>(
            `/api/session/${sessionId}`,
            {
                method: 'DELETE',
            }
        )
    }
}

export const apiClient = new APIClient()
