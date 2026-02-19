'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { OnboardingData, initialOnboardingData } from '@/types/onboarding'
import { UserProfile } from '@/types/user'
import { useProfile } from '@/contexts/ProfileContext'
// Steps
import Step1Identity from './steps/Step1Identity'
import Step2Academic from './steps/Step2Academic'
import Step3Interests from './steps/Step3Interests'
import Step4Skills from './steps/Step4Skills'
import Step5Exposure from './steps/Step5Exposure'
import Step6Resume from './steps/Step6Resume'
import Step7Aspirations from './steps/Step7Aspirations'

import { apiClient } from '@/lib/api'
import { auth } from '@/lib/firebase'
import { Button } from '@/components/ui/button'
import { ChevronRight, ChevronLeft, Loader2, Sparkles } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function OnboardingWizard() {
    const [currentStep, setCurrentStep] = useState(1)
    const [data, setData] = useState<OnboardingData>(initialOnboardingData)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const router = useRouter()

    const isSchool = data.role === 'school'
    const maxStep = 7

    const updateData = (updates: Partial<OnboardingData>) => {
        setData(prev => ({ ...prev, ...updates }))
    }

    const handleNext = () => {
        let nextStep = currentStep + 1

        // Skip Step 6 (Resume) if School
        if (isSchool && nextStep === 6) {
            nextStep = 7
        }

        if (currentStep < maxStep) {
            setCurrentStep(nextStep)
            window.scrollTo(0, 0)
        } else {
            handleSubmit()
        }
    }

    const handleBack = () => {
        let prevStep = currentStep - 1

        // Skip Step 6 if School
        if (isSchool && prevStep === 6) {
            prevStep = 5
        }

        if (currentStep > 1) {
            setCurrentStep(prevStep)
            window.scrollTo(0, 0)
        }
    }

    const generateAIContextPrompt = (d: OnboardingData): string => {
        // Construct the massive prompt for the AI agent
        const academicInfo = d.role === 'school'
            ? `Class: ${d.class}, Board: ${d.board}, Stream: ${d.stream}, Fav Subjects: ${d.schoolSubjects?.favorite.join(', ')}`
            : `Degree: ${d.degree} in ${d.major}, Year: ${d.year}, Strong Subjects: ${d.collegeSubjects?.strong.join(', ')}`

        const skillsHigh = Object.entries(d.skills)
            .filter(([_, rating]) => rating >= 4)
            .map(([skill]) => skill)
            .join(', ')

        const interests = Object.entries(d.interests)
            .map(([cat, subs]) => `${cat}: [${subs.join(', ')}]`)
            .join('; ')

        return `
    SYSTEM CONTEXT FOR AI MENTOR:
    User: ${d.firstName} ${d.lastName} (@${d.username})
    Role: ${d.role} Student
    Academic Profile: ${academicInfo}
    Interests: ${interests}
    Top Skills: ${skillsHigh}
    Exposure/Experience: ${d.exposure.join(', ')}
    Aspiration: "${d.aspiration}"
    
    INSTRUCTIONS:
    Act as a personalized career mentor and academic guide for ${d.firstName}. 
    Align all advice with their goal to be "${d.aspiration}".
    Use their interests in ${Object.keys(d.interests).join(', ')} to make learning analogies.
    Current academic focus should be on improving ${d.role === 'school' ? d.schoolSubjects?.leastFavorite.join(', ') : d.collegeSubjects?.weak.join(', ')}.
    `.trim()
    }

    const { updateProfile } = useProfile()

    const handleSubmit = async () => {
        if (!auth.currentUser) return
        setIsSubmitting(true)
        console.log('Generating Intelligence Profile...')

        try {
            const aiPrompt = generateAIContextPrompt(data)

            // Transform OnboardingData to UserProfile format
            const profileUpdate: Partial<UserProfile> = {
                onboardingCompleted: true,
                username: data.username,
                fullName: `${data.firstName} ${data.lastName}`,
                age: data.age,
                userType: data.role,
                institutionName: data.institutionName,

                // Detailed Academic - Sanitize undefined values
                academic: {
                    class: data.class || undefined,
                    board: data.board || undefined,
                    stream: data.stream || undefined,
                    schoolSubjects: data.schoolSubjects || undefined,
                    marksRange: data.marksRange || undefined,
                    degree: data.degree || undefined,
                    major: data.major || undefined,
                    cgpa: data.cgpa || undefined,
                    collegeSubjects: data.collegeSubjects || undefined
                },
                currentYear: data.year || undefined,

                interests: data.interests,
                skills: data.skills,
                exposure: data.exposure,
                aspiration: data.aspiration,
                resumeUrl: data.resumeUrl || undefined,

                // AI Generated Fields
                aiContextPrompt: aiPrompt,
                intelligenceSummary: `A driven ${data.role} student passionate about ${Object.keys(data.interests)[0] || 'learning'}, specifically ${Object.values(data.interests).flat()[0] || 'various topics'}. Aspires to ${data.aspiration}.`,
                cognitiveBand: 'Developing', // Default start

                metadata: {
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                    lastLogin: new Date().toISOString()
                }
            }

            // Remove any undefined keys from the top level object if necessary, 
            // though most optional fields are handled above.

            // Send to Backend API via Context to update local state immediately
            await updateProfile(profileUpdate)

            // Add a small delay for "Processing" feel
            await new Promise(r => setTimeout(r, 2000))

            // Redirect to Psychometric Test as requested
            router.push('/test')
        } catch (error) {
            console.error(error)
            setIsSubmitting(false)
        }
    }

    const renderStep = () => {
        switch (currentStep) {
            case 1: return <Step1Identity data={data} updateData={updateData} />
            case 2: return <Step2Academic data={data} updateData={updateData} />
            case 3: return <Step3Interests data={data} updateData={updateData} />
            case 4: return <Step4Skills data={data} updateData={updateData} />
            case 5: return <Step5Exposure data={data} updateData={updateData} />
            case 6: return <Step6Resume data={data} updateData={updateData} />
            case 7: return <Step7Aspirations data={data} updateData={updateData} />
            default: return <div>Error</div>
        }
    }

    const progress = (currentStep / maxStep) * 100

    if (isSubmitting) {
        return (
            <div className="fixed inset-0 z-50 bg-slate-900/90 backdrop-blur-sm flex flex-col items-center justify-center p-4">
                <div className="bg-white p-12 rounded-3xl shadow-2xl text-center space-y-8 max-w-md w-full animate-in fade-in zoom-in duration-500 border border-slate-200">
                    <div className="relative w-24 h-24 mx-auto">
                        <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-20"></div>
                        <div className="absolute inset-2 bg-indigo-500 rounded-full animate-ping delay-75 opacity-20"></div>
                        <div className="relative bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full w-24 h-24 flex items-center justify-center text-white p-6 shadow-xl ring-4 ring-blue-50">
                            <Loader2 className="w-12 h-12 animate-spin text-white" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Building Profile</h2>
                        <div className="flex flex-col gap-1 text-slate-500 text-sm font-medium">
                            <span className="animate-pulse">Synthesizing Academic Data...</span>
                            <span className="animate-pulse delay-500 text-blue-600">Generating Intelligence Metrics...</span>
                            <span className="animate-pulse delay-1000 text-indigo-600">Aligning Career Aspirations...</span>
                        </div>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-blue-600"
                            initial={{ width: "0%" }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 2, ease: "easeInOut" }}
                        />
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 py-8">
            <div className="w-full max-w-4xl bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col min-h-[750px]">
                {/* Header */}
                <div className="bg-white border-b border-slate-100 p-6 sticky top-0 z-10">
                    <div className="flex justify-between items-center mb-4">
                        <h1 className="text-xl font-bold text-slate-900">
                            Setting up <span className="text-blue-600">Nexutor Intelligence</span>
                        </h1>
                        <span className="text-sm font-medium text-slate-500 font-mono">
                            {currentStep < 10 ? `0${currentStep}` : currentStep} / 0{maxStep}
                        </span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-blue-600"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.5 }}
                        />
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-8 relative">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentStep}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="max-w-3xl mx-auto pb-20"
                        >
                            {renderStep()}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex justify-between items-center sticky bottom-0 z-10 backdrop-blur-sm bg-white/80">
                    <Button
                        variant="ghost"
                        onClick={handleBack}
                        disabled={currentStep === 1}
                        className="text-slate-500 hover:text-slate-900 hover:bg-slate-200"
                    >
                        <ChevronLeft className="mr-2 h-4 w-4" /> Back
                    </Button>

                    <Button
                        onClick={handleNext}
                        disabled={
                            (currentStep === 1 && (!data.firstName || !data.username)) ||
                            (currentStep === 7 && !data.aspiration)
                        }
                        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 rounded-xl shadow-lg shadow-blue-500/20 text-lg transition-all hover:scale-105 active:scale-95"
                    >
                        {currentStep === 7 ? (
                            <span className="flex items-center gap-2">
                                <Sparkles className="w-5 h-5" /> Generate Profile
                            </span>
                        ) : 'Continue'}
                        {currentStep !== 7 && <ChevronRight className="ml-2 h-4 w-4" />}
                    </Button>
                </div>
            </div>
        </div>
    )
}
