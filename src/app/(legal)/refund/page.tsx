import Link from 'next/link'
import Footer from '@/components/Footer'

export default function RefundPolicy() {
    return (
        <main className="min-h-screen bg-slate-50">
            <nav className="border-b border-slate-200 bg-white p-4">
                <div className="max-w-4xl mx-auto">
                    <Link href="/" className="font-bold text-slate-900">← Back to Home</Link>
                </div>
            </nav>
            <div className="max-w-3xl mx-auto py-16 px-6 prose prose-slate">
                <h1 className="text-3xl font-bold text-slate-900 mb-8">Refund Policy</h1>
                <p className="text-slate-600 mb-4">Last updated: February 2026</p>
                <p>
                    We want you to be satisfied with our products. If you are not satisfied, we offer refunds under certain conditions.
                </p>
                {/* Placeholder content */}
                <h3>1. Eligibility</h3>
                <p>Refunds are available within 14 days of purchase...</p>
            </div>
            <Footer />
        </main>
    )
}
