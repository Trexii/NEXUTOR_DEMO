export interface User {
  userId: string
  email: string
  name: string
  phone?: string
  role: 'student'
  createdAt: Date
  lastLogin: Date
  
  education: {
    currentLevel: 'school' | 'college'
    institution: string
    fieldOfStudy?: string
    graduationYear?: number
  }
  
  careerProfile: {
    skills: string[]
    interests: string[]
    experienceLevel: 'beginner' | 'intermediate' | 'advanced'
    targetIndustries: string[]
    careerGoals: string[]
  }
  
  personality: {
    traits: string[]
    strengths: string[]
    areasForGrowth: string[]
    workStyle?: string
    communicationStyle?: string
  }
  
  usageStats: {
    totalSessions: number
    totalTimeSpent: number
    modulesCompleted: string[]
    lastActive: Date
  }
  
  plan: 'free' | 'basic' | 'advance'
}
