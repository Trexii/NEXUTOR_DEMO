'use client'

import { useEffect, useState } from 'react'
import { 
  User,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut as firebaseSignOut,
  onAuthStateChanged
} from 'firebase/auth'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { auth, db } from '@/lib/firebase'
import { useRouter } from 'next/navigation'

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser)
        // Check if profile exists, if not redirect to getting-started
        const profileDoc = await getDoc(doc(db, 'users', firebaseUser.uid))
        if (!profileDoc.exists()) {
          router.push('/dashboard/getting-started')
        }
      } else {
        setUser(null)
      }
      setLoading(false)
    })

    return () => unsubscribe()
  }, [router])

  const signUp = async (email: string, password: string, name: string, phone?: string) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      
      // Create user profile in Firestore
      await setDoc(doc(db, 'users', userCredential.user.uid), {
        userId: userCredential.user.uid,
        email,
        name,
        phone: phone || '',
        role: 'student',
        createdAt: new Date(),
        lastLogin: new Date(),
        education: {
          currentLevel: '',
          institution: '',
        },
        careerProfile: {
          skills: [],
          interests: [],
          experienceLevel: 'beginner',
          targetIndustries: [],
          careerGoals: [],
        },
        personality: {
          traits: [],
          strengths: [],
          areasForGrowth: [],
        },
        usageStats: {
          totalSessions: 0,
          totalTimeSpent: 0,
          modulesCompleted: [],
          lastActive: new Date(),
        },
        plan: 'free',
      })

      router.push('/dashboard/getting-started')
      return { success: true }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  const signIn = async (email: string, password: string) => {
    try {
      await signInWithEmailAndPassword(auth, email, password)
      router.push('/dashboard')
      return { success: true }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  const signInWithGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider()
      const userCredential = await signInWithPopup(auth, provider)
      
      // Check if user profile exists
      const profileDoc = await getDoc(doc(db, 'users', userCredential.user.uid))
      
      if (!profileDoc.exists()) {
        // Create new profile for Google user
        await setDoc(doc(db, 'users', userCredential.user.uid), {
          userId: userCredential.user.uid,
          email: userCredential.user.email,
          name: userCredential.user.displayName || 'User',
          phone: userCredential.user.phoneNumber || '',
          role: 'student',
          createdAt: new Date(),
          lastLogin: new Date(),
          education: {
            currentLevel: '',
            institution: '',
          },
          careerProfile: {
            skills: [],
            interests: [],
            experienceLevel: 'beginner',
            targetIndustries: [],
            careerGoals: [],
          },
          personality: {
            traits: [],
            strengths: [],
            areasForGrowth: [],
          },
          usageStats: {
            totalSessions: 0,
            totalTimeSpent: 0,
            modulesCompleted: [],
            lastActive: new Date(),
          },
          plan: 'free',
        })
        router.push('/dashboard/getting-started')
      } else {
        router.push('/dashboard')
      }
      
      return { success: true }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  const signOut = async () => {
    try {
      await firebaseSignOut(auth)
      router.push('/')
      return { success: true }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  return {
    user,
    loading,
    signUp,
    signIn,
    signInWithGoogle,
    signOut,
  }
}
