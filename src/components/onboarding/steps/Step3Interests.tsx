'use client'

import { OnboardingData } from '@/types/onboarding'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Check, Plus, ChevronDown, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'

interface StepProps {
    data: OnboardingData
    updateData: (updates: Partial<OnboardingData>) => void
}

// Interest Map
const INTEREST_CATEGORIES = {
    'Technology': [
        'Web Development', 'App Development', 'AI / ML', 'Cybersecurity', 'Data Science', 'Robotics', 'Game Dev', 'IoT'
    ],
    'Business': [
        'Finance', 'Marketing', 'Consulting', 'Startups', 'E-commerce', 'Management', 'Economics'
    ],
    'Science & Research': [
        'Physics Research', 'Biotech', 'AI Research', 'Environmental Sci', 'Psychology', 'Space', 'Chemistry'
    ],
    'Design & Creative': [
        'Graphic Design', 'UI/UX', 'Animation', 'Film/Video', 'Fashion', 'Architecture', 'Writing'
    ],
    'Healthcare': [
        'Medicine', 'Public Health', 'Nutrition', 'Mental Health', 'Biomedical', 'Physiotherapy'
    ],
    'Social Impact': [
        'Law', 'Policy', 'NGO/Non-Profit', 'Teaching', 'Urban Planning', 'History'
    ],
    'Entrepreneurship': [
        'Ideation', 'Pitching', 'Product Mgmt', 'Venture Capital', 'Leadership'
    ]
}

export default function Step3Interests({ data, updateData }: StepProps) {
    // expanded category
    const [expanded, setExpanded] = useState<string | null>(null)

    const toggleInterest = (category: string, sub: string) => {
        const currentInterests = { ...data.interests }
        const currentSubs = currentInterests[category] || []

        if (currentSubs.includes(sub)) {
            currentInterests[category] = currentSubs.filter(s => s !== sub)
            if (currentInterests[category].length === 0) delete currentInterests[category]
        } else {
            currentInterests[category] = [...currentSubs, sub]
        }

        updateData({ interests: currentInterests })
    }

    const isSelected = (category: string, sub: string) => {
        return data.interests[category]?.includes(sub)
    }

    const getTotalCount = () => {
        return Object.values(data.interests).flat().length
    }

    return (
        <div className="space-y-8 animate-in slide-in-from-right-8 duration-500">
            <div className="text-center space-y-2 mb-8">
                <h2 className="text-2xl font-bold text-slate-900">What excites you?</h2>
                <p className="text-slate-500">
                    Select topics to build your interest profile. We'll expand on these.
                </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <div className="flex flex-wrap gap-4 justify-center">
                    {Object.keys(INTEREST_CATEGORIES).map((category) => {
                        const hasSelection = data.interests[category]?.length > 0
                        const isExpanded = expanded === category

                        return (
                            <div key={category} className="contents">
                                <Button
                                    onClick={() => setExpanded(isExpanded ? null : category)}
                                    variant={isExpanded ? 'default' : 'outline'}
                                    className={`rounded-full px-6 py-6 h-auto text-base transition-all ${hasSelection && !isExpanded
                                            ? 'bg-blue-100 text-blue-700 border-blue-200'
                                            : ''
                                        } ${isExpanded ? 'bg-slate-900 text-white hover:bg-slate-800' : 'bg-white hover:bg-slate-50'}`}
                                >
                                    {category}
                                    {hasSelection && (
                                        <Badge variant="secondary" className="ml-2 bg-blue-600 text-white rounded-full px-1.5 py-0 text-[10px]">
                                            {data.interests[category].length}
                                        </Badge>
                                    )}
                                    {isExpanded ? <ChevronDown className="ml-2 h-4 w-4" /> : <ChevronRight className="ml-2 h-4 w-4 opacity-50" />}
                                </Button>
                            </div>
                        )
                    })}
                </div>
            </div>

            <div className="min-h-[300px]">
                <AnimatePresence mode="wait">
                    {expanded ? (
                        <motion.div
                            key={expanded}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4"
                        >
                            <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2">
                                <span className="text-blue-600">Explore</span> {expanded}
                            </h3>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                {/* @ts-ignore */}
                                {INTEREST_CATEGORIES[expanded].map((sub) => {
                                    const active = isSelected(expanded, sub)
                                    return (
                                        <button
                                            key={sub}
                                            onClick={() => toggleInterest(expanded, sub)}
                                            className={`
                                                flex items-center justify-between p-4 rounded-xl text-left text-sm font-medium transition-all
                                                ${active
                                                    ? 'bg-blue-600 text-white shadow-md shadow-blue-200 scale-105'
                                                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                                                }
                                            `}
                                        >
                                            {sub}
                                            {active ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4 opacity-40" />}
                                        </button>
                                    )
                                })}
                            </div>
                        </motion.div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-[300px] text-slate-400">
                            <motion.div
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                            >
                                <Plus className="h-12 w-12 opacity-20" />
                            </motion.div>
                            <p className="mt-4 font-medium">Select a category above to dive deeper</p>
                        </div>
                    )}
                </AnimatePresence>
            </div>

            <div className="text-center text-sm text-slate-400">
                {getTotalCount()} interests selected
            </div>
        </div>
    )
}
