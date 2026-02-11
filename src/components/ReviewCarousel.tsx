'use client'

import React from 'react'
import { Star, Quote } from 'lucide-react'

// Fake reviews data
const reviews = [
    {
        name: "Aarav Sharma",
        role: "Computer Science Student",
        text: "Nexutor's roadmap generator saved me months of confusion. I visualized my path to becoming a full-stack dev and now I'm on track!",
        rating: 5,
        initials: "AS"
    },
    {
        name: "Priya Patel",
        role: "Class 12 Student",
        text: "The psychometric test was creepily accurate! It suggested careers I hadn't even considered but fit my personality perfectly.",
        rating: 5,
        initials: "PP"
    },
    {
        name: "Vikram Singh",
        role: "Data Science Aspirant",
        text: "The AI Coach is better than my college counselor. It answers my doubts instantly and actually gives practical advice.",
        rating: 4,
        initials: "VS"
    },
    {
        name: "Neha Gupta",
        role: "Engineering Student",
        text: "I love the scholarship finder. Found 3 grants I was eligible for that I would have never found on my own.",
        rating: 5,
        initials: "NG"
    },
    {
        name: "Rohan Das",
        role: "IIT Bombay Student",
        text: "Nexutor uncovered my hidden strength in analytical thinking. I'm now excelling in Data Science thanks to their roadmap.",
        rating: 5,
        initials: "RD"
    }
]

export default function ReviewCarousel() {
    return (
        <div className="w-full py-20 bg-slate-50 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
                <h2 className="text-3xl font-bold text-slate-900">What students are saying</h2>
                <p className="text-slate-500 mt-2">Join thousands of students shaping their future with Nexutor AI</p>
            </div>

            <div className="relative flex overflow-hidden">
                {/* Gradients for smooth fade edges */}
                <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-50 to-transparent z-10" />
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-50 to-transparent z-10" />

                {/* Marquee Animation */}
                {/* Marquee Animation */}
                <div className="flex w-full overflow-hidden select-none mask-linear-fade">
                    <div className="flex animate-marquee whitespace-nowrap gap-6 py-4 pr-6 flex-shrink-0 items-stretch">
                        {[...reviews, ...reviews, ...reviews, ...reviews].map((review, i) => (
                            <div
                                key={i}
                                className="w-[350px] bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex-shrink-0 whitespace-normal hover:shadow-md transition-all flex flex-col h-full"
                            >
                                <div className="flex gap-1 mb-4">
                                    {[...Array(5)].map((_, r) => (
                                        <Star
                                            key={r}
                                            className={`w-4 h-4 ${r < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-slate-200'}`}
                                        />
                                    ))}
                                </div>

                                <Quote className="w-8 h-8 text-blue-100 mb-2 rotate-180" />
                                <p className="text-slate-600 text-sm leading-relaxed flex-1">
                                    "{review.text}"
                                </p>

                                <div className="flex items-center gap-3 mt-6 pt-4 border-t border-slate-50">
                                    <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 font-bold flex items-center justify-center text-sm">
                                        {review.initials}
                                    </div>
                                    <div>
                                        <div className="font-bold text-slate-900 text-sm">{review.name}</div>
                                        <div className="text-xs text-slate-400 font-medium">{review.role}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex animate-marquee whitespace-nowrap gap-6 py-4 pr-6 flex-shrink-0 items-stretch">
                        {[...reviews, ...reviews, ...reviews, ...reviews].map((review, i) => (
                            <div
                                key={i}
                                className="w-[350px] bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex-shrink-0 whitespace-normal hover:shadow-md transition-all flex flex-col h-full"
                            >
                                <div className="flex gap-1 mb-4">
                                    {[...Array(5)].map((_, r) => (
                                        <Star
                                            key={r}
                                            className={`w-4 h-4 ${r < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-slate-200'}`}
                                        />
                                    ))}
                                </div>

                                <Quote className="w-8 h-8 text-blue-100 mb-2 rotate-180" />
                                <p className="text-slate-600 text-sm leading-relaxed flex-1">
                                    "{review.text}"
                                </p>

                                <div className="flex items-center gap-3 mt-6 pt-4 border-t border-slate-50">
                                    <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 font-bold flex items-center justify-center text-sm">
                                        {review.initials}
                                    </div>
                                    <div>
                                        <div className="font-bold text-slate-900 text-sm">{review.name}</div>
                                        <div className="text-xs text-slate-400 font-medium">{review.role}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
