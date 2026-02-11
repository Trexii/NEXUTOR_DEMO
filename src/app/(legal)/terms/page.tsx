import Link from 'next/link'
import Footer from '@/components/Footer'

export default function TermsOfService() {
    return (
        <main className="min-h-screen bg-slate-50">
            <nav className="border-b border-slate-200 bg-white p-4">
                <div className="max-w-4xl mx-auto">
                    <Link href="/" className="font-bold text-slate-900">← Back to Home</Link>
                </div>
            </nav>
            <div className="max-w-3xl mx-auto py-16 px-6 prose prose-slate">
                <h1 className="text-3xl font-bold text-slate-900 mb-8">Terms of Service</h1>
                <p className="text-slate-600 mb-4">Last updated: February 2026</p>
                <p>
                    Please read these Terms of Service carefully before using our website operated by Nexutor.
                </p>
                {/* Placeholder content */}
                <h3>1. Acceptance of Terms</h3>
                <p>By accessing or using our service, you agree to be bound by these Terms...</p>
            </div>
            <Footer />
        </main>
    )
}
