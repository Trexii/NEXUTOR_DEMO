'use client'

import { OnboardingData } from '@/types/onboarding'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

interface StepProps {
    data: OnboardingData
    updateData: (updates: Partial<OnboardingData>) => void
}

export default function Step7Aspirations({ data, updateData }: StepProps) {
    return (
        <div className="space-y-8">
            <div className="text-center space-y-2 mb-8">
                <h2 className="text-2xl font-bold text-slate-900">Dream Big</h2>
                <p className="text-slate-500">
                    If there were no restrictions, what would you love to become?
                </p>
            </div>

            <div className="max-w-2xl mx-auto">
                <Textarea
                    value={data.aspiration || ''}
                    onChange={(e) => updateData({ aspiration: e.target.value })}
                    placeholder="I want to build rockets... / I want to start a sustainable fashion brand..."
                    className="min-h-[200px] text-lg p-6 bg-white border-slate-200 focus:border-blue-500 focus:ring-blue-100 rounded-2xl resize-none shadow-sm"
                />
                <p className="text-right text-sm text-slate-400 mt-2">
                    {data.aspiration.length} characters
                </p>
            </div>
        </div>
    )
}
