'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import Footer from '@/components/Footer'
import ScrollAnimation from '@/components/ScrollAnimation'
import AnalyticsDemo from '@/components/AnalyticsDemo'
import NexutorAnimation from '@/components/NexutorAnimation'
import AnalyticsAnimation from '@/components/AnalyticsAnimation'
import ReviewCarousel from '@/components/ReviewCarousel'
import PricingSection from '@/components/landing/PricingSection'
import { Badge } from '@/components/ui/badge'

import {
  Sparkles,
  ArrowRight,
  Brain,
  Target,
  TrendingUp,
  Users,
  CheckCircle2,
  Check,
  Star,
  Zap,
  MessageCircle,
  BarChart,
  Map,
  Shield,
  Layers,
  Play
} from 'lucide-react'

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-slate-50 selection:bg-blue-100 selection:text-blue-900 overflow-hidden">
      {/* Navbar - Glassmorphic */}
      <nav className="fixed top-0 w-full z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto bg-white/70 backdrop-blur-xl border border-white/20 rounded-2xl shadow-sm px-6 py-3 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative w-8 h-8">
              <Image
                src="/logo/Nexutor_icon.png"
                alt="Nexutor Logo"
                fill
                className="object-contain"
              />
            </div>
            <div className="text-2xl font-bold tracking-tight">
              <span className="text-slate-900">Nexutor</span>
              <span className="text-blue-600">Ai</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <Link href="#features" className="hover:text-blue-600 transition-colors">Features</Link>
            <Link href="#how-it-works" className="hover:text-blue-600 transition-colors">How it works</Link>
            <Link href="#pricing" className="hover:text-blue-600 transition-colors">Pricing</Link>
            <Link href="#" className="hover:text-blue-600 transition-colors">About</Link>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/login" className="hidden sm:block text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
              Log in
            </Link>
            <Link href="/signup">
              <Button size="sm" className="bg-slate-900 text-white hover:bg-slate-800 rounded-lg shadow-lg shadow-slate-900/10">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section - Fuller & Dynamic */}
      <section className="relative min-h-screen flex items-center pt-20 pb-20 px-6 overflow-hidden">
        {/* Dynamic Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-blue-50 via-transparent to-transparent -z-10" />
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-blue-400/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 animate-pulse duration-3000" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-400/20 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/4" />

        <div className="max-w-[1600px] mx-auto grid lg:grid-cols-[40%_60%] gap-12 items-center relative z-10 w-full">
          <ScrollAnimation className="space-y-8 text-center lg:text-left">
            <Badge variant="outline" className="bg-blue-50/50 backdrop-blur-sm border-blue-200 text-blue-700 py-1.5 px-4 rounded-full text-sm font-medium animate-in fade-in slide-in-from-top-4 duration-700">
              ✨ Redefining Career Guidance for 2026
            </Badge>

            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.1]">
              Your Future, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Powered by AI</span>
            </h1>

            <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Stop guessing. Start planning. Nexutor analyzes your unique profile to build a personalized roadmap to your dream career.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Link href="/signup">
                <Button size="lg" className="bg-blue-600 text-white hover:bg-blue-700 text-lg px-8 py-6 h-auto rounded-xl shadow-xl shadow-blue-500/20 w-full sm:w-auto transition-transform hover:scale-105">
                  Start Your Journey
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-slate-200 bg-white/50 backdrop-blur-sm hover:bg-white text-slate-700 text-lg px-8 py-6 h-auto rounded-xl w-full sm:w-auto">
                <Play className="mr-2 h-5 w-5 fill-slate-700" />
                Watch Demo
              </Button>
            </div>

            <div className="pt-8 flex items-center justify-center lg:justify-start gap-8 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
              {/* Trust Badges / Social Proof */}
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200" />
                ))}
              </div>
              <div className="text-sm font-medium text-slate-500">
                Trusted by <span className="text-slate-900 font-bold">10,000+</span> students
              </div>
            </div>
          </ScrollAnimation>

          {/* Analytics Demo Card */}
          <ScrollAnimation delay={200} className="relative lg:block hidden">
            <AnalyticsDemo />
          </ScrollAnimation>
        </div>
      </section>

      {/* Video / Product Experience Section */}

      {/* Video / Product Experience Section */}

      {/* 4-Step Process */}
      <section className="w-full">
        <ScrollAnimation className="w-full">
          {/* Animation Component */}
          <div className="bg-slate-950">
            <NexutorAnimation />
          </div>
        </ScrollAnimation>
      </section>

      {/* Features Grid - Glassmorphic & Dark */}
      <section id="features" className="py-32 px-6 bg-slate-900 text-white relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-violet-600/20 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <ScrollAnimation className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Everything you need to <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">succeed in your career</span>
            </h2>
            <p className="text-lg text-slate-400">
              Powerful tools designed to give you the competitive edge in a rapidly evolving job market.
            </p>
          </ScrollAnimation>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: MessageCircle,
                title: 'AI Career Coach',
                desc: 'A smart assistant that understands your profile and provides personalized, contextual advice.',
                bg: 'bg-blue-500',
                gradient: 'from-blue-500/20 to-blue-500/5'
              },
              {
                icon: Layers,
                title: 'Guided Modules',
                desc: 'Interactive learning paths tailored for interviews, aptitude, and skill development.',
                bg: 'bg-indigo-500',
                gradient: 'from-indigo-500/20 to-indigo-500/5'
              },
              {
                icon: Map,
                title: 'Opportunity Radar',
                desc: 'Curated list of scholarships, entrance exams, and internships matching your unique profile.',
                bg: 'bg-violet-500',
                gradient: 'from-violet-500/20 to-violet-500/5'
              },
              {
                icon: BarChart,
                title: 'Skill Analytics',
                desc: 'Visual representation of your progress and core strengths extracted from your interactions.',
                bg: 'bg-emerald-500',
                gradient: 'from-emerald-500/20 to-emerald-500/5'
              },
              {
                icon: Zap,
                title: 'Smart Snippets',
                desc: 'Save critical parts of your AI conversations with personalized notes for quick reference.',
                bg: 'bg-amber-500',
                gradient: 'from-amber-500/20 to-amber-500/5'
              },
              {
                icon: Users,
                title: 'Dynamic Profile',
                desc: 'A bulletproof, editable profile that evolves with you and serves as your comprehensive career resume.',
                bg: 'bg-rose-500',
                gradient: 'from-rose-500/20 to-rose-500/5'
              }
            ].map((feature, i) => (
              <ScrollAnimation key={i} delay={i * 100} className="relative group">
                <div className={`absolute inset-0 bg-gradient-to-b ${feature.gradient} rounded-[32px] opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative p-8 rounded-[32px] border border-white/5 bg-white/5 backdrop-blur-sm hover:border-white/10 transition-all duration-300 h-full">
                  <div className={`w-14 h-14 rounded-2xl ${feature.bg} flex items-center justify-center mb-6 shadow-lg shadow-black/20 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Analytics Preview Section */}
      <section className="py-32 px-6 bg-gradient-to-b from-slate-50 to-white">
        <ScrollAnimation className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8 lg:pr-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-50 to-violet-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wide shadow-sm">
                <Brain className="h-4 w-4" />
                AI-Powered Workflow
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
                Experience your future
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600">workspace</span>
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
                Interact with your personal AI Coach, follow a dynamic career roadmap, and unlock exclusive opportunities tailored to your profile.
              </p>

              <ul className="space-y-4 pt-4">
                {[
                  'Instant career guidance via AI Chat',
                  'Personalized step-by-step roadmaps',
                  'Real-time opportunity matching',
                  'Skill development tracking'
                ].map((item, i) => (
                  <ScrollAnimation key={i} delay={i * 100} className="flex items-center gap-4 text-slate-700 font-medium">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-100 to-violet-100 flex items-center justify-center shadow-sm">
                      <Check className="h-4 w-4 text-blue-600" />
                    </div>
                    {item}
                  </ScrollAnimation>
                ))}
              </ul>

              <Link href="/signup">
                <Button size="lg" className="mt-6 bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:from-blue-700 hover:to-violet-700 px-8 py-6 h-auto rounded-xl shadow-xl shadow-blue-500/20 transition-all hover:scale-105">
                  Explore Dashboard
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>

            {/* Insight Visuals - Animated Analytics */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/10 to-violet-600/10 rounded-3xl blur-2xl" />
              <div className="relative">
                <AnalyticsAnimation />
              </div>
            </div>
          </div>
        </ScrollAnimation>
      </section>

      {/* Testimonials Removed as per request */}

      {/* CTA Section - Side-by-Side Layout */}
      <section className="py-24 px-6 bg-slate-900 overflow-hidden relative">
        {/* Background Effects */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-violet-600/20 rounded-full blur-[120px]" />
        </div>

        <ScrollAnimation className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Card 1: Main CTA */}
            <div className="relative rounded-[40px] bg-white/5 backdrop-blur-sm overflow-hidden px-10 py-20 text-left shadow-2xl flex flex-col justify-between h-full border border-white/10 hover:border-white/20 transition-colors">

              <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 opacity-50" />

              <div className="relative z-10 space-y-6">
                <Badge className="bg-blue-500/10 text-blue-300 border border-blue-500/20 px-3 py-1 backdrop-blur-sm">First Module Free</Badge>
                <h2 className="text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
                  Uncover Your<br />True Potential.
                </h2>
                <p className="text-lg text-slate-400 max-w-md">
                  Take our advanced psychometric test to unlock your personalized career roadmap.
                </p>
              </div>

              <div className="relative z-10 pt-10">
                <Link href="/signup">
                  <Button size="lg" className="w-full sm:w-auto bg-blue-600 text-white hover:bg-blue-700 text-lg font-bold px-8 py-6 h-auto rounded-xl shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.02]">
                    Start Psychometric Test
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <p className="text-xs text-slate-500 mt-4 font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-500" /> Free for Students · Instant Results
                </p>
              </div>
            </div>

            {/* Card 2: AI Coach Feature */}
            <div className="relative rounded-[40px] bg-white/5 backdrop-blur-sm overflow-hidden px-8 py-12 text-left shadow-2xl flex flex-col justify-between h-full min-h-[400px] group border border-white/10 hover:border-white/20 transition-colors">

              <div className="absolute bottom-0 left-0 w-64 h-64 bg-violet-600/20 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 opacity-50" />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-bold uppercase tracking-wide mb-6">
                  <Sparkles className="w-3 h-3 fill-current" />
                  Premium Feature
                </div>

                <h3 className="text-3xl font-bold text-white mb-4">
                  24/7 AI Career Coach
                </h3>
                <p className="text-slate-400 text-lg leading-relaxed mb-8">
                  Stuck? Confused? Talk to our advanced AI counselor anytime. Get instant, personalized guidance for every doubt.
                </p>

                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-3 bg-white/5 rounded-xl border border-white/5 backdrop-blur-sm">
                    <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-300">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-white font-medium text-sm">Instant answers</div>
                      <div className="text-indigo-400 text-xs">No appointment needed</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-3 bg-white/5 rounded-xl border border-white/5 backdrop-blur-sm">
                    <div className="w-10 h-10 rounded-full bg-pink-500/20 flex items-center justify-center text-pink-300">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-white font-medium text-sm">Personalized to YOU</div>
                      <div className="text-pink-400 text-xs">Learns from your profile</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 pt-8 mt-auto">
                <Button variant="outline" className="w-full bg-white/10 border-indigo-500/30 text-white hover:bg-white/20 hover:text-white h-12 rounded-xl backdrop-blur-sm transition-all">
                  Try Demo Chat <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </ScrollAnimation>
      </section>

      {/* Pricing Section */}
      <PricingSection />

      {/* Reviews Section */}
      <ReviewCarousel />

      {/* Footer */}
      <Footer />
    </main>
  )
}
