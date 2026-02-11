'use client'

import React from 'react'
import { Check, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { PLANS, PlanType } from '@/lib/subscription'
import Link from 'next/link'

export default function PricingSection() {
    const planOrder: PlanType[] = ['free', 'basic', 'advance']

    return (
        <section id="pricing" className="py-24 px-6 bg-slate-50 relative overflow-hidden">
            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <Badge variant="outline" className="border-blue-200 bg-blue-50 text-blue-700 px-3 py-1">
                        Simple Pricing
                    </Badge>
                    <h2 className="text-4xl font-bold text-slate-900">
                        Invest in your future
                    </h2>
                    <p className="text-lg text-slate-600">
                        Choose the plan that fits your career goals. Cancel anytime.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {planOrder.map((planId) => {
                        const plan = PLANS[planId]
                        const isPopular = planId === 'basic'

                        return (
                            <div
                                key={planId}
                                className={`relative rounded-3xl p-8 flex flex-col h-full bg-white border transition-all duration-300 ${isPopular
                                        ? 'border-blue-500 shadow-2xl scale-105 z-10'
                                        : 'border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1'
                                    }`}
                            >
                                {isPopular && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                                        Most Popular
                                    </div>
                                )}

                                <div className="mb-8">
                                    <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                                    <div className="mt-4 flex items-baseline text-slate-900">
                                        <span className="text-4xl font-extrabold tracking-tight">₹{plan.price}</span>
                                        <span className="ml-1 text-xl font-semibold text-slate-500">/mo</span>
                                    </div>
                                    <p className="mt-2 text-sm text-slate-500">
                                        {planId === 'free' ? 'Forever free for students' : 'Billed monthly'}
                                    </p>
                                </div>

                                <ul className="space-y-4 mb-8 flex-1">
                                    <li className="flex items-start">
                                        <Check className="h-5 w-5 text-blue-500 shrink-0 mr-3" />
                                        <span className="text-slate-600 text-sm">
                                            {plan.features.councilorSessionsPerWeek === -1
                                                ? 'Unlimited AI Coach sessions'
                                                : `${plan.features.councilorSessionsPerWeek} AI Coach sessions/week`}
                                        </span>
                                    </li>
                                    <li className="flex items-start">
                                        <Check className="h-5 w-5 text-blue-500 shrink-0 mr-3" />
                                        <span className="text-slate-600 text-sm">
                                            {plan.features.modulesPerDay} Modules per day
                                        </span>
                                    </li>
                                    <li className="flex items-start">
                                        <Check className="h-5 w-5 text-blue-500 shrink-0 mr-3" />
                                        <span className="text-slate-600 text-sm">
                                            Psychometric Assessment
                                        </span>
                                    </li>

                                    {/* Education Access */}
                                    <li className="flex items-start">
                                        {plan.features.accessEducation ? (
                                            <Check className="h-5 w-5 text-blue-500 shrink-0 mr-3" />
                                        ) : (
                                            <X className="h-5 w-5 text-slate-300 shrink-0 mr-3" />
                                        )}
                                        <span className={`text-sm ${plan.features.accessEducation ? 'text-slate-600' : 'text-slate-400'}`}>
                                            Scholarships & Entrance Exams
                                        </span>
                                    </li>

                                    {/* Opportunities Access */}
                                    <li className="flex items-start">
                                        {plan.features.accessOpportunities ? (
                                            <Check className="h-5 w-5 text-blue-500 shrink-0 mr-3" />
                                        ) : (
                                            <X className="h-5 w-5 text-slate-300 shrink-0 mr-3" />
                                        )}
                                        <span className={`text-sm ${plan.features.accessOpportunities ? 'text-slate-600' : 'text-slate-400'}`}>
                                            Internships & Jobs
                                        </span>
                                    </li>

                                    {/* AI Help */}
                                    <li className="flex items-start">
                                        {plan.features.aiHelpEnabled ? (
                                            <Check className="h-5 w-5 text-blue-500 shrink-0 mr-3" />
                                        ) : (
                                            <X className="h-5 w-5 text-slate-300 shrink-0 mr-3" />
                                        )}
                                        <span className={`text-sm ${plan.features.aiHelpEnabled ? 'text-slate-600' : 'text-slate-400'}`}>
                                            Advanced AI Recommendations
                                        </span>
                                    </li>
                                </ul>

                                <Link href={planId === 'free' ? '/signup' : '/signup?plan=' + planId}>
                                    <Button
                                        variant={isPopular ? 'default' : 'outline'}
                                        className={`w-full py-6 rounded-xl font-bold text-lg ${isPopular
                                                ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200'
                                                : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                                            }`}
                                    >
                                        {planId === 'free' ? 'Get Started Free' : 'Choose ' + plan.name}
                                    </Button>
                                </Link>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
