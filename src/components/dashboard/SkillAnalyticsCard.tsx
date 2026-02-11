'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { BarChart3, Star, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface SkillAnalyticsCardProps {
    skills?: Record<string, number>
    className?: string
    limit?: number
}

export default function SkillAnalyticsCard({ skills = {}, className, limit = 5 }: SkillAnalyticsCardProps) {
    // Transform Record to Array
    const displaySkills = Object.entries(skills || {})
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, limit)

    const hasSkills = displaySkills.length > 0

    // Calculate top skill for insight
    const topSkill = hasSkills ? displaySkills[0] : null

    return (
        <Card className={`border-slate-100 shadow-sm rounded-3xl overflow-hidden bg-white hover:shadow-md transition-all group ${className}`}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-bold flex items-center gap-2">
                    <div className="p-2 bg-indigo-50 rounded-xl group-hover:scale-110 transition-transform">
                        <BarChart3 className="h-4 w-4 text-indigo-600" />
                    </div>
                    Skill Analytics
                </CardTitle>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-slate-50 hover:text-blue-600">
                    <Plus className="h-4 w-4 text-slate-400" />
                </Button>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-4">
                    {hasSkills ? (
                        displaySkills.map((skill, i) => {
                            // Normalize count (1-5) to percentage (20-100)
                            const percentage = (skill.count / 5) * 100

                            return (
                                <div key={i} className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm font-bold text-slate-700">{skill.name}</span>
                                            <div className="flex gap-0.5">
                                                {[...Array(5)].map((_, starI) => (
                                                    <Star
                                                        key={starI}
                                                        className={`h-3 w-3 ${starI < skill.count ? 'text-yellow-400 fill-yellow-400' : 'text-slate-200'}`}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                        <span className="text-xs font-bold text-slate-400">{skill.count}/5</span>
                                    </div>
                                    <Progress value={percentage} className="h-1.5 bg-slate-100" />
                                </div>
                            )
                        })
                    ) : (
                        <div className="text-center py-6 text-slate-400 text-sm">
                            Interact with AI Coach to unlock analytics.
                        </div>
                    )}
                </div>

                <div className="p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100/50 flex items-start gap-4">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-sm shrink-0">
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                    </div>
                    <div className="space-y-1">
                        <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">Insight</p>
                        <p className="text-xs text-slate-600 leading-relaxed">
                            {topSkill
                                ? <span>Your top skill is <span className="font-bold text-slate-900">{topSkill.name}</span> based on recent activity.</span>
                                : "Start completing modules to reveal your strengths."
                            }
                        </p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
