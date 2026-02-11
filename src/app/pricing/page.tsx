import Link from 'next/link'
import { Button } from '@/components/ui/button'
import Footer from '@/components/Footer'
import { CheckCircle2, ArrowRight } from 'lucide-react'

export default function PricingPage() {
    return (
        <main className="min-h-screen bg-slate-50 font-sans">
            {/* Simple Navbar */}
            <nav className="border-b border-slate-200 bg-white/70 backdrop-blur-md sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <Link href="/" className="font-bold text-xl text-slate-900">Nexutor<span className="text-blue-600">ai</span></Link>
                    <div className="flex gap-4">
                        <Link href="/login"><Button variant="ghost">Log in</Button></Link>
                        <Link href="/signup"><Button>Get Started</Button></Link>
                    </div>
                </div>
            </nav>

            <section className="py-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16 space-y-4">
                        <h1 className="text-4xl md:text-6xl font-bold text-slate-900">Simple, transparent pricing</h1>
                        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                            Invest in your future with plans designed to grow with you.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Free Tier */}
                        <div className="p-8 rounded-3xl border border-slate-200 bg-white hover:border-blue-200 transition-all shadow-sm">
                            <h3 className="font-bold text-xl mb-2 text-slate-900">Explorer</h3>
                            <div className="text-4xl font-bold mb-6 text-slate-900">$0<span className="text-base font-normal text-slate-500">/mo</span></div>
                            <p className="text-slate-600 mb-6 text-sm">Perfect for getting started and exploring options.</p>
                            <Button variant="outline" className="w-full mb-8">Get Started</Button>
                            <ul className="space-y-3 text-sm text-slate-600">
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-blue-600" /> Basic Career Assessment</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-blue-600" /> Limited AI Chat</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-blue-600" /> 2 Modules/Month</li>
                            </ul>
                        </div>

                        {/* Pro Tier */}
                        <div className="p-8 rounded-3xl border-2 border-blue-600 bg-blue-600 text-white relative shadow-2xl transform md:-translate-y-4">
                            <div className="absolute top-0 right-0 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-2xl">POPULAR</div>
                            <h3 className="font-bold text-xl mb-2">Pro</h3>
                            <div className="text-4xl font-bold mb-6">$12<span className="text-base font-normal text-blue-200">/mo</span></div>
                            <p className="text-blue-100 mb-6 text-sm">Everything you need to accelerate your growth.</p>
                            <Button className="w-full mb-8 bg-white text-blue-600 hover:bg-blue-50">Get Pro</Button>
                            <ul className="space-y-3 text-sm text-blue-100">
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-white" /> Advanced AI Career Coach</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-white" /> Unlimited Modules</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-white" /> Resume Builder</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-white" /> Priority Support</li>
                            </ul>
                        </div>

                        {/* Team/Enterprise */}
                        <div className="p-8 rounded-3xl border border-slate-200 bg-white hover:border-blue-200 transition-all shadow-sm">
                            <h3 className="font-bold text-xl mb-2 text-slate-900">Institution</h3>
                            <div className="text-4xl font-bold mb-6 text-slate-900">Custom</div>
                            <p className="text-slate-600 mb-6 text-sm">For schools, colleges, and educational institutes.</p>
                            <Button variant="outline" className="w-full mb-8">Contact Sales</Button>
                            <ul className="space-y-3 text-sm text-slate-600">
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-blue-600" /> Admin Dashboard</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-blue-600" /> Student Progress Tracking</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-blue-600" /> Bulk Licenses</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    )
}
