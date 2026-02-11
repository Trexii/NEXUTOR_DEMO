'use client'

import { OnboardingData } from '@/types/onboarding'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { X } from 'lucide-react'
import { useState } from 'react'

interface StepProps {
    data: OnboardingData
    updateData: (updates: Partial<OnboardingData>) => void
}

export default function Step2Academic({ data, updateData }: StepProps) {
    const isSchool = data.role === 'school'
    // State for local input before adding to the list
    const [subjectInput, setSubjectInput] = useState('')

    // Helper for adding subjects
    const addSubject = (type: 'favorite' | 'leastFavorite' | 'strong' | 'weak', value: string) => {
        if (!value.trim()) return

        if (isSchool) {
            const current = data.schoolSubjects || { favorite: [], leastFavorite: [] }
            if (type === 'favorite') {
                updateData({ schoolSubjects: { ...current, favorite: [...current.favorite, value] } })
            } else {
                updateData({ schoolSubjects: { ...current, leastFavorite: [...current.leastFavorite, value] } })
            }
        } else {
            const current = data.collegeSubjects || { strong: [], weak: [] }
            if (type === 'strong') {
                updateData({ collegeSubjects: { ...current, strong: [...current.strong, value] } })
            } else {
                updateData({ collegeSubjects: { ...current, weak: [...current.weak, value] } })
            }
        }
    }

    const removeSubject = (type: 'favorite' | 'leastFavorite' | 'strong' | 'weak', index: number) => {
        if (isSchool) {
            const current = data.schoolSubjects || { favorite: [], leastFavorite: [] }
            if (type === 'favorite') {
                const newFavs = [...current.favorite]
                newFavs.splice(index, 1)
                updateData({ schoolSubjects: { ...current, favorite: newFavs } })
            } else {
                const newLeast = [...current.leastFavorite]
                newLeast.splice(index, 1)
                updateData({ schoolSubjects: { ...current, leastFavorite: newLeast } })
            }
        } else {
            const current = data.collegeSubjects || { strong: [], weak: [] }
            if (type === 'strong') {
                const newStrong = [...current.strong]
                newStrong.splice(index, 1)
                updateData({ collegeSubjects: { ...current, strong: newStrong } })
            } else {
                const newWeak = [...current.weak]
                newWeak.splice(index, 1)
                updateData({ collegeSubjects: { ...current, weak: newWeak } })
            }
        }
    }

    return (
        <div className="space-y-8 animate-in slide-in-from-right-8 duration-500">
            <div className="text-center space-y-2 mb-8">
                <h2 className="text-2xl font-bold text-slate-900">Academic Foundation</h2>
                <p className="text-slate-500">
                    Tell us about your studies. This builds the core of your intelligence profile.
                </p>
            </div>

            {isSchool ? (
                // School Form
                <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Class / Grade</Label>
                            <Select value={data.class || ''} onValueChange={(val) => updateData({ class: val })}>
                                <SelectTrigger className="h-12 bg-white"><SelectValue placeholder="Select Class" /></SelectTrigger>
                                <SelectContent>
                                    {['8th', '9th', '10th', '11th', '12th'].map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label>Board</Label>
                            <Select value={data.board || ''} onValueChange={(val) => updateData({ board: val })}>
                                <SelectTrigger className="h-12 bg-white"><SelectValue placeholder="Select Board" /></SelectTrigger>
                                <SelectContent>
                                    {['CBSE', 'ICSE', 'State Board', 'IB', 'IGCSE'].map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    {(data.class === '11th' || data.class === '12th') && (
                        <div className="space-y-2">
                            <Label>Stream</Label>
                            <Select value={data.stream || ''} onValueChange={(val) => updateData({ stream: val })}>
                                <SelectTrigger className="h-12 bg-white"><SelectValue placeholder="Select Stream" /></SelectTrigger>
                                <SelectContent>
                                    {['Science (PCM)', 'Science (PCB)', 'Commerce', 'Arts/Humanities'].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                    )}

                    {/* Subject Analysis */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label>Favorite Subjects</Label>
                            <Input
                                placeholder="Type & Press Enter"
                                className="bg-white"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        addSubject('favorite', e.currentTarget.value)
                                        e.currentTarget.value = ''
                                    }
                                }}
                            />
                            <div className="flex flex-wrap gap-2 pt-2">
                                {data.schoolSubjects?.favorite.map((sub, i) => (
                                    <Badge key={i} variant="secondary" className="gap-1 bg-emerald-50 text-emerald-700">
                                        {sub} <X className="h-3 w-3 cursor-pointer" onClick={() => removeSubject('favorite', i)} />
                                    </Badge>
                                ))}
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label>Least Favorite Subjects</Label>
                            <Input
                                placeholder="Type & Press Enter"
                                className="bg-white"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        addSubject('leastFavorite', e.currentTarget.value)
                                        e.currentTarget.value = ''
                                    }
                                }}
                            />
                            <div className="flex flex-wrap gap-2 pt-2">
                                {data.schoolSubjects?.leastFavorite.map((sub, i) => (
                                    <Badge key={i} variant="secondary" className="gap-1 bg-rose-50 text-rose-700">
                                        {sub} <X className="h-3 w-3 cursor-pointer" onClick={() => removeSubject('leastFavorite', i)} />
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label>Average Marks Range</Label>
                        <div className="grid grid-cols-4 gap-2">
                            {['< 60%', '60-75%', '75-90%', '90%+'].map((range) => (
                                <button
                                    key={range}
                                    onClick={() => updateData({ marksRange: range })}
                                    className={`p-3 text-sm rounded-lg border transition-all ${data.marksRange === range ? 'bg-blue-50 border-blue-600 text-blue-700 font-bold' : 'bg-white border-slate-200 hover:bg-slate-50'}`}
                                >
                                    {range}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            ) : (
                // College Form
                <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Degree Type</Label>
                            <Select value={data.degree || ''} onValueChange={(val) => updateData({ degree: val })}>
                                <SelectTrigger className="h-12 bg-white"><SelectValue placeholder="Select Degree" /></SelectTrigger>
                                <SelectContent>
                                    {['B.Tech', 'B.Sc', 'B.Com', 'B.A', 'BBA', 'MBBS', 'MBA', 'M.Tech', 'PhD'].map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label>Current Year</Label>
                            <Select value={data.year?.toString() || ''} onValueChange={(val) => updateData({ year: val })}>
                                <SelectTrigger className="h-12 bg-white"><SelectValue placeholder="Select Year" /></SelectTrigger>
                                <SelectContent>
                                    {[1, 2, 3, 4, 5].map(y => <SelectItem key={y} value={y.toString()}>{y}{y === 1 ? 'st' : y === 2 ? 'nd' : y === 3 ? 'rd' : 'th'} Year</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Major / Specialization</Label>
                            <Input placeholder="e.g. Computer Science" value={data.major || ''} onChange={(e) => updateData({ major: e.target.value })} className="h-12 bg-white" />
                        </div>
                        <div className="space-y-2">
                            <Label>CGPA / Percentage</Label>
                            <Input placeholder="e.g. 8.5" value={data.cgpa || ''} onChange={(e) => updateData({ cgpa: e.target.value })} className="h-12 bg-white" />
                        </div>
                    </div>

                    {/* Subject Analysis (Strong/Weak) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label>Strong Subjects (Your Forté)</Label>
                            <Input
                                placeholder="Type & Press Enter"
                                className="bg-white"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        addSubject('strong', e.currentTarget.value)
                                        e.currentTarget.value = ''
                                    }
                                }}
                            />
                            <div className="flex flex-wrap gap-2 pt-2">
                                {data.collegeSubjects?.strong.map((sub, i) => (
                                    <Badge key={i} variant="secondary" className="gap-1 bg-emerald-50 text-emerald-700">
                                        {sub} <X className="h-3 w-3 cursor-pointer" onClick={() => removeSubject('strong', i)} />
                                    </Badge>
                                ))}
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label>Weak Subjects (Need Improvement)</Label>
                            <Input
                                placeholder="Type & Press Enter"
                                className="bg-white"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        addSubject('weak', e.currentTarget.value)
                                        e.currentTarget.value = ''
                                    }
                                }}
                            />
                            <div className="flex flex-wrap gap-2 pt-2">
                                {data.collegeSubjects?.weak.map((sub, i) => (
                                    <Badge key={i} variant="secondary" className="gap-1 bg-rose-50 text-rose-700">
                                        {sub} <X className="h-3 w-3 cursor-pointer" onClick={() => removeSubject('weak', i)} />
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
