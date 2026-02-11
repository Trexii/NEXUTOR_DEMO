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
        } catch (err) {
            console.error('Error fetching profile:', err)
            setError('Failed to fetch profile')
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

    return (
        <ProfileContext.Provider value={{ user, profile, isLoading, error, refreshProfile, updateProfile }}>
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
