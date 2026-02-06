import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Sparkles,
  ArrowRight,
  Brain,
  Target,
  TrendingUp,
  Users,
  CheckCircle2,
  Star,
  Zap,
  MessageCircle,
  BarChart,
  Map,
  Shield,
  Layers
} from 'lucide-react'

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-700">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight">
            <div className="bg-blue-600 p-1.5 rounded-lg shadow-sm shadow-blue-200">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="text-slate-900">
              Nexutor<span className="text-blue-600">ai</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <Link href="#how-it-works" className="hover:text-blue-600 transition-colors">How it works</Link>
            <Link href="#features" className="hover:text-blue-600 transition-colors">Features</Link>
            <Link href="#pricing" className="hover:text-blue-600 transition-colors">Pricing</Link>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" className="text-slate-600 hover:text-blue-600 hover:bg-blue-50">
                Login
              </Button>
            </Link>
            <Link href="/signup">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-100 px-5">
                Sign Up
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Subtle Background elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-40">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100 rounded-full blur-[120px]" />
          <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-indigo-50 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto text-center space-y-8 relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold tracking-wide uppercase">
            <Sparkles className="h-3 w-3" />
            AI-Powered Career Evolution
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900">
            Design Your Future with<br />
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Precision Intelligence
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            The most advanced AI career guidance platform. We help you decode your potential, 
            chart personalized roadmaps, and land your dream role.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Link href="/signup">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white shadow-xl shadow-blue-100 text-base px-8 py-6 h-auto transition-transform hover:scale-[1.02]">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button
              variant="outline"
              size="lg"
              className="text-base px-8 py-6 h-auto border-slate-200 text-slate-700 hover:bg-slate-50 transition-transform hover:scale-[1.02]"
            >
              How it works
            </Button>
          </div>

          {/* Social Proof */}
          <div className="pt-12 flex flex-wrap gap-8 justify-center items-center opacity-70 grayscale transition-all hover:grayscale-0">
            <div className="flex items-center gap-2 font-semibold text-slate-400">
              <Users className="h-5 w-5" />
              <span>10k+ Students</span>
            </div>
            <div className="w-px h-4 bg-slate-200 hidden sm:block" />
            <div className="flex items-center gap-2 font-semibold text-slate-400">
              <Shield className="h-5 w-5" />
              <span>Goa Recognized</span>
            </div>
            <div className="w-px h-4 bg-slate-200 hidden sm:block" />
            <div className="flex items-center gap-2 font-semibold text-slate-400">
              <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
              <span>4.9/5 Rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Process */}
      <section id="how-it-works" className="py-24 px-6 bg-slate-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Your path to clarity in 4 steps
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              A scientific approach to career guidance, enhanced by Google Gemini AI.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                num: '01',
                icon: CheckCircle2,
                title: 'AI Assessment',
                desc: 'Deep dive into your interests, skills, and subconscious preferences.',
                color: 'bg-blue-50 text-blue-600'
              },
              {
                num: '02',
                icon: Brain,
                title: 'Resume Intel',
                desc: 'Upload your resume for AI-powered skill extraction and profile matching.',
                color: 'bg-indigo-50 text-indigo-600'
              },
              {
                num: '03',
                icon: Target,
                title: 'Smart Roadmap',
                desc: 'Get a tailored action plan with specific modules and milestones.',
                color: 'bg-violet-50 text-violet-600'
              },
              {
                num: '04',
                icon: TrendingUp,
                title: 'Live Guidance',
                desc: 'Interact with your AI Career Coach 24/7 to refine your journey.',
                color: 'bg-emerald-50 text-emerald-600'
              },
            ].map((step, i) => (
              <div key={i} className="group p-8 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300">
                <div className={`w-12 h-12 rounded-2xl ${step.color} flex items-center justify-center mb-6 font-bold text-lg group-hover:scale-110 transition-transform`}>
                  {step.num}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-4 text-left">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                Advanced features for<br />
                the modern student
              </h2>
              <p className="text-lg text-slate-600 max-w-xl">
                We combine RAG technology with real-world data to provide the most accurate guidance possible.
              </p>
            </div>
            <Link href="/signup">
              <Button variant="outline" className="border-slate-200 hover:bg-slate-50">
                View all features
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: MessageCircle,
                title: 'AI Career Coach',
                desc: 'A Gemini-powered chatbot that remembers your profile and provides contextual advice.',
                bg: 'bg-blue-600'
              },
              {
                icon: Layers,
                title: 'Guided Modules',
                desc: 'Interactive learning paths for interviews, aptitude, and skill development.',
                bg: 'bg-slate-900'
              },
              {
                icon: Map,
                title: 'Opportunity Radar',
                desc: 'Curated list of scholarships, entrance exams, and internships matching your profile.',
                bg: 'bg-indigo-600'
              },
              {
                icon: BarChart,
                title: 'Skill Analytics',
                desc: 'Visual representation of your progress and core strengths extracted from chats.',
                bg: 'bg-slate-900'
              },
              {
                icon: Zap,
                title: 'Smart Snippets',
                desc: 'Save critical parts of your AI conversations with personalized notes.',
                bg: 'bg-blue-600'
              },
              {
                icon: Users,
                title: 'Dynamic Profile',
                desc: 'A bulletproof, editable profile that serves as your career resume.',
                bg: 'bg-indigo-600'
              }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-3xl border border-slate-100 bg-white hover:border-blue-100 hover:bg-blue-50/20 transition-all group">
                <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-6 shadow-lg shadow-blue-100 group-hover:-translate-y-1 transition-transform`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6 bg-slate-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Simple, transparent pricing</h2>
            <p className="text-lg text-slate-600">Choose the plan that fits your career stage.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: 'Free',
                price: '0',
                desc: 'Basic exploration for everyone.',
                features: ['AI Assessment', '1st Module Access', 'Basic Profile', 'Instructional Tour'],
                button: 'Start Free',
                popular: false
              },
              {
                name: 'Basic',
                price: '99',
                desc: 'Perfect for regular career tracking.',
                features: ['All Guided Modules', '5 AI Coach sessions/week', 'Scholarship Database', 'Internship Listings'],
                button: 'Go Pro',
                popular: true
              },
              {
                name: 'Advanced',
                price: '499',
                desc: 'The ultimate career accelerator.',
                features: ['Unlimited AI Coaching', 'Personalized Resume Reader', 'AI Help in Education', 'Priority Access'],
                button: 'Get Advanced',
                popular: false
              }
            ].map((plan, i) => (
              <div key={i} className={`relative p-8 rounded-3xl border transition-all ${plan.popular ? 'bg-white border-blue-200 shadow-xl scale-105 z-10' : 'bg-white/50 border-slate-100 shadow-sm hover:bg-white hover:shadow-md'}`}>
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-slate-900">₹{plan.price}</span>
                    <span className="text-slate-500 text-sm">/month</span>
                  </div>
                  <p className="text-slate-500 text-sm mt-2">{plan.desc}</p>
                </div>
                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, f) => (
                    <div key={f} className="flex items-center gap-3 text-sm text-slate-600">
                      <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                <Link href="/signup">
                  <Button className={`w-full py-6 h-auto rounded-2xl text-base ${plan.popular ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-900'}`}>
                    {plan.button}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Aryan Sawant',
                role: 'Director, Nexutorai',
                quote: "We built Nexutor to bridge the gap between education and employment using pure AI guidance.",
              },
              {
                name: 'Rahul Kulkarni',
                role: 'Director, Nexutorai',
                quote: "Our modules are designed to extract your core strengths that standard tests often miss.",
              },
              {
                name: 'Yash Raikar',
                role: 'Director, Nexutorai',
                quote: "The profile analytics give you a real-time view of your market readiness and skill growth.",
              }
            ].map((t, i) => (
              <div key={i} className="p-8 rounded-3xl border border-slate-100 bg-white shadow-sm">
                <div className="flex gap-1 mb-4 text-yellow-400">
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                </div>
                <p className="text-slate-600 italic mb-6">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-400 text-xs">
                    {t.name[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{t.name}</h4>
                    <p className="text-slate-500 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-blue-600 relative overflow-hidden">
        {/* Abstract patterns */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-500/20 -skew-x-12 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-1/4 h-full bg-blue-700/20 skew-x-12 -translate-x-1/2" />
        
        <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Ready to secure your future?
          </h2>
          <p className="text-lg text-blue-100 max-w-xl mx-auto">
            Join thousands of students and start your AI-powered career journey today.
          </p>
          <Link href="/signup">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 text-lg px-10 py-7 h-auto rounded-full shadow-2xl transition-transform hover:scale-105">
              Start Free Today
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <span className="text-slate-900">Nexutorai</span>
            </Link>
            
            <div className="flex flex-wrap justify-center gap-8 text-sm font-medium text-slate-500">
              <Link href="#" className="hover:text-blue-600">Privacy Policy</Link>
              <Link href="#" className="hover:text-blue-600">Terms of Service</Link>
              <Link href="#" className="hover:text-blue-600">Cookie Policy</Link>
              <Link href="#" className="hover:text-blue-600">Contact Us</Link>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-100 text-center">
            <p className="text-sm text-slate-400">
              © 2026 Nexutorai. Built by <span className="text-slate-600 font-medium">Aryan Sawant, Rahul Kulkarni, Yash Raikar</span>. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}
