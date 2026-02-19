'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useProfile } from '@/contexts/ProfileContext'
import { Loader2, User, Mail, School, Sparkles, Brain, Award, Briefcase, Hash } from 'lucide-react'
import ProfileEditDialog from '@/components/profile/ProfileEditDialog'

export default function ProfilePage() {
    const { profile, isLoading } = useProfile()

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[500px]">
                <Loader2 className="h-12 w-12 animate-spin text-blue-600" />
            </div>
        )
    }

    if (!profile) {
        return <div className="p-8 text-center text-slate-500">Profile not found.</div>
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-500 max-w-6xl mx-auto">
            {/* Header / Identity Card */}
            <div className="relative bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-600"></div>
                <div className="px-8 pb-8">
                    <div className="relative -mt-16 mb-6 flex justify-between items-end">
                        <div className="w-32 h-32 rounded-3xl bg-white p-2 shadow-lg">
                            <div className="w-full h-full bg-slate-100 rounded-2xl flex items-center justify-center text-4xl font-bold text-blue-600">
                                {profile.firstName?.[0] || 'U'}
                            </div>
                        </div>
                        <div className="mb-2">
                            {/* Passed valid profile object to edit dialog */}
                            <ProfileEditDialog profile={profile} />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <h1 className="text-3xl font-bold text-slate-900">{profile.firstName} {profile.lastName}</h1>
                            <p className="text-slate-500 font-medium">@{profile.username} • {profile.userType === 'school' ? 'School Student' : 'College Student'}</p>
                        </div>

                        {/* Intelligence Summary - The "Remake" Highlight */}
                        {profile.intelligenceSummary && (
                            <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-6 relative">
                                <Sparkles className="absolute top-4 right-4 text-blue-400 w-5 h-5" />
                                <h3 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-2 flex items-center gap-2">
                                    <Brain className="w-4 h-4" /> AI Intelligence Summary
                                </h3>
                                <p className="text-slate-700 leading-relaxed font-medium text-lg">
                                    {profile.intelligenceSummary}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Left Column - Stats & Info */}
                <div className="space-y-6">
                    <Card className="border-slate-100 shadow-sm bg-white">
                        <CardHeader>
                            <CardTitle className="text-lg font-bold flex items-center gap-2">
                                <User className="w-5 h-5 text-slate-400" /> Personal Details
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-3 text-sm">
                                <Mail className="w-4 h-4 text-slate-400" />
                                <span className="text-slate-600">{profile.email || 'No email linked'}</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm">
                                <School className="w-4 h-4 text-slate-400" />
                                <span className="text-slate-600">{profile.institutionName || 'Institution not set'}</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm">
                                <Hash className="w-4 h-4 text-slate-400" />
                                <span className="text-slate-600">{profile.academic?.class || profile.academic?.degree}</span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-slate-100 shadow-sm bg-white">
                        <CardHeader>
                            <CardTitle className="text-lg font-bold flex items-center gap-2">
                                <Award className="w-5 h-5 text-amber-500" /> Cognitive Band
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-center py-4">
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-50 text-amber-600 mb-3">
                                    <Brain className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900">{profile.cognitiveBand || 'Developing'}</h3>
                                <p className="text-xs text-slate-500 mt-1">AI Assessed Level</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column - Skills & Interests */}
                <div className="md:col-span-2 space-y-6">
                    <Card className="border-slate-100 shadow-sm bg-white">
                        <CardHeader>
                            <CardTitle className="text-lg font-bold flex items-center gap-2">
                                <Briefcase className="w-5 h-5 text-blue-500" /> Skills & Expertise
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-2">
                                {profile.skills && Object.entries(profile.skills).map(([skill, rating]) => (
                                    <div key={skill} className="px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl flex items-center gap-2">
                                        <span className="font-bold text-slate-700">{skill}</span>
                                        <div className="flex gap-0.5">
                                            {/* Mini rating dots */}
                                            {[...Array(5)].map((_, i) => (
                                                <div key={i} className={`w-1.5 h-1.5 rounded-full ${i < (rating as number) ? 'bg-blue-500' : 'bg-slate-200'}`} />
                                            ))}
                                        </div>
                                    </div>
                                ))}
                                {(!profile.skills || Object.keys(profile.skills).length === 0) && (
                                    <p className="text-slate-500 italic">No skills added yet.</p>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-slate-100 shadow-sm bg-white">
                        <CardHeader>
                            <CardTitle className="text-lg font-bold flex items-center gap-2">
                                <Sparkles className="w-5 h-5 text-purple-500" /> Interests & Passions
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {profile.interests && Object.entries(profile.interests).map(([category, items]) => (
                                    <div key={category}>
                                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">{category}</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {(items as string[]).map(item => (
                                                <Badge key={item} variant="secondary" className="bg-purple-50 text-purple-700 hover:bg-purple-100 border-purple-100">
                                                    {item}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
