'use client'

import { OnboardingData } from '@/types/onboarding'
import { Label } from '@/components/ui/label'
import { UploadCloud, FileText, CheckCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useState } from 'react'

interface StepProps {
    data: OnboardingData
    updateData: (updates: Partial<OnboardingData>) => void
}

export default function Step6Resume({ data, updateData }: StepProps) {
    const [isDragging, setIsDragging] = useState(false)
    const [fileName, setFileName] = useState<string | null>(null)

    // Mock Upload Logic
    const handleFile = (file: File) => {
        // In real app: Upload to Firebase Storage, get URL
        console.log('Uploading', file)

        // Simulate upload
        setFileName(file.name)
        // Save dummy URL
        updateData({ resumeUrl: `gs://${file.name}` })
    }

    return (
        <div className="space-y-8">
            <div className="text-center space-y-2 mb-8">
                <h2 className="text-2xl font-bold text-slate-900">Resume Analysis</h2>
                <p className="text-slate-500">
                    Upload your resume. Our AI will extract your skills and experience to build your profile faster.
                </p>
            </div>

            <div
                className={cn(
                    "max-w-xl mx-auto border-2 border-dashed rounded-3xl p-12 text-center transition-all cursor-pointer",
                    isDragging ? "border-blue-500 bg-blue-50" : "border-slate-200 hover:border-blue-300 hover:bg-slate-50"
                )}
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                    e.preventDefault()
                    setIsDragging(false)
                    if (e.dataTransfer.files?.[0]) handleFile(e.dataTransfer.files[0])
                }}
                onClick={() => document.getElementById('resume-upload')?.click()}
            >
                <div className="flex flex-col items-center gap-4">
                    <div className={cn(
                        "w-20 h-20 rounded-full flex items-center justify-center mb-4 transition-colors",
                        fileName ? "bg-green-100 text-green-600" : "bg-blue-100 text-blue-600"
                    )}>
                        {fileName ? <CheckCircle className="w-10 h-10" /> : <UploadCloud className="w-10 h-10" />}
                    </div>

                    {fileName ? (
                        <div>
                            <h3 className="text-lg font-bold text-slate-900">{fileName}</h3>
                            <p className="text-sm text-green-600 font-medium mt-1">Uploaded successfully!</p>
                            <p className="text-xs text-slate-400 mt-2">Click to replace</p>
                        </div>
                    ) : (
                        <div>
                            <h3 className="text-lg font-bold text-slate-900">Click to upload or drag and drop</h3>
                            <p className="text-sm text-slate-500 mt-1">PDF, DOCX up to 10MB</p>
                        </div>
                    )}
                </div>

                <input
                    id="resume-upload"
                    type="file"
                    accept=".pdf,.docx"
                    className="hidden"
                    onChange={(e) => {
                        if (e.target.files?.[0]) handleFile(e.target.files[0])
                    }}
                />
            </div>

            <div className="text-center">
                <p className="text-sm text-slate-400">
                    Optional. You can skip this step if you don't have a resume yet.
                </p>
            </div>
        </div>
    )
}
