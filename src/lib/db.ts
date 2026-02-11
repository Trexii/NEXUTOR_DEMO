/**
 * Database utilities for NexutorAI
 * Provides functions to interact with Firebase and Backend API
 */

import { db } from './firebase'
import { doc, getDoc, setDoc, updateDoc, serverTimestamp } from 'firebase/firestore'
import { UserProfile } from '@/types/user'
import { apiClient } from './api'

// ============================================
// USER PROFILE FUNCTIONS
// ============================================

/**
 * Get user profile from Firestore
 * Reads directly from Firestore for speed
 */
export async function getUserProfile(uid: string): Promise<UserProfile | null> {
    try {
        const userDoc = await getDoc(doc(db, 'users', uid))

        if (userDoc.exists()) {
            return userDoc.data() as UserProfile
        }

        return null
    } catch (error) {
        console.error('Error getting user profile:', error)
        throw error
    }
}

/**
 * Save/Update user profile
 * Writes directly to Firestore for immediate updates
 * Backend will sync and process data asynchronously
 */
export async function saveUserProfile(
    uid: string,
    profileData: Partial<UserProfile>
): Promise<void> {
    try {
        const userRef = doc(db, 'users', uid)

        // Write directly to Firestore
        await setDoc(userRef, {
            ...profileData,
            userId: uid,
            metadata: {
                ...profileData.metadata,
                updatedAt: serverTimestamp(),
            },
        }, { merge: true })

        console.log('✅ Profile saved to Firestore')
    } catch (error) {
        console.error('Error saving user profile:', error)
        throw error
    }
}

/**
 * Check if user has completed onboarding
 */
export async function checkUserOnboardingStatus(uid: string): Promise<boolean> {
    try {
        const profile = await getUserProfile(uid)
        return profile?.onboardingCompleted || false
    } catch (error) {
        console.error('Error checking onboarding status:', error)
        return false
    }
}

/**
 * Save psychometric test results
 * Sends to backend for storage and profile updates
 */
export async function savePsychometricResults(
    uid: string,
    results: any
): Promise<void> {
    try {
        await apiClient.savePsychometricResults(results)
        console.log('✅ Psychometric results saved')
    } catch (error) {
        console.error('Error saving psychometric results:', error)
        throw error
    }
}

// ============================================
// CHAT FUNCTIONS
// ============================================

/**
 * Start a module chat session
 */
export async function startModuleSession(moduleId: string) {
    try {
        return await apiClient.startModule(moduleId)
    } catch (error) {
        console.error('Error starting module:', error)
        throw error
    }
}

/**
 * Send chat message
 */
export async function sendChatMessage(
    message: string,
    sessionId: string,
    moduleId: string
) {
    try {
        return await apiClient.sendChatMessage(message, sessionId, moduleId)
    } catch (error) {
        console.error('Error sending chat message:', error)
        throw error
    }
}

/**
 * Complete module session
 */
export async function completeModule(sessionId: string, moduleId: string) {
    try {
        return await apiClient.completeModule(sessionId, moduleId)
    } catch (error) {
        console.error('Error completing module:', error)
        throw error
    }
}

/**
 * Get chat history
 */
export async function getChatHistory(limit = 50) {
    try {
        const response = await apiClient.getChatHistory(limit)
        return response.sessions
    } catch (error) {
        console.error('Error getting chat history:', error)
        throw error
    }
}

// ============================================
// COUNSELOR FUNCTIONS
// ============================================

/**
 * Send message to AI Counselor
 */
export async function sendCounselorMessage(message: string, sessionId?: string) {
    try {
        return await apiClient.sendCounselorMessage(message, sessionId)
    } catch (error) {
        console.error('Error sending counselor message:', error)
        throw error
    }
}

// ============================================
// SCHOLARSHIP FUNCTIONS
// ============================================

/**
 * Get scholarships
 */
export async function getScholarships() {
    try {
        const response = await apiClient.getScholarships()
        return response.scholarships
    } catch (error) {
        console.error('Error getting scholarships:', error)
        throw error
    }
}

/**
 * Send scholarship chat message
 */
export async function sendScholarshipMessage(message: string, sessionId?: string) {
    try {
        return await apiClient.sendScholarshipChatMessage(message, sessionId)
    } catch (error) {
        console.error('Error sending scholarship message:', error)
        throw error
    }
}
