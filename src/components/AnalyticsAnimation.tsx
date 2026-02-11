"use client"

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    MessageSquare,
    Map,
    Briefcase,
    Search,
    Bell,
    Settings,
    MoreHorizontal,
    Sparkles,
    CheckCircle2,
    ArrowRight,
    TrendingUp,
    Users,
    Zap
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import Image from 'next/image'

const FEATURES = [
    {
        id: 'chat',
        icon: MessageSquare,
        label: 'AI Coach',
        color: 'text-blue-400',
        bg: 'bg-blue-500/10'
    },
    {
        id: 'roadmap',
        icon: Map,
        label: 'Roadmap',
        color: 'text-emerald-400',
        bg: 'bg-emerald-500/10'
    },
    {
        id: 'opportunities',
        icon: Briefcase,
        label: 'Jobs',
        color: 'text-violet-400',
        bg: 'bg-violet-500/10'
    }
]

export default function AppShowcase() {
    const [activeFeature, setActiveFeature] = useState(0)

    // Auto-cycle features
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveFeature((prev) => (prev + 1) % FEATURES.length)
        }, 6000)
        return () => clearInterval(interval)
    }, [])

    return (
        <div className="relative w-full max-w-[2000px] mx-auto h-[590px] bg-slate-950 rounded-3xl overflow-hidden border border-slate-800 flex shadow-2xl shadow-blue-900/10 group selection:bg-blue-500/30 transform-gpu backdrop-blur-xl">
            {/* Sidebar Navigation */}
            <div className="w-20 border-r border-slate-800/50 bg-slate-900/50 flex flex-col items-center py-6 z-20 backdrop-blur-md shrink-0">
                <div className="flex flex-col gap-3 w-full items-center pt-4">
                    {FEATURES.map((feature, idx) => (
                        <div
                            key={feature.id}
                            onClick={() => setActiveFeature(idx)}
                            className={`relative cursor-pointer w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${activeFeature === idx
                                ? feature.bg + ' ' + feature.color + ' ring-1 ring-inset ring-white/10'
                                : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/50'
                                }`}
                        >
                            <feature.icon className={`w-5 h-5 transition-transform duration-300 ${activeFeature === idx ? 'scale-110' : 'scale-100'}`} />

                            {activeFeature === idx && (
                                <motion.div
                                    layoutId="active-indicator"
                                    className="absolute -left-5 top-1/2 -translate-y-1/2 w-1 h-8 bg-current rounded-r-full"
                                />
                            )}


                        </div>
                    ))}
                </div>


            </div>

            {/* Main Content Area */}
            <div className="flex-1 bg-slate-950 relative flex flex-col min-w-0 perspective-1000">
                {/* Header */}
                <div className="h-16 border-b border-slate-800/50 bg-slate-900/30 backdrop-blur-sm flex items-center justify-between px-6 z-20 shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="relative w-8 h-8 rounded-lg overflow-hidden shadow-sm filter saturate-200">
                            <Image
                                src="/logo/Nexutor_icon.png"
                                alt="Nexutor Logo"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <h2 className="text-white font-bold text-xl tracking-tight">
                            Nexutor<span className="text-blue-500">AI</span>
                        </h2>
                    </div>

                </div>

                {/* Animated Background */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:40px_40px] opacity-[0.1]" />

                <div className="flex-1 p-6 relative z-10 overflow-hidden flex flex-col">
                    <AnimatePresence mode="wait">
                        {activeFeature === 0 && <FeatureChat key="chat" />}
                        {activeFeature === 1 && <FeatureRoadmap key="roadmap" />}
                        {activeFeature === 2 && <FeatureOpportunities key="opportunities" />}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    )
}

