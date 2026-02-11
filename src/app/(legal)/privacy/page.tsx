import Link from 'next/link'
import Footer from '@/components/Footer'

export default function PrivacyPolicy() {
    return (
        <main className="min-h-screen bg-slate-50">
            <nav className="border-b border-slate-200 bg-white p-4">
                <div className="max-w-4xl mx-auto">
                    <Link href="/" className="font-bold text-slate-900">← Back to Home</Link>
                </div>
            </nav>
            <div className="max-w-3xl mx-auto py-16 px-6 prose prose-slate">
                <h1 className="text-3xl font-bold text-slate-900 mb-8">Privacy Policy</h1>
                <p className="text-slate-600 mb-4">Last updated: February 2026</p>
                <p>
                    At Nexutor, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclosure, and safeguard your information when you visit our website.
                </p>
                {/* Placeholder content */}
                <h3>1. Collection of Information</h3>
                <p>We collect information you provide directly to us...</p>
                <h3>2. Use of Information</h3>
                <p>We use the information we collect to provide, maintain, and improve our services...</p>
            </div>
            <Footer />
        </main>
    )
}
