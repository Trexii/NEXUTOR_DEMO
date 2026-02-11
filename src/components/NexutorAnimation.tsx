"use client"

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { UserPlus, Brain, Map, BookOpen, CheckCircle2, ArrowRight } from 'lucide-react'

const steps = [
    {
        id: "01",
        title: "Sign Up",
        description: "Create your free account to get started.",
        icon: UserPlus,
        color: "bg-blue-500",
        lightColor: "bg-blue-50",
        textColor: "text-blue-600"
    },
    {
        id: "02",
        title: "AI Assessment",
        description: "Answer a few questions about your interests and skills.",
        icon: Brain,
        color: "bg-purple-500",
        lightColor: "bg-purple-50",
        textColor: "text-purple-600"
    },
    {
        id: "03",
        title: "Get Roadmap",
        description: "Our AI generates a step-by-step plan for your dream career.",
        icon: Map,
        color: "bg-emerald-500",
        lightColor: "bg-emerald-50",
        textColor: "text-emerald-600"
    },
    {
        id: "04",
        title: "Start Learning",
        description: "Access curated resources and track your progress.",
        icon: BookOpen,
        color: "bg-orange-500",
        lightColor: "bg-orange-50",
        textColor: "text-orange-600"
    }
]

export default function NexutorAnimation() {
    const [activeStep, setActiveStep] = useState(0)

    useEffect(() => {
        const timer = setInterval(() => {
            setActiveStep((prev) => (prev + 1) % steps.length)
        }, 4000)
        return () => clearInterval(timer)
    }, [])

    return (
        <div className="relative w-full py-24 bg-white overflow-hidden font-sans">
            {/* Background Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

            <div className="relative z-10 max-w-7xl mx-auto px-6">

                {/* Header Section */}
                <div className="text-center mb-20 space-y-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block"
                    >
                        <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-medium border border-blue-100 mb-4 inline-block">
                            How it Works
                        </span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight"
                    >
                        Your path to clarity in <span className="text-blue-600">4 steps</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-slate-500 max-w-2xl mx-auto"
                    >
                        From confused to confident in minutes.
                    </motion.p>
                </div>

                {/* Animation Stage */}
                <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
                    {/* Visual Animation Area */}
                    <div className="relative h-[400px] bg-slate-50 rounded-3xl border border-slate-100 overflow-hidden shadow-2xl shadow-slate-200/50 flex items-center justify-center p-8">
                        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeStep}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 1.1 }}
                                transition={{ duration: 0.5 }}
                                className="relative z-10 flex flex-col items-center justify-center text-center space-y-6 max-w-sm"
                            >
                                <div className={`w-24 h-24 rounded-3xl ${steps[activeStep].lightColor} flex items-center justify-center shadow-lg`}>
                                    {steps.map((s, i) => {
                                        const Icon = s.icon
                                        return i === activeStep && <Icon key={i} className={`w-12 h-12 ${s.textColor}`} strokeWidth={1.5} />
                                    })}
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-2xl font-bold text-slate-900">{steps[activeStep].title}</h3>
                                    <p className="text-slate-500 text-lg">{steps[activeStep].description}</p>
                                </div>

                                {/* Step-specific micro-animations */}
                                {activeStep === 0 && (
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: "100%" }}
                                        transition={{ duration: 1.5, delay: 0.5 }}
                                        className="h-2 bg-blue-100 rounded-full w-32 overflow-hidden mt-4"
                                    >
                                        <motion.div
                                            className="h-full bg-blue-500"
                                            animate={{ x: ["-100%", "0%"] }}
                                            transition={{ duration: 1.5, ease: "circOut" }}
                                        />
                                    </motion.div>
                                )}

                                {activeStep === 1 && (
                                    <div className="flex gap-2 mt-4">
                                        {[1, 2, 3].map((i) => (
                                            <motion.div
                                                key={i}
                                                animate={{
                                                    scaleY: [1, 1.5, 1],
                                                    backgroundColor: ["#f3e8ff", "#a855f7", "#f3e8ff"]
                                                }}
                                                transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                                                className="w-2 h-8 rounded-full bg-purple-200"
                                            />
                                        ))}
                                    </div>
                                )}

                                {activeStep === 2 && (
                                    <svg className="w-32 h-16 mt-4" viewBox="0 0 100 50">
                                        <motion.path
                                            d="M10,40 Q30,10 50,25 T90,10"
                                            fill="none"
                                            stroke="#10b981"
                                            strokeWidth="3"
                                            strokeLinecap="round"
                                            initial={{ pathLength: 0 }}
                                            animate={{ pathLength: 1 }}
                                            transition={{ duration: 1.5 }}
                                        />
                                    </svg>
                                )}

                                {activeStep === 3 && (
                                    <motion.div
                                        animate={{ rotateY: 180 }}
                                        transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                                        className="mt-4"
                                    >
                                        <CheckCircle2 className="w-8 h-8 text-orange-500" />
                                    </motion.div>
                                )}

                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Steps Text List */}
                    <div className="space-y-6">
                        {steps.map((step, index) => {
                            const isActive = index === activeStep
                            return (
                                <div
                                    key={step.id}
                                    className={`relative pl-8 py-4 cursor-pointer transition-all duration-300 border-l-2 ${isActive ? 'border-blue-600' : 'border-slate-200'}`}
                                    onClick={() => setActiveStep(index)}
                                >
                                    <span className={`absolute left-0 top-6 -translate-x-[9px] w-4 h-4 rounded-full border-2 bg-white ${isActive ? 'border-blue-600 scale-110' : 'border-slate-300'}`} />

                                    <div className={`space-y-1 ${isActive ? 'opacity-100' : 'opacity-50 hover:opacity-80'}`}>
                                        <div className="flex items-center gap-3">
                                            <span className={`font-mono text-sm font-bold ${isActive ? 'text-blue-600' : 'text-slate-400'}`}>
                                                {step.id}
                                            </span>
                                            <h3 className={`text-xl font-bold ${isActive ? 'text-slate-900' : 'text-slate-600'}`}>
                                                {step.title}
                                            </h3>
                                        </div>
                                        <p className="text-slate-500 max-w-md">
                                            {step.description}
                                        </p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* Bottom CTA to Sign Up */}
                <div className="text-center">
                    <button className="bg-slate-900 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center gap-2 mx-auto group">
                        Start Your Journey Now
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <p className="text-slate-400 text-sm mt-4">Free to start • No credit card required</p>
                </div>

            </div>
        </div>
    )
}
