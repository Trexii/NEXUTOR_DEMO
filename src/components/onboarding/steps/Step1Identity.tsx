'use client'

import { useState, useEffect } from 'react'
import { OnboardingData } from '@/types/onboarding'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { CheckCircle2, User, School, GraduationCap, Sparkles, RefreshCw } from 'lucide-react'

interface StepProps {
    data: OnboardingData
    updateData: (updates: Partial<OnboardingData>) => void
}

export default function Step1Identity({ data, updateData }: StepProps) {
    const [suggestions, setSuggestions] = useState<string[]>([])

    // Simple AI Username Generator Simulation
    const generateSuggestions = () => {
        if (!data.firstName) return

        const base = data.firstName.toLowerCase().replace(/\s/g, '')
        const num = Math.floor(Math.random() * 999)
        const suffix = ['dev', 'ai', 'pro', 'scholar', 'hero', 'genie'][Math.floor(Math.random() * 6)]

        const newSuggestions = [
            `${base}${num}`,
            `${base}_${suffix}`,
            `the_${base}`,
            `${base}.${new Date().getFullYear()}`,
            `${suffix}_${base}`,
            `${base}_x`
        ]
        setSuggestions(newSuggestions)
    }

    // Auto-generate suggestions when name changes (debounced ideally, but simple here)
    useEffect(() => {
        if (data.firstName.length > 2 && suggestions.length === 0) {
            generateSuggestions()
        }
    }, [data.firstName])

    const handleUsernameSelect = (username: string) => {
        updateData({ username })
    }

    return (
        <div className="space-y-8 animate-in slide-in-from-right-8 duration-500">
            <div className="text-center space-y-2 mb-8">
                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">First, let's create your identity.</h2>
                <p className="text-slate-500 text-lg">
                    This will be your unique Student Intelligence Profile.
                </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-base">First Name</Label>
                    <Input
                        id="firstName"
                        placeholder="e.g. Aryan"
                        value={data.firstName || ''}
                        onChange={(e) => updateData({ firstName: e.target.value })}
                        className="h-12 bg-white text-lg"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-base">Last Name</Label>
                    <Input
                        id="lastName"
                        placeholder="e.g. Sharma"
                        value={data.lastName || ''}
                        onChange={(e) => updateData({ lastName: e.target.value })}
                        className="h-12 bg-white text-lg"
                    />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="age" className="text-base">Age</Label>
                    <Input
                        id="age"
                        type="number"
                        placeholder="18"
                        value={data.age || ''}
                        onChange={(e) => updateData({ age: parseInt(e.target.value) || '' })}
                        className="h-12 bg-white text-lg"
                    />
                </div>
                <div className="space-y-2">
                    <Label className="text-base">I am a...</Label>
                    <div className="flex gap-4">
                        <button
                            onClick={() => updateData({ role: 'school' })}
                            className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border-2 transition-all ${data.role === 'school'
                                ? 'border-blue-600 bg-blue-50 text-blue-700 font-bold'
                                : 'border-slate-200 hover:border-blue-200 text-slate-600'
                                }`}
                        >
                            <School className="h-5 w-5" />
                            School Student
                        </button>
                        <button
                            onClick={() => updateData({ role: 'college' })}
                            className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border-2 transition-all ${data.role === 'college'
                                ? 'border-blue-600 bg-blue-50 text-blue-700 font-bold'
                                : 'border-slate-200 hover:border-blue-200 text-slate-600'
                                }`}
                        >
                            <GraduationCap className="h-5 w-5" />
                            College Student
                        </button>
                    </div>
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="institution" className="text-base">
                    {data.role === 'school' ? 'School Name' : 'College / University Name'}
                </Label>
                <Input
                    id="institution"
                    placeholder={data.role === 'school' ? "e.g. Delhi Public School" : "e.g. IIT Delhi"}
                    value={data.institutionName || ''}
                    onChange={(e) => updateData({ institutionName: e.target.value })}
                    className="h-12 bg-white text-lg"
                />
            </div>

            {/* Username Section */}
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-4">
                <div className="flex items-center justify-between">
                    <Label className="text-base font-bold flex items-center gap-2">
                        <User className="h-4 w-4 text-blue-600" />
                        Create your Unique Username
                    </Label>
                    <span className="text-xs text-slate-500 font-medium">Public ID for your profile</span>
                </div>

                <div className="relative">
                    <Input
                        value={data.username || ''}
                        onChange={(e) => updateData({ username: e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, '') })}
                        placeholder="username_123"
                        className="h-12 bg-white font-mono text-lg border-2 focus:border-blue-500"
                    />
                    {data.username.length >= 4 && (
                        <div className="absolute right-3 top-3 text-emerald-600 flex items-center gap-1 text-sm font-bold animate-in fade-in">
                            <CheckCircle2 className="h-5 w-5" /> Available
                        </div>
                    )}
                </div>
                <p className="text-xs text-slate-400">
                    4-20 characters, letters, numbers & underscores only. No spaces.
                </p>

                {/* AI Suggestions */}
                {suggestions.length > 0 && (
                    <div className="space-y-2 pt-2">
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                                <Sparkles className="h-3 w-3 text-purple-500" /> AI Suggestions
                            </span>
                            <button onClick={generateSuggestions} className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                                <RefreshCw className="h-3 w-3" /> Refresh
                            </button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {suggestions.map((s) => (
                                <button
                                    key={s}
                                    onClick={() => handleUsernameSelect(s)}
                                    className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:border-blue-500 hover:text-blue-600 transition-colors"
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
