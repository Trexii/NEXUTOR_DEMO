'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useProfile } from '@/contexts/ProfileContext'
import { Loader2, User, Mail, School, Sparkles, Brain, Award, Briefcase, Hash, LineChart, Target, Compass, BookOpen, Presentation, CheckCircle2 } from 'lucide-react'
import ProfileEditDialog from '@/components/profile/ProfileEditDialog'
import { apiClient } from '@/lib/api'
import { motion } from 'framer-motion'

export default function ProfilePage() {
    const { profile, isLoading: profileLoading } = useProfile()
    const [dashboardData, setDashboardData] = useState<any>(null)
    const [isLoadingDashboard, setIsLoadingDashboard] = useState(true)

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const res = await apiClient.getDashboardData()
                if (res.success) {
                    setDashboardData(res.dashboard)
                }
            } catch (err) {
                console.error("Failed to load dashboard data", err)
            } finally {
                setIsLoadingDashboard(false)
            }
        }
        fetchDashboard()
    }, [])

    const isLoading = profileLoading || isLoadingDashboard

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

    const { stats, progress } = dashboardData || {}

    return (
        <div className="space-y-8 animate-in fade-in duration-500 max-w-6xl mx-auto pb-12">
            {/* Header / Identity Card */}
            <div className="relative bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="h-40 bg-gradient-to-br from-indigo-900 via-blue-800 to-indigo-600"></div>
                <div className="px-8 pb-8">
                    <div className="relative -mt-16 mb-4 flex justify-between items-end">
                        <div className="w-32 h-32 rounded-3xl bg-white p-2 shadow-lg">
                            <div className="w-full h-full bg-slate-50 rounded-2xl flex items-center justify-center text-4xl font-black text-indigo-600">
                                {profile.firstName?.[0] || 'U'}
                            </div>
                        </div>
                        <div className="mb-2">
                            <ProfileEditDialog profile={profile} />
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8">
                        <div>
                            <h1 className="text-3xl font-bold text-slate-900">{profile.firstName} {profile.lastName}</h1>
                            <p className="text-slate-500 font-medium">@{profile.username} • {profile.userType === 'school' ? 'School Student' : 'College Student'}</p>
                        </div>

                        <div className="flex gap-4">
                            <div className="bg-slate-50 px-4 py-2 rounded-xl text-center border border-slate-100">
                                <div className="text-2xl font-black text-indigo-600">{stats?.totalSessions || 0}</div>
                                <div className="text-xs font-semibold text-slate-500 uppercase">Sessions</div>
                            </div>
                            <div className="bg-slate-50 px-4 py-2 rounded-xl text-center border border-slate-100">
                                <div className="text-2xl font-black text-blue-600">{stats?.modulesCompleted || 0}</div>
                                <div className="text-xs font-semibold text-slate-500 uppercase">Modules</div>
                            </div>
                            <div className="bg-slate-50 px-4 py-2 rounded-xl text-center border border-slate-100">
                                <div className="text-2xl font-black text-purple-600">{stats?.skillsIdentified || 0}</div>
                                <div className="text-xs font-semibold text-slate-500 uppercase">Skills</div>
                            </div>
                        </div>
                    </div>

                    {/* Animated Module Progress Bar */}
                    {stats?.totalModules > 0 && (
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 relative overflow-hidden">
                            <div className="flex justify-between items-end mb-3 relative z-10">
                                <div>
                                    <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                        Module Completion Journey
                                    </h4>
                                    <p className="text-xs text-slate-500 font-medium mt-1">Conquer curriculum modules to level up your AI Persona.</p>
                                </div>
                                <div className="text-right">
                                    <span className="text-2xl font-black text-emerald-600">{stats.modulesCompleted}</span>
                                    <span className="text-sm font-bold text-slate-400"> / {stats.totalModules}</span>
                                </div>
                            </div>
                            {/* Bar container */}
                            <div className="h-3 w-full bg-slate-200 rounded-full overflow-hidden relative z-10">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${Math.min(100, (stats.modulesCompleted / stats.totalModules) * 100)}%` }}
                                    transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                                    className="h-full bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full cursor-pointer relative"
                                >
                                    <div className="absolute top-0 right-0 bottom-0 left-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.2)_50%,transparent_75%,transparent_100%)] bg-[length:1rem_1rem] animate-[progress-stripes_1s_linear_infinite]"></div>
                                </motion.div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* AI Intelligence Summary */}
            {profile.intelligenceSummary && (
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100/50 rounded-3xl p-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full" />
                    <Sparkles className="absolute top-8 right-8 text-blue-500 w-6 h-6 animate-pulse" />
                    <h3 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                        <Brain className="w-5 h-5" /> Executive Intelligence Summary
                    </h3>
                    <p className="text-slate-700 leading-relaxed font-medium text-lg max-w-4xl relative z-10">
                        {profile.intelligenceSummary}
                    </p>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Left Column - Core Attributes */}
                <div className="space-y-6">
                    <Card className="border-slate-100 shadow-sm bg-white overflow-hidden rounded-3xl">
                        <CardHeader className="bg-slate-50/50 border-b border-slate-100 pb-4">
                            <CardTitle className="text-base uppercase tracking-wider font-bold flex items-center gap-2 text-slate-700">
                                <User className="w-5 h-5 text-indigo-500" /> Identity
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-5 pt-6">
                            <div className="flex items-center gap-3 text-sm">
                                <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center">
                                    <Mail className="w-4 h-4 text-slate-400" />
                                </div>
                                <span className="text-slate-600 font-medium">{profile.email || 'No email linked'}</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm">
                                <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center">
                                    <School className="w-4 h-4 text-slate-400" />
                                </div>
                                <span className="text-slate-600 font-medium">{profile.institutionName || 'Institution not set'}</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm">
                                <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center">
                                    <Hash className="w-4 h-4 text-slate-400" />
                                </div>
                                <span className="text-slate-600 font-medium">{profile.academic?.class || profile.academic?.degree || 'Grade not set'}</span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-slate-100 shadow-sm bg-white rounded-3xl overflow-hidden">
                        <CardHeader className="bg-amber-50/50 border-b border-amber-100/50 pb-4">
                            <CardTitle className="text-base uppercase tracking-wider font-bold flex items-center gap-2 text-amber-700">
                                <Award className="w-5 h-5 text-amber-500" /> Cognitive Band
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6">
                            <div className="text-center">
                                <h3 className="text-2xl font-black text-slate-900">{profile.cognitiveBand || 'Developing'}</h3>
                                <p className="text-sm text-slate-500 mt-2 font-medium">Assessed Baseline</p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Core Traits from Personality Array */}
                    {(profile.personality?.coreTraits?.length || profile.personality?.traits?.length) ? (
                        <Card className="border-slate-100 shadow-sm bg-white rounded-3xl overflow-hidden">
                            <CardHeader className="bg-emerald-50/50 border-b border-emerald-100/50 pb-4">
                                <CardTitle className="text-base uppercase tracking-wider font-bold flex items-center gap-2 text-emerald-700">
                                    <Compass className="w-5 h-5 text-emerald-500" /> Psychological Matrix
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="pt-6">
                                <div className="flex flex-wrap gap-2">
                                    {(profile.personality?.coreTraits || profile.personality?.traits || []).map((trait: string) => (
                                        <Badge key={trait} variant="secondary" className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border-emerald-100/50 py-1.5 px-3">
                                            {trait}
                                        </Badge>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    ) : null}
                </div>

                {/* Right Column - Deep Analytics */}
                <div className="md:col-span-2 space-y-6">

                    {/* Ambitions & Goals */}
                    {(profile.ambitions?.shortTerm?.length || profile.ambitions?.longTerm?.length) ? (
                        <Card className="border-slate-100 shadow-sm bg-white rounded-3xl overflow-hidden">
                            <CardHeader className="bg-rose-50/40 border-b border-rose-100/50 pb-4">
                                <CardTitle className="text-base uppercase tracking-wider font-bold flex items-center gap-2 text-rose-700">
                                    <Target className="w-5 h-5 text-rose-500" /> Ambitions & Directives
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Short-term Horizons</h4>
                                    <ul className="space-y-2">
                                        {profile.ambitions?.shortTerm?.map((goal, i) => (
                                            <li key={i} className="flex items-start gap-2 text-sm text-slate-700 font-medium">
                                                <div className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                                                {goal}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="space-y-3">
                                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Long-term Vision</h4>
                                    <ul className="space-y-2">
                                        {profile.ambitions?.longTerm?.map((goal, i) => (
                                            <li key={i} className="flex items-start gap-2 text-sm text-slate-700 font-medium">
                                                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
                                                {goal}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>
                    ) : null}

                    {/* Deep Skill Analytics (Frequency Based) */}
                    <Card className="border-slate-100 shadow-sm bg-white rounded-3xl overflow-hidden">
                        <CardHeader className="bg-blue-50/50 border-b border-blue-100/50 pb-4 flex flex-row items-center justify-between">
                            <CardTitle className="text-base uppercase tracking-wider font-bold flex items-center gap-2 text-blue-700">
                                <LineChart className="w-5 h-5 text-blue-500" /> Skill Analytics Matrix
                            </CardTitle>
                            <Badge variant="outline" className="bg-white text-blue-600 border-blue-200">Frequency Based</Badge>
                        </CardHeader>
                        <CardContent className="pt-6">
                            <div className="space-y-4">
                                {profile.skills && Object.keys(profile.skills).length > 0 ? (() => {
                                    const maxFrequency = Math.max(...Object.values(profile.skills).map(v => v as number));
                                    return Object.entries(profile.skills)
                                        .sort(([, a], [, b]) => (b as number) - (a as number))
                                        .map(([skill, freq]) => (
                                            <div key={skill} className="group">
                                                <div className="flex justify-between items-end mb-1.5">
                                                    <span className="font-bold text-slate-700 text-sm group-hover:text-blue-600 transition-colors">{skill}</span>
                                                    <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">x{freq as number} mentions</span>
                                                </div>
                                                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        whileInView={{ width: `${((freq as number) / maxFrequency) * 100}%` }}
                                                        viewport={{ once: true }}
                                                        transition={{ duration: 1, ease: "easeOut" }}
                                                        className="h-full bg-blue-500 rounded-full"
                                                    />
                                                </div>
                                            </div>
                                        ))
                                })() : (
                                    <p className="text-slate-500 italic font-medium">No skills detected yet. Chat with the AI Councilor to build your matrix.</p>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* AI Recommended Career Paths */}
                    {profile.careerPaths && profile.careerPaths.length > 0 && (
                        <Card className="border-slate-100 shadow-sm bg-white rounded-3xl overflow-hidden relative">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-[50px] rounded-full pointer-events-none" />
                            <CardHeader className="bg-indigo-50/50 border-b border-indigo-100/50 pb-4">
                                <CardTitle className="text-base uppercase tracking-wider font-bold flex items-center gap-2 text-indigo-700">
                                    <Presentation className="w-5 h-5 text-indigo-500" /> Algorithmic Career Paths
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="pt-6">
                                <div className="space-y-4">
                                    {profile.careerPaths.map((path: any, index: number) => (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.1 }}
                                            key={index}
                                            className="p-4 rounded-2xl border border-indigo-50 hover:border-indigo-200 hover:shadow-md transition-all bg-white relative overflow-hidden group"
                                        >
                                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500 scale-y-0 group-hover:scale-y-100 transition-transform origin-top"></div>
                                            <div className="flex justify-between items-start mb-2">
                                                <h4 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                                                    {path.title}
                                                </h4>
                                                {path.match_score && (
                                                    <Badge className="bg-indigo-100 text-indigo-700 hover:bg-indigo-200 border-none">
                                                        {path.match_score}% Match
                                                    </Badge>
                                                )}
                                            </div>
                                            {path.reasoning && (
                                                <p className="text-sm text-slate-600 leading-relaxed">
                                                    {path.reasoning}
                                                </p>
                                            )}
                                        </motion.div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Discovered Interests */}
                    {profile.interests && Object.keys(profile.interests).length > 0 && (
                        <Card className="border-slate-100 shadow-sm bg-white rounded-3xl overflow-hidden">
                            <CardHeader className="bg-purple-50/50 border-b border-purple-100/50 pb-4">
                                <CardTitle className="text-base uppercase tracking-wider font-bold flex items-center gap-2 text-purple-700">
                                    <Sparkles className="w-5 h-5 text-purple-500" /> Career Geometry
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="pt-6">
                                <div className="space-y-6">
                                    {Object.entries(profile.interests).map(([category, items]) => (
                                        <div key={category}>
                                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">{category}</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {(items as string[]).map(item => (
                                                    <Badge key={item} variant="secondary" className="bg-white text-slate-700 hover:bg-slate-50 border-slate-200 py-1.5 px-3">
                                                        {item}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Module Assessments Timeline */}
                    {progress && Object.keys(progress).length > 0 && (
                        <Card className="border-slate-100 shadow-sm bg-white rounded-3xl overflow-hidden">
                            <CardHeader className="bg-slate-50/50 border-b border-slate-100 pb-4">
                                <CardTitle className="text-base uppercase tracking-wider font-bold flex items-center gap-2 text-slate-700">
                                    <BookOpen className="w-5 h-5 text-slate-500" /> Module Assessments
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="pt-6">
                                <div className="space-y-4">
                                    {Object.entries(progress).map(([moduleId, data]: [string, any]) => {
                                        const assessment = data.latestAssessment || {};
                                        return (
                                            <div key={moduleId} className="p-5 border border-slate-100 rounded-2xl flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                                                <div>
                                                    <h4 className="font-bold text-slate-800 text-lg mb-1">{data.moduleTitle}</h4>
                                                    <p className="text-sm text-slate-500 font-medium">Completed on {new Date(data.lastSessionDate).toLocaleDateString()}</p>
                                                    {assessment.reasoning && (
                                                        <p className="text-sm text-slate-600 mt-2 p-3 bg-slate-50 rounded-xl leading-relaxed">
                                                            "{assessment.reasoning}"
                                                        </p>
                                                    )}
                                                </div>
                                                <div className="shrink-0 flex flex-col items-center justify-center p-4 bg-indigo-50 border border-indigo-100 rounded-2xl w-24 h-24">
                                                    <div className="text-3xl font-black text-indigo-600 leading-none">
                                                        {assessment.score_out_of_10 || '-'}
                                                    </div>
                                                    <div className="text-xs font-bold text-indigo-400 uppercase mt-1">/ 10</div>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </CardContent>
                        </Card>
                    )}

                </div>
            </div>
        </div>
    )
}
