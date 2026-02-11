'use client'

import { OnboardingData } from '@/types/onboarding'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Plus, X, Trophy, Briefcase } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

interface StepProps {
    data: OnboardingData
    updateData: (updates: Partial<OnboardingData>) => void
}

export default function Step5Exposure({ data, updateData }: StepProps) {
    const [currentInput, setCurrentInput] = useState('')
    const isCollege = data.role === 'college'

    const handleAdd = () => {
        if (!currentInput.trim()) return
        updateData({
            exposure: [...data.exposure, currentInput.trim()]
        })
        setCurrentInput('')
    }

    const handleRemove = (index: number) => {
        const newExposure = [...data.exposure]
        newExposure.splice(index, 1)
        updateData({ exposure: newExposure })
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            e.preventDefault()
            handleAdd()
        }
    }

    return (
        <div className="space-y-8">
            <div className="text-center space-y-2 mb-8">
                <h2 className="text-2xl font-bold text-slate-900">Showcase Your Journey</h2>
                <p className="text-slate-500">
                    Add any {isCollege ? 'internships, projects, hackathons,' : 'competitions, clubs, projects,'} or certifications.
                </p>
            </div>

            <div className="max-w-xl mx-auto space-y-6">
                <div className="flex gap-2">
                    <Input
                        value={currentInput}
                        onChange={(e) => setCurrentInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={isCollege ? "e.g. Intern at Google, Hackathon Winner..." : "e.g. Debate Club, Science Fair Project..."}
                        className="h-12 bg-white"
                    />
                    <Button
                        onClick={handleAdd}
                        disabled={!currentInput.trim()}
                        className="h-12 px-6 bg-blue-600 hover:bg-blue-700"
                    >
                        <Plus className="w-5 h-5" />
                    </Button>
                </div>

                {/* List */}
                <div className="space-y-2">
                    {data.exposure.length === 0 && (
                        <div className="text-center py-8 text-slate-400 border-2 border-dashed border-slate-100 rounded-xl">
                            No items added yet. It's okay if you're just starting out!
                        </div>
                    )}

                    {data.exposure.map((item, index) => (
                        <div
                            key={index}
                            className="group flex items-center justify-between p-4 bg-white border border-slate-100 rounded-xl hover:shadow-md transition-all"
                        >
                            <div className="flex items-center gap-3">
                                <div className={cn(
                                    "w-8 h-8 rounded-full flex items-center justify-center text-white",
                                    index % 2 === 0 ? "bg-blue-500" : "bg-violet-500"
                                )}>
                                    {isCollege ? <Briefcase className="w-4 h-4" /> : <Trophy className="w-4 h-4" />}
                                </div>
                                <span className="font-medium text-slate-700">{item}</span>
                            </div>
                            <button
                                onClick={() => handleRemove(index)}
                                className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
