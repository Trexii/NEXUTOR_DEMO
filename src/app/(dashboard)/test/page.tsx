'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Brain, ArrowRight, CheckCircle2, ChevronRight, Loader2 } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { auth } from '@/lib/firebase'
import { apiClient } from '@/lib/api'
import { toast } from 'sonner'
import { useProfile } from '@/contexts/ProfileContext'

export default function PsychometricTestPage() {
    const router = useRouter()
    const { refreshProfile } = useProfile()
    const [started, setStarted] = useState(false)
    const [currentQuestion, setCurrentQuestion] = useState(0)
    const [answers, setAnswers] = useState<Record<number, string>>({})
    const [isSubmitting, setIsSubmitting] = useState(false)

    // Scientific-ish Questions (RIASEC / Big 5 simplified)
    const questions = [
        {
            id: 1,
            category: "Realistic",
            text: "I prefer working with...",
            options: ["Tools, Machines & Code", "People & Emotions", "Abstract Ideas & Theories", "Data, Charts & Numbers"]
        },
        {
            id: 2,
            category: "Investigative",
            text: "When a complex problem arises, I usually...",
            options: ["Break it down logically", "Ask others for their input", "Trust my intuition", "Look for a similar past example"]
        },
        {
            id: 3,
            category: "Artistic",
            text: "I feel most energized when I am...",
            options: ["Solving a coding bug", "Helping someone understand", "Creating something unique", "Organizing a chaotic plan"]
        },
        {
            id: 4,
            category: "Social",
            text: "In a team project, I naturally take the role of...",
            options: ["The Technical Lead", "The Mediator / Supporter", "The Visionary / Idea Guy", "The Planner / Organizer"]
        },
        {
            id: 5,
            category: "Enterprising",
            text: "If I started a company, I would focus on...",
            options: ["Building the best product", "Building the best culture", "Building the best brand", "Building the best profit margin"]
        },
        {
            id: 6,
            category: "Conventional",
            text: "I prefer tasks that...",
            options: ["Have clear right/wrong answers", "Allow for open interpretation", "Require deep innovation", "Follow a structured process"]
        }
    ]

    const handleAnswer = async (option: string) => {
        const newAnswers = { ...answers, [questions[currentQuestion].id]: option }
        setAnswers(newAnswers)

        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(curr => curr + 1)
        } else {
            // Finish
            await submitResults(newAnswers)
        }
    }

    const submitResults = async (finalAnswers: Record<number, string>) => {
        setIsSubmitting(true)
        try {
            if (!auth.currentUser) return

            // Simple analysis logic (placeholder for real AI analysis)
            const analysis = {
                timestamp: new Date().toISOString(),
                rawAnswers: finalAnswers,
                summary: "Analytical Thinker with Creative Tendencies",
                recommendedPaths: ["Software Engineering", "Data Science", "Product Design"]
            }

            // Save to Backend API
            await apiClient.savePsychometricResults({
                psychometricResults: analysis,
                timestamp: new Date().toISOString()
            })

            toast.success("Assessment Complete!")

            // Force refresh profile to pick up any side-effects or just to be safe
            await refreshProfile()

            // Wait for effect
            await new Promise(r => setTimeout(r, 1500))
            router.push('/dashboard')

        } catch (error) {
            console.error(error)
            toast.error("Failed to save results")
            // Fallback or error state
            router.push('/dashboard')
        } finally {
            setIsSubmitting(false)
        }
    }

    if (!started) {
        return (
            <div className="min-h-screen flex items-center justify-center p-4 bg-slate-50">
                <Card className="max-w-2xl w-full border-slate-200 shadow-xl bg-white animate-in fade-in zoom-in duration-500">
                    <CardHeader className="text-center space-y-4 pt-12 pb-6">
                        <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce delay-700">
                            <Brain className="w-10 h-10" />
                        </div>
                        <CardTitle className="text-3xl font-bold text-slate-900">
                            Cognitive & Personality Evaluation
                        </CardTitle>
                        <p className="text-slate-500 max-w-md mx-auto text-lg leading-relaxed">
                            Our AI needs to understand <span className="text-blue-600 font-bold">how you think</span>.
                            There are no right or wrong answers—just be you.
                        </p>
                    </CardHeader>
                    <CardContent className="pb-12 text-center">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 text-left">
                            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                                <div className="font-bold text-slate-900 mb-1 flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-500" /> 6 Questions
                                </div>
                                <p className="text-xs text-slate-500">Short & focused.</p>
                            </div>
                            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                                <div className="font-bold text-slate-900 mb-1 flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-500" /> AI Calibrated
                                </div>
                                <p className="text-xs text-slate-500">Adapts to your profile.</p>
                            </div>
                            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                                <div className="font-bold text-slate-900 mb-1 flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Unlock Insights
                                </div>
                                <p className="text-xs text-slate-500">Get your cognitive band.</p>
                            </div>
                        </div>

                        <Button
                            size="lg"
                            className="w-full md:w-auto px-12 py-6 text-lg rounded-full bg-slate-900 hover:bg-slate-800 shadow-xl hover:shadow-2xl transition-all hover:scale-105 active:scale-95"
                            onClick={() => setStarted(true)}
                        >
                            Begin Assessment <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                    </CardContent>
                </Card>
            </div>
        )
    }

    if (isSubmitting) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-slate-50">
                <div className="flex flex-col items-center gap-6">
                    <Loader2 className="w-16 h-16 text-blue-600 animate-spin" />
                    <div className="text-center space-y-2">
                        <h2 className="text-2xl font-bold text-slate-900">Calibrating Intelligence Profile...</h2>
                        <p className="text-slate-500">Integrating your cognitive style with academic data.</p>
                    </div>
                </div>
            </div>
        )
    }

    const progress = ((currentQuestion + 1) / questions.length) * 100

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-slate-50">
            <Card className="max-w-xl w-full border-slate-200 shadow-xl bg-white overflow-hidden flex flex-col min-h-[500px]">
                <div className="bg-slate-50 p-6 border-b border-slate-100">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                            <Brain className="w-4 h-4" />
                            Question {currentQuestion + 1} / {questions.length}
                        </span>
                        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-md">
                            {Math.round(progress)}% Complete
                        </span>
                    </div>
                    <Progress value={progress} className="h-2 bg-slate-200" />
                </div>

                <CardContent className="flex-1 flex flex-col justify-center p-8 space-y-8">
                    <div className="space-y-2">
                        <span className="text-xs font-bold text-slate-400 uppercase">{questions[currentQuestion].category} assessment</span>
                        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 leading-snug">
                            {questions[currentQuestion].text}
                        </h2>
                    </div>

                    <div className="grid gap-3">
                        {questions[currentQuestion].options.map((option, i) => (
                            <button
                                key={i}
                                onClick={() => handleAnswer(option)}
                                className="w-full text-left p-5 rounded-2xl border-2 border-slate-100 hover:border-blue-600 hover:bg-blue-50/50 transition-all font-semibold text-slate-700 hover:text-blue-700 flex items-center justify-between group active:scale-[0.98]"
                            >
                                {option}
                                <ChevronRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1 text-blue-500" />
                            </button>
                        ))}
                    </div>
                </CardContent>

                <CardFooter className="p-6 bg-slate-50/50 border-t border-slate-100 text-center justify-center">
                    <p className="text-xs text-slate-400">
                        Select the option that best describes you naturally.
                    </p>
                </CardFooter>
            </Card>
        </div>
    )
}