function FeatureChat() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="h-full flex flex-col max-w-3xl mx-auto w-full"
        >
            <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 shadow-sm border border-blue-500/20">
                    <Sparkles className="w-4 h-4" />
                </div>
                <div>
                    <h3 className="text-lg font-bold text-white">AI Career Coach</h3>
                    <p className="text-slate-400 text-xs">Online • Helping with UI/UX Transition</p>
                </div>
            </div>

            <div className="flex-1 bg-slate-900/40 border border-slate-800/60 rounded-xl p-3 overflow-hidden flex flex-col relative backdrop-blur-sm">
                <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-hide">
                    <ChatMessage
                        role="user"
                        text="I want to transition from Marketing to UI/UX Design. Where do I start?"
                        time="10:23 AM"
                        delay={0.1}
                    />

                    <ChatMessage
                        role="ai"
                        text="That's a fantastic pivot! Your marketing background gives you a unique edge in understanding user needs. Here is a tailored plan for you:"
                        time="10:23 AM"
                        delay={0.8}
                    >
                        <div className="mt-2 grid gap-1.5">
                            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-2 text-xs flex gap-2 items-start">
                                <div className="p-1 bg-blue-500/20 rounded-md text-blue-400 mt-0.5">
                                    <Zap className="w-3 h-3" />
                                </div>
                                <div className="text-slate-300">
                                    <span className="font-semibold text-blue-200 block mb-0.5">Phase 1: Foundations (4 Weeks)</span>
                                    Focus on Design Thinking, Color Theory, and master Figma.
                                </div>
                            </div>
                            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-2 text-xs flex gap-2 items-start">
                                <div className="p-1 bg-blue-500/20 rounded-md text-blue-400 mt-0.5">
                                    <Users className="w-3 h-3" />
                                </div>
                                <div className="text-slate-300">
                                    <span className="font-semibold text-blue-200 block mb-0.5">Phase 2: Portfolio Building</span>
                                    Create 3 case studies: one redesign, one user research project.
                                </div>
                            </div>
                        </div>
                    </ChatMessage>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-800/50 flex gap-2">
                    <div className="flex-1 bg-slate-900 border border-slate-700/50 rounded-lg px-3 py-2 text-slate-400 text-xs flex justify-between items-center shadow-inner">
                        <span>Ask a follow-up question...</span>
                    </div>
                    <button className="w-10 h-10 rounded-lg bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center transition-colors shadow-lg shadow-blue-600/20">
                        <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </motion.div>
    )
}

function ChatMessage({ role, text, children, time, delay }: { role: 'user' | 'ai', text: string, children?: React.ReactNode, time: string, delay: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay, duration: 0.3 }}
            className={`flex gap-3 ${role === 'user' ? 'flex-row-reverse' : ''}`}
        >
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border shadow-sm ${role === 'ai' ? 'bg-blue-600/20 text-blue-400 border-blue-500/30' : 'bg-slate-700/50 text-slate-300 border-slate-600/50'
                }`}>
                {role === 'ai' ? <Sparkles className="w-3.5 h-3.5" /> : <div className="text-[10px] font-bold">ME</div>}
            </div>
            <div className={`flex flex-col ${role === 'user' ? 'items-end' : 'items-start'} max-w-[85%]`}>
                <div className={`px-3 py-2 rounded-xl text-xs shadow-md ${role === 'user'
                    ? 'bg-blue-600 text-white rounded-tr-sm'
                    : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-tl-sm'
                    }`}>
                    <p className="leading-relaxed">{text}</p>
                    {children}
                </div>
                <span className="text-[9px] text-slate-500 mt-0.5 font-medium px-1">{time}</span>
            </div>
        </motion.div>
    )
}

function FeatureRoadmap() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="h-full flex flex-col w-full px-2"
        >
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 shadow-sm border border-emerald-500/20">
                    <Map className="w-5 h-5" />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-white">Your Success Roadmap</h3>
                    <p className="text-slate-400 text-sm">Current Focus: Portfolio Development</p>
                </div>
            </div>

            <div className="flex-1 relative pl-8 pb-4 space-y-6 overflow-y-auto scrollbar-hide">
                {/* Connection Line */}
                <div className="absolute left-[15px] top-4 bottom-4 w-0.5 bg-slate-800">
                    <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: '45%' }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="w-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                    />
                </div>

                <RoadmapStep
                    step={1}
                    title="Foundation: UI Principles"
                    desc="Completed 2 weeks ago"
                    status="completed"
                    delay={0.1}
                />
                <RoadmapStep
                    step={2}
                    title="Tool Mastery: Figma & Prototyping"
                    desc="Completed yesterday"
                    status="completed"
                    delay={0.2}
                />
                <RoadmapStep
                    step={3}
                    title="Portfolio Building: Case Studies"
                    desc="In progress - Due in 2 weeks"
                    status="in-progress"
                    delay={0.3}
                />
                <RoadmapStep
                    step={4}
                    title="Networking & Outreach"
                    desc="Unlock after completing Portfolio"
                    status="locked"
                    delay={0.4}
                />
                <RoadmapStep
                    step={5}
                    title="Mock Interviews"
                    desc="Unlock after Networking"
                    status="locked"
                    delay={0.5}
                />
            </div>
        </motion.div>
    )
}

function RoadmapStep({ step, title, desc, status, delay }: { step: number, title: string, desc: string, status: 'completed' | 'in-progress' | 'locked', delay: number }) {
    const isCompleted = status === 'completed'
    const isInProgress = status === 'in-progress'

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay }}
            className="relative"
        >
            <div className={`absolute -left-[27px] w-8 h-8 rounded-full border-4 flex items-center justify-center z-10 transition-colors duration-300 ${isCompleted ? 'border-emerald-500 bg-emerald-500 text-slate-900' :
                isInProgress ? 'border-emerald-500 bg-slate-900 text-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.4)]' : 'border-slate-800 bg-slate-900 text-slate-600'
                }`}>
                {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <div className={`w-2 h-2 rounded-full ${isInProgress ? 'bg-emerald-500 animate-pulse' : 'bg-slate-700'}`} />}
            </div>

            <div className={`ml-4 p-4 rounded-xl border transition-all hover:translate-x-1 duration-300 group ${isInProgress
                ? 'bg-emerald-500/5 border-emerald-500/20 shadow-lg shadow-emerald-900/5'
                : 'bg-slate-900/40 border-slate-800 hover:bg-slate-800/60'
                }`}>
                <div className="flex justify-between items-start mb-1">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider ${isInProgress ? 'bg-emerald-500/10 text-emerald-400' : 'text-slate-500'
                        }`}>
                        Step 0{step}
                    </span>
                    {isInProgress && <Badge className="bg-emerald-500 hover:bg-emerald-600 text-white border-0 text-[10px] px-2 h-5">Current Focus</Badge>}
                </div>
                <h4 className={`font-bold text-base mt-2 ${isInProgress ? 'text-white' : 'text-slate-300 group-hover:text-slate-200'}`}>{title}</h4>
                <p className="text-slate-400 text-sm mt-1">{desc}</p>

                {isInProgress && (
                    <div className="mt-4 w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: '65%' }}
                            transition={{ delay: 0.5, duration: 1 }}
                            className="h-full bg-emerald-500"
                        />
                    </div>
                )}
            </div>
        </motion.div>
    )
}

