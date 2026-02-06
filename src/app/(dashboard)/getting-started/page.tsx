'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowRight, 
  ArrowLeft, 
  GraduationCap, 
  School, 
  Upload,
  CheckCircle2,
  Check
} from 'lucide-react'
import { cn } from '@/lib/utils'

export default function GettingStartedPage() {
  const [step, setStep] = useState(1)
  const [userType, setUserType] = useState<'school' | 'college' | null>(null)
  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    institutionName: '',
    currentYear: '',
    username: '',
    answers: {} as Record<number, string>
  })
  const router = useRouter()

  const nextStep = () => setStep(prev => prev + 1)
  const prevStep = () => setStep(prev => prev - 1)

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleAnswerSelect = (questionIndex: number, answer: string) => {
    setFormData(prev => ({
      ...prev,
      answers: { ...prev.answers, [questionIndex]: answer }
    }))
  }

  const psychometricQuestions = [
    { 
      q: "When solving a complex problem, I prefer to:", 
      options: [
        "Work alone and analyze deeply", 
        "Collaborate with a team", 
        "Look for existing solutions", 
        "Try new, creative approaches"
      ] 
    },
    { 
      q: "In a working environment, I value:", 
      options: [
        "Financial stability", 
        "Creative freedom", 
        "Social impact", 
        "Constant learning"
      ] 
    }
  ]

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-30">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-indigo-50 rounded-full blur-[100px]" />
      </div>

      <div className="w-full max-w-2xl space-y-8 relative">
        {/* Progress Bar */}
        <div className="flex justify-between items-center px-4">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center">
              <div className={cn(
                "w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-sm transition-all",
                step >= s ? "bg-blue-600 text-white shadow-lg shadow-blue-100" : "bg-white text-slate-300 border border-slate-100"
              )}>
                {step > s ? <CheckCircle2 className="h-5 w-5" /> : s}
              </div>
              {s < 4 && (
                <div className={cn(
                  "w-12 h-1 mx-2 rounded-full",
                  step > s ? "bg-blue-600" : "bg-slate-200"
                )} />
              )}
            </div>
          ))}
        </div>

        <Card className="border-slate-100 shadow-2xl shadow-slate-200/50 rounded-[40px] overflow-hidden bg-white/80 backdrop-blur-sm p-4 sm:p-8">
          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-[10px] font-bold uppercase tracking-widest mb-2">
                  Step 1: Basics
                </div>
                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Let&apos;s get to know you</h2>
                <p className="text-slate-500">We need a few details to personalize your experience.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-slate-700 font-bold ml-1">Full Name</Label>
                  <Input 
                    placeholder="Aryan Sawant" 
                    className="h-12 rounded-2xl border-slate-100 bg-white" 
                    value={formData.fullName}
                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-700 font-bold ml-1">Age</Label>
                  <Input 
                    placeholder="20" 
                    type="number" 
                    className="h-12 rounded-2xl border-slate-100 bg-white" 
                    value={formData.age}
                    onChange={(e) => handleInputChange('age', e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <Label className="text-slate-700 font-bold ml-1">I am a...</Label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button 
                    type="button"
                    onClick={() => setUserType('school')}
                    className={cn(
                      "p-6 rounded-[32px] border-2 cursor-pointer transition-all flex flex-col items-center gap-4 text-center",
                      userType === 'school' ? "border-blue-600 bg-blue-50/50" : "border-slate-100 bg-white hover:border-blue-100"
                    )}
                  >
                    <div className={cn("p-4 rounded-2xl", userType === 'school' ? "bg-blue-600 text-white" : "bg-slate-50 text-slate-400")}>
                      <School className="h-8 w-8" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-slate-900">School Student</h4>
                      <p className="text-xs text-slate-500 mt-1">Focus on foundations & future paths</p>
                    </div>
                  </button>
                  <button 
                    type="button"
                    onClick={() => setUserType('college')}
                    className={cn(
                      "p-6 rounded-[32px] border-2 cursor-pointer transition-all flex flex-col items-center gap-4 text-center",
                      userType === 'college' ? "border-blue-600 bg-blue-50/50" : "border-slate-100 bg-white hover:border-blue-100"
                    )}
                  >
                    <div className={cn("p-4 rounded-2xl", userType === 'college' ? "bg-blue-600 text-white" : "bg-slate-50 text-slate-400")}>
                      <GraduationCap className="h-8 w-8" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-slate-900">College Student</h4>
                      <p className="text-xs text-slate-500 mt-1">Focus on skills & opportunities</p>
                    </div>
                  </button>
                </div>
              </div>

              <Button 
                type="button"
                onClick={nextStep}
                disabled={!userType || !formData.fullName || !formData.age}
                className="w-full py-7 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-xl shadow-blue-100 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          )}

          {/* Step 2: Education Info */}
          {step === 2 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-[10px] font-bold uppercase tracking-widest mb-2">
                  Step 2: {userType === 'school' ? 'School Info' : 'College Info'}
                </div>
                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Tell us about your education</h2>
                <p className="text-slate-500">This helps us find relevant scholarships and exams for you.</p>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <Label className="text-slate-700 font-bold ml-1">{userType === 'school' ? 'School Name' : 'College Name'}</Label>
                  <Input 
                    placeholder={userType === 'school' ? "Loyola High School" : "Goa College of Engineering"} 
                    className="h-12 rounded-2xl border-slate-100 bg-white" 
                    value={formData.institutionName}
                    onChange={(e) => handleInputChange('institutionName', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-700 font-bold ml-1">Current Year / Class</Label>
                  <Input 
                    placeholder={userType === 'school' ? "Class 12" : "3rd Year"} 
                    className="h-12 rounded-2xl border-slate-100 bg-white" 
                    value={formData.currentYear}
                    onChange={(e) => handleInputChange('currentYear', e.target.value)}
                  />
                </div>
              </div>

              {userType === 'college' && (
                <div className="p-8 rounded-[32px] border-2 border-dashed border-slate-200 bg-slate-50/50 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-sm mx-auto">
                    <Upload className="h-8 w-8 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Resume Reader (Optional)</h4>
                    <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">Upload your resume and our AI will automatically fill your profile skills.</p>
                  </div>
                  <Button type="button" variant="outline" className="rounded-xl border-slate-200 bg-white text-slate-600 font-bold px-8">
                    Choose File
                  </Button>
                </div>
              )}

              <div className="flex gap-4 pt-4">
                <Button type="button" variant="ghost" onClick={prevStep} className="flex-1 py-7 rounded-2xl text-slate-400 font-bold">
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  Back
                </Button>
                <Button 
                  type="button"
                  onClick={nextStep} 
                  disabled={!formData.institutionName || !formData.currentYear}
                  className="flex-[2] py-7 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-xl shadow-blue-100 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next Step
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Psychometric Test */}
          {step === 3 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-50 border border-violet-100 text-violet-600 text-[10px] font-bold uppercase tracking-widest mb-2">
                  Step 3: Self Assessment
                </div>
                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Psychometric Snapshot</h2>
                <p className="text-slate-500">Select the option that feels most like you.</p>
              </div>

              <div className="space-y-8">
                {psychometricQuestions.map((item, questionIndex) => (
                  <div key={questionIndex} className="space-y-4">
                    <p className="font-bold text-slate-900 ml-1">{item.q}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {item.options.map((option, optionIndex) => {
                        const isSelected = formData.answers[questionIndex] === option
                        return (
                          <button
                            key={optionIndex}
                            type="button"
                            onClick={() => handleAnswerSelect(questionIndex, option)}
                            className={cn(
                              "p-4 rounded-2xl border-2 transition-all text-sm font-medium text-left relative",
                              isSelected 
                                ? "border-blue-600 bg-blue-50 text-blue-700" 
                                : "border-slate-100 bg-white hover:border-blue-200 hover:bg-blue-50/30 text-slate-600"
                            )}
                          >
                            <span className="pr-6">{option}</span>
                            {isSelected && (
                              <Check className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-blue-600" />
                            )}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-4 pt-4">
                <Button type="button" variant="ghost" onClick={prevStep} className="flex-1 py-7 rounded-2xl text-slate-400 font-bold">
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  Back
                </Button>
                <Button 
                  type="button"
                  onClick={nextStep} 
                  disabled={Object.keys(formData.answers).length < psychometricQuestions.length}
                  className="flex-[2] py-7 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-xl shadow-blue-100 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Almost Done
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: Username */}
          {step === 4 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 text-center">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 text-[10px] font-bold uppercase tracking-widest mb-2">
                  Final Step: Identity
                </div>
                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Your Unique Username</h2>
                <p className="text-slate-500">Choose a username that represents you in our community.</p>
              </div>

              <div className="space-y-6">
                <div className="max-w-xs mx-auto space-y-2">
                  <Input 
                    placeholder="aryan_sawant" 
                    className="h-14 rounded-2xl border-slate-100 bg-white text-center text-lg font-bold text-blue-600" 
                    value={formData.username}
                    onChange={(e) => handleInputChange('username', e.target.value)}
                  />
                  {formData.username && <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Available!</p>}
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Suggestions</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {['aryancodes', 'next_aryan', 'sawant_ai', 'goa_aryan'].map(tag => (
                      <Badge 
                        key={tag} 
                        onClick={() => handleInputChange('username', tag)}
                        className="bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-600 border-none px-4 py-2 rounded-xl cursor-pointer transition-all"
                      >
                        @{tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-8">
                <Button type="button" variant="ghost" onClick={prevStep} className="flex-1 py-7 rounded-2xl text-slate-400 font-bold">
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  Back
                </Button>
                <Button 
                  type="button"
                  onClick={() => router.push('/dashboard')}
                  disabled={!formData.username}
                  className="flex-[2] py-8 rounded-3xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-lg shadow-2xl transition-transform active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Enter Dashboard
                  <ArrowRight className="ml-2 h-6 w-6" />
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
