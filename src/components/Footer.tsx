import Link from 'next/link'
import Image from 'next/image'
import { Sparkles, Twitter, Linkedin, Instagram, Facebook, Brain, Mail, MapPin, Phone } from 'lucide-react'

export default function Footer() {
    return (
        <footer className="relative bg-slate-950 text-slate-300 overflow-hidden border-t border-slate-800/50">
            {/* Animated Background Elements - Made subtler */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-900/5 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-900/5 rounded-full blur-3xl" />
            </div>

            <div className="relative max-w-7xl mx-auto px-6 pt-12 pb-6">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-8">
                    {/* Brand Column */}
                    <div className="lg:col-span-4 space-y-4">
                        <Link href="/" className="inline-flex items-center gap-2 group">
                            <div className="relative w-8 h-8 group-hover:scale-105 transition-transform">
                                <Image
                                    src="/logo/Nexutor_icon.png"
                                    alt="Nexutor Logo"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <div className="text-xl font-bold">
                                <span className="text-white">Nexutor</span>
                                <span className="text-blue-500">AI</span>
                            </div>
                        </Link>
                        <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
                            Empowering students to make informed career decisions with AI-powered guidance and personalized roadmaps.
                        </p>

                        {/* Contact Info */}
                        <div className="space-y-2 text-sm">
                            <div className="flex items-center gap-3 text-slate-400 hover:text-blue-400 transition-colors cursor-pointer">
                                <Mail className="w-4 h-4" />
                                <span>support@nexutor.ai</span>
                            </div>
                            <div className="flex items-center gap-3 text-slate-400">
                                <MapPin className="w-4 h-4" />
                                <span>Serving students across India</span>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="flex items-center gap-3 pt-2">
                            <Link href="#" className="p-2 rounded-lg bg-slate-900 text-slate-400 hover:bg-blue-600 hover:text-white transition-all hover:scale-110 border border-slate-800">
                                <Twitter className="h-3.5 w-3.5" />
                            </Link>
                            <Link href="#" className="p-2 rounded-lg bg-slate-900 text-slate-400 hover:bg-blue-600 hover:text-white transition-all hover:scale-110 border border-slate-800">
                                <Linkedin className="h-3.5 w-3.5" />
                            </Link>
                            <Link href="#" className="p-2 rounded-lg bg-slate-900 text-slate-400 hover:bg-pink-600 hover:text-white transition-all hover:scale-110 border border-slate-800">
                                <Instagram className="h-3.5 w-3.5" />
                            </Link>
                            <Link href="#" className="p-2 rounded-lg bg-slate-900 text-slate-400 hover:bg-blue-700 hover:text-white transition-all hover:scale-110 border border-slate-800">
                                <Facebook className="h-3.5 w-3.5" />
                            </Link>
                        </div>
                    </div>

                    {/* Links Columns */}
                    <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8 pt-2">
                        {/* Platform */}
                        <div className="flex flex-col gap-3">
                            <h3 className="font-bold text-white text-xs uppercase tracking-wider mb-1">Platform</h3>
                            <Link href="#features" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">Features</Link>
                            <Link href="#how-it-works" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">How it works</Link>
                            <Link href="/#pricing" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">Pricing</Link>
                            <Link href="#" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">Testimonials</Link>
                            <Link href="#" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">Roadmap</Link>
                        </div>

                        {/* Support */}
                        <div className="flex flex-col gap-3">
                            <h3 className="font-bold text-white text-xs uppercase tracking-wider mb-1">Support</h3>
                            <Link href="#" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">Help Center</Link>
                            <Link href="#" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">Career Guide</Link>
                            <Link href="#" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">Community</Link>
                            <Link href="#" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">Contact Us</Link>
                            <Link href="#" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">FAQs</Link>
                        </div>

                        {/* Legal */}
                        <div className="flex flex-col gap-3">
                            <h3 className="font-bold text-white text-xs uppercase tracking-wider mb-1">Legal</h3>
                            <Link href="/privacy" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">Privacy Policy</Link>
                            <Link href="/terms" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">Terms of Service</Link>
                            <Link href="/refund" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">Refund Policy</Link>
                            <Link href="/cookie" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">Cookie Policy</Link>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-6 border-t border-slate-800/50 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-slate-500">
                        © 2026 <span className="text-slate-300 font-medium">NexutorAI</span>. All rights reserved.
                    </p>
                    <div className="flex items-center gap-2 text-xs text-slate-600">
                        <span>Made with</span>
                        <Sparkles className="w-3 h-3 text-blue-500" />
                        <span>for students worldwide</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}
