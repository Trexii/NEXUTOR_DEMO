"use client"

import React, { useState } from 'react'
import Image from 'next/image'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { motion, AnimatePresence } from 'framer-motion'
import {
    LayoutDashboard,
    Map,
    MessageSquare,
    Settings,
    Bell,
    Search,
    CheckCircle2,
    Lock,
    Trophy,
    ArrowRight,
    TrendingUp,
    Target,
    Brain,
    MoreHorizontal,
    Zap,
    Briefcase,
    GraduationCap,
    Calendar,
    FileText,
    BarChart3,
    Activity
} from 'lucide-react'

type ViewType = 'dashboard' | 'roadmap' | 'mentor' | 'goals' | 'modules' | 'skills' | 'activity' | 'assessment'

export default function AnalyticsDemo() {
    const [activeView, setActiveView] = useState<ViewType>('dashboard')

    return (
        <div className="relative group w-full mx-auto hover:translate-y-[-5px] transition-transform duration-700">
            {/* Decorative Glows */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[24px] blur opacity-20 group-hover:opacity-40 transition duration-1000" />

            {/* Main Window Container */}
            <div className="relative bg-[#F8FAFC] rounded-[20px] shadow-2xl border border-slate-200/60 overflow-hidden aspect-[16/10] w-full">
                {/* Internal Scaler Wrapper */}
                <div className="w-[153.85%] h-[153.85%] origin-top-left transform scale-[0.65] flex flex-col bg-[#F8FAFC]">
                    <div className="flex-1 flex overflow-hidden">

                        {/* Sidebar */}
                        <Sidebar activeView={activeView} setActiveView={setActiveView} />

                        {/* Main Content Area */}
                        <div className="flex-1 flex flex-col bg-[#F8FAFC] overflow-hidden">
                            {/* Top Bar */}
                            <TopBar activeView={activeView} />

                            {/* View Content */}
                            <div className="flex-1 p-8 overflow-y-auto scrollbar-hide relative">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={activeView}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.2 }}
                                        className="h-full"
                                    >
                                        {activeView === 'dashboard' && <DashboardView />}
                                        {activeView === 'roadmap' && <RoadmapView />}
                                        {activeView === 'mentor' && <AIMentorView />}
                                        {activeView === 'goals' && <GoalsView />}
                                        {activeView === 'modules' && <ModulesView />}
                                        {activeView === 'skills' && <SkillsView />}
                                        {activeView === 'activity' && <ActivityView />}
                                        {activeView === 'assessment' && <AssessmentView />}
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

function Sidebar({ activeView, setActiveView }: { activeView: ViewType, setActiveView: (v: ViewType) => void }) {
    const navItem = (id: ViewType, icon: any, label: string, isNew = false) => (
        <button
            onClick={() => setActiveView(id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-sm font-medium ${activeView === id
                ? 'bg-slate-900 text-white shadow-md shadow-slate-900/10'
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`}
        >
            {React.createElement(icon, { className: "w-4 h-4" })}
            {label}
            {isNew && <Badge className="ml-auto bg-indigo-100 text-indigo-600 border-none h-5 px-1.5 text-[10px]">NEW</Badge>}
        </button>
    )

    const insightItem = (id: ViewType, color: string, label: string) => (
        <button
            onClick={() => setActiveView(id)}
            className={`w-full flex items-center gap-3 px-3 py-2 text-sm transition-all ${activeView === id ? 'text-slate-900 font-semibold bg-slate-50 rounded-lg' : 'text-slate-500 hover:text-slate-900'}`}
        >
            <div className={`w-2 h-2 rounded-full ${color}`} />
            <span>{label}</span>
        </button>
    )

    return (
        <div className="w-64 bg-white border-r border-slate-100 p-6 hidden md:flex flex-col gap-6 shadow-[4px_0_24px_-12px_rgba(0,0,0,0.1)] z-10 shrink-0">
            <div className="flex items-center gap-2 font-bold text-slate-900 mb-4 px-2">
                <div className="relative w-8 h-8 shrink-0">
                    <Image
                        src="/logo/Nexutor_icon.png"
                        alt="Nexutor Logo"
                        fill
                        className="object-contain"
                    />
                </div>
                <div className="text-xl tracking-tight">
                    <span className="text-slate-900">Nexutor</span>
                    <span className="text-blue-600">Ai</span>
                </div>
            </div>

            <div className="space-y-1">
                {navItem('dashboard', LayoutDashboard, 'Dashboard')}
                {navItem('roadmap', Map, 'My Roadmap')}
                {navItem('mentor', MessageSquare, 'AI Mentor', true)}
                {navItem('goals', Target, 'Goals')}
                {navItem('modules', Brain, 'Modules')}
            </div>

            <div className="mt-4">
                <p className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Insights</p>
                <div className="space-y-1">
                    {insightItem('skills', 'bg-emerald-500', 'Skill Growth')}
                    {insightItem('activity', 'bg-blue-500', 'Activity')}
                    {insightItem('assessment', 'bg-violet-500', 'Assessment')}
                </div>
            </div>

            <div className="mt-auto pt-6 border-t border-slate-100">
                <div className="flex items-center gap-3 px-2 py-2 text-slate-500 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-100 to-white border border-white shadow-sm flex items-center justify-center text-indigo-600 font-bold text-xs">
                        RD
                    </div>
                    <div className="text-xs text-left">
                        <div className="font-bold text-slate-700">Rohan Das</div>
                        <div className="text-slate-400">Student Plan</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

function TopBar({ activeView }: { activeView: ViewType }) {
    const titles: Record<ViewType, string> = {
        dashboard: 'Analytics',
        roadmap: 'Career Roadmap',
        mentor: 'AI Career Coach',
        goals: 'Learning Goals',
        modules: 'Course Modules',
        skills: 'Skill Analysis',
        activity: 'Recent Activity',
        assessment: 'Assessment Results'
    }

    return (
        <div className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-8 sticky top-0 z-10 shrink-0">
            <div className="flex items-center gap-4 text-sm font-medium text-slate-500">
                <span className="text-slate-800 capitalize">{activeView === 'dashboard' ? 'Overview' : 'Workspace'}</span>
                <span className="text-slate-300">/</span>
                <span>{titles[activeView]}</span>
            </div>
            <div className="flex items-center gap-4">
                <div className="relative flex items-center bg-slate-100 rounded-full px-3 py-1.5 border border-slate-200">
                    <Search className="w-3.5 h-3.5 text-slate-400 mr-2" />
                    <div className="text-xs text-slate-400 w-32">Search...</div>
                </div>
                <div className="w-px h-6 bg-slate-200 mx-2" />
                <div className="relative cursor-pointer">
                    <Bell className="w-5 h-5 text-slate-400 hover:text-slate-600 transition-colors" />
                    <div className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white shadow-sm" />
                </div>
            </div>
        </div>
    )
}

// --- Views ---

function DashboardView() {
    return (
        <div className="flex flex-col h-full">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Welcome back, Rohan! 👋</h2>
                    <p className="text-slate-500 text-sm mt-1">You've completed 85% of your weekly goals. Keep it up!</p>
                </div>
                <Button className="bg-slate-900 text-white hover:bg-slate-800 shadow-lg shadow-slate-900/20 text-xs px-4 h-9">
                    View Report
                </Button>
            </div>

            <div className="grid grid-cols-12 gap-6">
                {/* Active Module Card - Large */}
                <div className="col-span-8 bg-white p-6 rounded-[24px] border border-slate-100 shadow-[0_2px_20px_-10px_rgba(0,0,0,0.08)] relative overflow-hidden group hover:shadow-md transition-all duration-300">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-50 to-transparent rounded-bl-[100px] -mr-10 -mt-10 opacity-70" />

                    <div className="relative z-10">
                        <div className="flex justify-between items-start mb-6">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center">
                                    <Brain className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">In Progress</div>
                                    <h3 className="font-bold text-lg text-slate-900">Data Science Fundamentals</h3>
                                </div>
                            </div>
                            <div className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold border border-blue-100">
                                Module 3/12
                            </div>
                        </div>

                        <div className="flex gap-8 mb-6">
                            <div className="flex-1">
                                <div className="flex justify-between text-xs mb-2">
                                    <span className="font-medium text-slate-600">Course Progress</span>
                                    <span className="font-bold text-slate-900">72%</span>
                                </div>
                                <Progress value={72} className="h-2 bg-slate-100 [&>div]:bg-blue-600" />
                            </div>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                            <div className="flex -space-x-2">
                                <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] text-slate-500">You</div>
                                <div className="w-8 h-8 rounded-full border-2 border-white bg-indigo-100 flex items-center justify-center text-[10px] text-indigo-500 font-bold">+400</div>
                            </div>
                            <div className="text-xs text-slate-400 font-medium">
                                Students currently learning this
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Stats - Vertical Stack */}
                <div className="col-span-4 space-y-6">
                    <div className="bg-white p-5 rounded-[24px] border border-slate-100 shadow-sm hover:shadow-md transition-all group">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-colors">
                                <Trophy className="w-4 h-4" />
                            </div>
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Skill Score</span>
                        </div>
                        <div className="flex items-end gap-2">
                            <span className="text-3xl font-bold text-slate-900">850</span>
                            <span className="text-xs text-emerald-500 font-bold mb-1.5 flex items-center">
                                <TrendingUp className="w-3 h-3 mr-0.5" /> +12%
                            </span>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-5 rounded-[24px] shadow-lg text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-8 -mt-8 blur-xl" />
                        <div className="relative z-10">
                            <div className="flex items-center gap-2 mb-3">
                                <Target className="w-4 h-4 text-indigo-300" />
                                <span className="text-xs font-medium text-slate-300">Daily Streak</span>
                            </div>
                            <div className="flex items-baseline gap-1">
                                <span className="text-3xl font-bold">12</span>
                                <span className="text-sm text-slate-400">days</span>
                            </div>
                            <div className="flex gap-1 mt-3">
                                {[1, 1, 1, 1, 0, 0, 0].map((a, i) => (
                                    <div key={i} className={`h-1.5 flex-1 rounded-full ${a ? 'bg-indigo-400' : 'bg-slate-700'}`} />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recommended Modules */}
                <div className="col-span-7 bg-white p-6 rounded-[24px] border border-slate-100 shadow-sm">
                    <div className="flex justify-between items-center mb-4">
                        <h4 className="font-bold text-slate-900 text-sm">Recommended Modules</h4>
                        <Button variant="ghost" size="sm" className="h-6 text-[10px] text-blue-600 hover:text-blue-700 px-2">View All</Button>
                    </div>
                    <div className="space-y-3">
                        {[
                            { title: 'Python for AI', progress: 45, color: 'bg-blue-500' },
                            { title: 'Resume Building', progress: 10, color: 'bg-indigo-500' },
                            { title: 'Interview Prep', progress: 0, color: 'bg-slate-200' },
                        ].map((mod, i) => (
                            <div key={i} className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer">
                                <div className={`w-8 h-8 rounded-lg ${mod.color} flex items-center justify-center text-white text-[10px] font-bold`}>
                                    {mod.title[0]}
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between text-xs mb-1">
                                        <span className="font-medium text-slate-700">{mod.title}</span>
                                        <span className="text-slate-400">{mod.progress}%</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                        <div className={`h-full ${mod.color} rounded-full`} style={{ width: `${mod.progress}%` }} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Next Milestone */}
                <div className="col-span-5 space-y-6">
                    <div className="bg-white p-5 rounded-[24px] border border-slate-100 shadow-sm flex flex-col justify-center h-full">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-10 h-10 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center">
                                <Map className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 text-xs">Next Milestone</h4>
                                <p className="text-[10px] text-slate-500">Complete Quiz 3</p>
                            </div>
                        </div>
                        <Button variant="outline" size="sm" className="w-full h-8 rounded-xl border-slate-200 hover:bg-slate-50 text-[10px] font-medium">
                            Start Now
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

function RoadmapView() {
    const steps = [
        { title: "Foundation: CS Basics", status: "completed", date: "Jan 10, 2026" },
        { title: "Data Structures & Algos", status: "completed", date: "Jan 25, 2026" },
        { title: "Python for Data Science", status: "in-progress", date: "Current Focus" },
        { title: "Machine Learning Basics", status: "locked", date: "Upcoming" },
        { title: "Deep Learning & Neural Networks", status: "locked", date: "Upcoming" }
    ]

    return (
        <div className="h-full flex flex-col bg-white rounded-[24px] p-8 border border-slate-100 shadow-sm overflow-hidden">
            <h3 className="text-lg font-bold text-slate-900 mb-6">Your Learning Path</h3>
            <div className="flex-1 overflow-y-auto pr-4 scrollbar-hide relative">
                <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-slate-100" />
                <div className="space-y-6 relative">
                    {steps.map((step, i) => (
                        <div key={i} className="flex gap-6 group">
                            <div className={`relative z-10 w-10 h-10 rounded-full border-[3px] flex items-center justify-center shrink-0 bg-white ${step.status === 'completed' ? 'border-emerald-500 text-emerald-500' :
                                step.status === 'in-progress' ? 'border-blue-500 text-blue-500' :
                                    'border-slate-200 text-slate-300'
                                }`}>
                                {step.status === 'completed' ? <CheckCircle2 className="w-5 h-5" /> :
                                    step.status === 'in-progress' ? <Target className="w-5 h-5" /> :
                                        <Lock className="w-4 h-4" />}
                            </div>
                            <div className={`flex-1 p-4 rounded-2xl border transition-all ${step.status === 'in-progress' ? 'bg-blue-50 border-blue-100' : 'bg-white border-slate-100 group-hover:border-slate-300'}`}>
                                <h4 className={`font-bold text-sm ${step.status === 'in-progress' ? 'text-blue-700' : 'text-slate-800'}`}>{step.title}</h4>
                                <p className="text-xs text-slate-400 mt-1">{step.date}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

function AIMentorView() {
    return (
        <div className="h-full flex flex-col bg-white rounded-[24px] border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <div className="w-2.5 h-2.5 bg-blue-600 rounded-full animate-pulse" />
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-slate-900">Nexutor Design Coach</h3>
                        <p className="text-xs text-green-600 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full" /> Online
                        </p>
                    </div>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="w-4 h-4 text-slate-400" /></Button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#F8FAFC]">
                <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center shrink-0">
                        <Brain className="w-4 h-4 text-slate-400" />
                    </div>
                    <div className="bg-white border border-slate-100 p-3 rounded-2xl rounded-tl-sm shadow-sm max-w-[80%]">
                        <p className="text-xs text-slate-600 leading-relaxed">
                            Hello Rohan! I noticed you just finished the <strong>Figma Basics</strong> module. Great job! 🎉
                            <br /><br />
                            Would you like to try a mini-project to practice your new skills? I can suggest a few options suitable for your level.
                        </p>
                        <div className="flex gap-2 mt-3">
                            <Button size="sm" variant="outline" className="h-7 text-[10px] bg-slate-50">Suggest Projects</Button>
                            <Button size="sm" variant="outline" className="h-7 text-[10px] bg-slate-50">Review my quiz</Button>
                        </div>
                    </div>
                </div>

                <div className="flex flex-row-reverse gap-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center shrink-0 text-indigo-600 font-bold text-xs">RD</div>
                    <div className="bg-blue-600 p-3 rounded-2xl rounded-tr-sm shadow-md text-white max-w-[80%]">
                        <p className="text-xs leading-relaxed">Yes, I'd love a project suggestion! Something related to mobile app design if possible.</p>
                    </div>
                </div>

                <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center shrink-0">
                        <Brain className="w-4 h-4 text-slate-400" />
                    </div>
                    <div className="bg-white border border-slate-100 p-3 rounded-2xl rounded-tl-sm shadow-sm max-w-[80%]">
                        <p className="text-xs text-slate-600 leading-relaxed">
                            That sounds exciting! How about designing a <strong>Habit Tracker App</strong> interface?
                            <br /><br />
                            Key screens to focus on:
                            <br />1. Onboarding
                            <br />2. Home Dashboard (Daily habits)
                            <br />3. Add New Habit flow
                        </p>
                    </div>
                </div>
            </div>

            <div className="p-3 bg-white border-t border-slate-100">
                <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-xl border border-slate-200">
                    <input className="flex-1 bg-transparent border-none text-xs px-2 focus:outline-none text-slate-700" placeholder="Type your message..." />
                    <Button size="sm" className="h-7 w-7 p-0 rounded-lg bg-blue-600 hover:bg-blue-700"><ArrowRight className="w-3.5 h-3.5" /></Button>
                </div>
            </div>
        </div>
    )
}

function GoalsView() {
    const goals = [
        { title: "Complete Data Science Track", progress: 65, daysLeft: 14, color: "bg-blue-500" },
        { title: "Watch 5 Career Webinars", progress: 40, daysLeft: 5, color: "bg-violet-500" },
        { title: "Build Portfolio Website", progress: 20, daysLeft: 30, color: "bg-emerald-500" },
        { title: "Connect with 5 Mentors", progress: 80, daysLeft: 2, color: "bg-orange-500" },
    ]

    return (
        <div className="grid grid-cols-2 gap-4 h-full">
            {goals.map((goal, i) => (
                <div key={i} className="bg-white p-5 rounded-[24px] border border-slate-100 shadow-sm flex flex-col justify-between hover:border-slate-300 transition-colors">
                    <div>
                        <div className="flex justify-between items-start mb-4">
                            <div className={`w-10 h-10 rounded-2xl ${goal.color} bg-opacity-10 flex items-center justify-center`}>
                                <Target className={`w-5 h-5 ${goal.color.replace('bg-', 'text-')}`} />
                            </div>
                            <Badge variant="secondary" className="bg-slate-100 text-slate-500 text-[10px]">{goal.daysLeft} days left</Badge>
                        </div>
                        <h3 className="font-bold text-slate-900 mb-1">{goal.title}</h3>
                        <p className="text-xs text-slate-500">Weekly Goal</p>
                    </div>
                    <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                            <span className="font-medium text-slate-600">Progress</span>
                            <span className="font-bold text-slate-900">{goal.progress}%</span>
                        </div>
                        <Progress value={goal.progress} className={`h-2 bg-slate-100 [&>div]:${goal.color}`} />
                    </div>
                </div>
            ))}
            <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-[24px] flex flex-col items-center justify-center text-slate-400 gap-2 hover:bg-slate-100 hover:border-slate-300 transition-all cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center">
                    <span className="text-xl font-light">+</span>
                </div>
                <span className="text-xs font-semibold">Add New Goal</span>
            </div>
        </div>
    )
}

function ModulesView() {
    const courses = [
        { title: "UX Fundamentals", type: "Course", duration: "4h 30m", progress: 100, img: "bg-pink-100" },
        { title: "Wireframing Basics", type: "Workshop", duration: "2h 15m", progress: 75, img: "bg-purple-100" },
        { title: "Prototyping in Figma", type: "Course", duration: "6h 00m", progress: 30, img: "bg-blue-100" },
        { title: "User Research 101", type: "Reading", duration: "45m", progress: 0, img: "bg-orange-100" },
        { title: "Color Theory", type: "Video", duration: "1h 20m", progress: 0, img: "bg-emerald-100" },
    ]

    return (
        <div className="h-full overflow-y-auto scrollbar-hide">
            <h3 className="text-lg font-bold text-slate-900 mb-4 sticky top-0 bg-[#F8FAFC] py-2 z-10">Current Modules</h3>
            <div className="grid grid-cols-1 gap-3">
                {courses.map((course, i) => (
                    <div key={i} className="bg-white p-3 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 hover:shadow-md transition-all">
                        <div className={`w-16 h-16 rounded-xl ${course.img} shrink-0`} />
                        <div className="flex-1 min-w-0">
                            <div className="flex justify-between">
                                <h4 className="font-bold text-slate-800 text-sm truncate">{course.title}</h4>
                                <span className={`text-[10px] px-2 py-0.5 rounded-full ${course.progress === 100 ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                                    {course.progress === 100 ? 'Completed' : course.progress > 0 ? 'In Progress' : 'Not Started'}
                                </span>
                            </div>
                            <p className="text-xs text-slate-500 mt-0.5 flex gap-2">
                                <span>{course.type}</span> • <span>{course.duration}</span>
                            </p>
                            {course.progress > 0 && course.progress < 100 && (
                                <div className="mt-2 w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-blue-500 rounded-full" style={{ width: `${course.progress}%` }} />
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

function SkillsView() {
    const skills = [
        { name: 'Data Analysis', level: 85 },
        { name: 'Python', level: 72 },
        { name: 'Machine Learning', level: 60 },
        { name: 'Visualization', level: 90 },
        { name: 'Statistics', level: 78 }
    ]

    return (
        <div className="bg-white p-6 rounded-[24px] border border-slate-100 shadow-sm h-full">
            <h3 className="text-lg font-bold text-slate-900 mb-6">Skill Proficiency</h3>
            <div className="space-y-6">
                {skills.map((skill, i) => (
                    <div key={i}>
                        <div className="flex justify-between text-xs mb-2">
                            <span className="font-semibold text-slate-700">{skill.name}</span>
                            <span className="text-slate-500">{skill.level}/100</span>
                        </div>
                        <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${skill.level}%` }}
                                transition={{ duration: 1, delay: i * 0.1 }}
                                className="h-full bg-emerald-500 rounded-full"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

function ActivityView() {
    const activities = [
        { title: "Completed Module: Python Basics", time: "2 hours ago", icon: BookCheck, color: "text-emerald-500", bg: "bg-emerald-100" },
        { title: "Earned Badge: Fast Learner", time: "5 hours ago", icon: Trophy, color: "text-orange-500", bg: "bg-orange-100" },
        { title: "Submitted Quiz 2", time: "Yesterday", icon: FileText, color: "text-blue-500", bg: "bg-blue-100" },
        { title: "Joined Webinar: AI Trends", time: "2 days ago", icon: Calendar, color: "text-violet-500", bg: "bg-violet-100" },
    ]

    return (
        <div className="bg-white p-6 rounded-[24px] border border-slate-100 shadow-sm h-full">
            <h3 className="text-lg font-bold text-slate-900 mb-6">Recent Activity</h3>
            <div className="space-y-4">
                {activities.map((act, i) => (
                    <div key={i} className="flex gap-4 items-start pb-4 border-b border-slate-50 last:border-0 last:pb-0">
                        <div className={`w-10 h-10 rounded-xl ${act.bg} flex items-center justify-center shrink-0`}>
                            <act.icon className={`w-5 h-5 ${act.color}`} />
                        </div>
                        <div>
                            <h4 className="text-sm font-bold text-slate-800">{act.title}</h4>
                            <p className="text-xs text-slate-400 mt-1">{act.time}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

function AssessmentView() {
    return (
        <div className="bg-white p-6 rounded-[24px] border border-slate-100 shadow-sm h-full flex flex-col items-center justify-center text-center">
            <div className="w-24 h-24 bg-violet-50 rounded-full flex items-center justify-center mb-4">
                <BarChart3 className="w-10 h-10 text-violet-500" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Career Readiness Score</h3>
            <div className="text-4xl font-black text-violet-600 my-2">85/100</div>
            <p className="text-sm text-slate-500 max-w-[200px]">You are in the top 15% of students. Great work!</p>
            <Button className="mt-6 bg-violet-600 hover:bg-violet-700 text-white rounded-xl h-10 px-6">
                View Detailed Report
            </Button>
        </div>
    )
}

const BookCheck = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" /><path d="m9 9.5 2 2 4-4" /></svg>
)