function FeatureOpportunities() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="h-full flex flex-col w-full"
        >
            <div className="flex items-center gap-3 mb-6 px-2">
                <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center text-violet-400 shadow-sm border border-violet-500/20">
                    <Briefcase className="w-5 h-5" />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-white">Top Opportunities</h3>
                    <p className="text-slate-400 text-sm">Found 12 matches based on your profile</p>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 px-2 pb-2 scrollbar-hide">
                <OpportunityCard
                    company="Google"
                    role="AI Research Intern"
                    match={98}
                    location="Remote"
                    type="Internship"
                    delay={0.1}
                    logo="G"
                    color="bg-blue-500"
                />
                <OpportunityCard
                    company="Microsoft"
                    role="Junior Data Scientist"
                    match={92}
                    location="Hyderabad (Hybrid)"
                    type="Full-time"
                    delay={0.2}
                    logo="M"
                    color="bg-sky-500"
                />
                <OpportunityCard
                    company="Netflix"
                    role="Frontend Engineer"
                    match={89}
                    location="Bangalore"
                    type="Full-time"
                    delay={0.3}
                    logo="N"
                    color="bg-red-500"
                />
                <OpportunityCard
                    company="Trexii"
                    role="Product Designer"
                    match={85}
                    location="Remote"
                    type="Contract"
                    delay={0.4}
                    logo="T"
                    color="bg-indigo-500"
                />
            </div>
        </motion.div>
    )
}

function OpportunityCard({ company, role, match, location, type, delay, logo, color }: { company: string, role: string, match: number, location: string, type: string, delay: number, logo: string, color: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            transition={{ delay, type: "spring", stiffness: 100 }}
            className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-violet-500/50 hover:bg-slate-800/80 transition-all group relative overflow-hidden cursor-pointer"
        >
            <div className="flex items-start justify-between">
                <div className="flex gap-4">
                    <div className={`w-12 h-12 rounded-lg ${color} flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-black/20`}>
                        {logo}
                    </div>
                    <div>
                        <h4 className="font-bold text-white text-base group-hover:text-violet-300 transition-colors">{role}</h4>
                        <p className="text-slate-400 text-sm font-medium">{company}</p>
                        <div className="flex gap-2 mt-2">
                            <Badge variant="outline" className="border-slate-700 text-slate-400 text-[10px] font-normal">{location}</Badge>
                            <Badge variant="outline" className="border-slate-700 text-slate-400 text-[10px] font-normal">{type}</Badge>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col items-end">
                    <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-sm bg-emerald-500/10 px-2 py-1 rounded-lg border border-emerald-500/20">
                        <TrendingUp className="w-3.5 h-3.5" />
                        {match}%
                    </div>
                    <span className="text-xs text-slate-500 mt-2">2h ago</span>
                </div>
            </div>
        </motion.div>
    )
}
