'use client'

import { OnboardingData } from '@/types/onboarding'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'

interface StepProps {
    data: OnboardingData
    updateData: (updates: Partial<OnboardingData>) => void
}

// Fixed Skill Sets
const SCHOOL_SKILLS = [
    'Mathematics', 'Logical Thinking', 'Communication', 'Creativity', 'Leadership', 'Problem Solving', 'Discipline', 'Tech Comfort'
]

const COLLEGE_SKILLS = [
    ...SCHOOL_SKILLS,
    'Coding Proficiency', 'Industry Knowledge', 'Analytical Depth'
]

export default function Step4Skills({ data, updateData }: StepProps) {
    const skillsList = data.role === 'college' ? COLLEGE_SKILLS : SCHOOL_SKILLS

    const handleLevelChange = (skill: string, val: number[]) => {
        const rating = val[0]
        updateData({
            skills: {
                ...data.skills,
                [skill]: rating
            }
        })
    }

    const getLabel = (rating: number) => {
        if (rating === 1) return 'Beginner'
        if (rating === 2) return 'Novice'
        if (rating === 3) return 'Intermediate'
        if (rating === 4) return 'Advanced'
        if (rating === 5) return 'Expert'
        return 'Not Rated'
    }

    return (
        <div className="space-y-8 animate-in slide-in-from-right-8 duration-500">
            <div className="text-center space-y-2 mb-8">
                <h2 className="text-2xl font-bold text-slate-900">Skill Confidence</h2>
                <p className="text-slate-500">
                    Rate yourself honestly. It helps us find your true strengths.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                {skillsList.map((skill) => {
                    const rating = data.skills[skill] || 0 // Default 0

                    return (
                        <div key={skill} className="space-y-3">
                            <div className="flex justify-between items-end">
                                <Label className="text-base font-semibold text-slate-700">{skill}</Label>
                                <span className={`text-xs font-bold px-2 py-1 rounded-md ${rating > 0 ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-400'}`}>
                                    {rating > 0 ? `${rating}/5 - ${getLabel(rating)}` : 'Adjust Slider'}
                                </span>
                            </div>
                            <Slider
                                defaultValue={[rating]}
                                max={5}
                                min={1}
                                step={1}
                                value={[rating || 1]} // Ensure value is never 0 in slider logic if min is 1
                                onValueChange={(val) => handleLevelChange(skill, val)}
                                className="py-2"
                            />
                            <div className="flex justify-between text-[10px] text-slate-300 font-bold uppercase tracking-wider">
                                <span>Low</span>
                                <span>High</span>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
