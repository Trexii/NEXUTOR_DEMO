'use client'

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { auth } from '@/lib/firebase'
import { onAuthStateChanged, User } from 'firebase/auth'
import { apiClient } from '@/lib/api'
import { UserProfile } from '@/types/user'
import { toast } from 'sonner'

interface ProfileContextType {
    user: User | null
    profile: UserProfile | null
    isLoading: boolean
    error: string | null
    refreshProfile: () => Promise<void>
    updateProfile: (data: any) => Promise<void>
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined)

export function ProfileProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [profile, setProfile] = useState<UserProfile | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    // Listen for Auth Changes
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            setUser(firebaseUser)

            if (firebaseUser) {
                await fetchProfile()
            } else {
                setProfile(null)
                setIsLoading(false)
            }
        })

        return () => unsubscribe()
    }, [])

    // Force Onboarding Redirect
    const pathname = typeof window !== 'undefined' ? window.location.pathname : ''
    // Using simple window.location check to avoid circular deps with useRouter if needed, 
    // but better to use pathname if we are inside Next.js context context.
    // Actually, let's use nothing here to avoid hydration issues, 
    // but we can add a simple check in the effect below or a separate effect.

    useEffect(() => {
        if (!isLoading && user && !profile) {
            // Check if already on onboarding
            if (!window.location.pathname.includes('/getting-started')) {
                console.log('User has no profile, redirecting to onboarding...')
                window.location.href = '/getting-started'
            }
        }
    }, [user, profile, isLoading])

    const fetchProfile = async () => {
        try {
            setError(null)
            // We don't set loading to true here to avoid flickering on re-fetches
            // or if we do, make sure it's handled gracefully in UI
            const response = await apiClient.getProfile()
            if (response.success) {
                setProfile(response.profile)
            } else {
                setError('Failed to load profile')
            }
        } catch (err: any) {
            // Handle 404 (Profile not found) for new users
            if (err.message === 'Profile not found' || err.message?.includes('404')) {
                console.log('New user detected (no profile found), triggering onboarding state.')
                setProfile(null)
                setError(null)
            } else {
                console.error('Error fetching profile:', err)
                setError(err.message || 'Failed to fetch profile')
            }
        } finally {
            setIsLoading(false)
        }
    }

    const refreshProfile = async () => {
        await fetchProfile()
    }

    const updateProfile = async (data: any) => {
        try {
            const response = await apiClient.syncProfile(data)
            if (response.success) {
                toast.success('Profile updated')
                await fetchProfile()
            } else {
                toast.error('Failed to update profile')
            }
        } catch (err) {
            console.error('Error updating profile:', err)
            toast.error('Error updating profile')
            throw err
        }
    }

    const contextValue = React.useMemo(() => ({
        user,
        profile,
        isLoading,
        error,
        refreshProfile,
        updateProfile
    }), [user, profile, isLoading, error])

    return (
        <ProfileContext.Provider value={contextValue}>
            {children}
        </ProfileContext.Provider>
    )
}

export function useProfile() {
    const context = useContext(ProfileContext)
    if (context === undefined) {
        throw new Error('useProfile must be used within a ProfileProvider')
    }
    return context
}
