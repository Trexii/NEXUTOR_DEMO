export interface UserProfile {
  uid: string
  email: string | null
  displayName: string | null
  photoURL: string | null
  username?: string // Unique public handle

  // Onboarding & Status
  onboardingCompleted: boolean
  userType?: 'school' | 'college'

  // Basic Info
  fullName?: string
  firstName?: string
  lastName?: string
  bio?: string // Short biography
  age?: string | number
  institutionName?: string
  currentYear?: string | number // e.g. 1 (1st year) or 12 (12th class)

  // Detailed Academic Info
  academic?: {
    // School
    class?: string
    board?: string
    stream?: string
    schoolSubjects?: {
      favorite: string[]
      leastFavorite: string[]
    }
    marksRange?: string

    // College
    degree?: string
    major?: string
    cgpa?: string
    collegeSubjects?: {
      strong: string[]
      weak: string[]
    }
  }

  // Intelligence Profile
  // Category -> List of selected subcategories
  interests?: Record<string, string[]>
  // Skill -> Rating (1-5)
  skills?: Record<string, number>

  ambitions?: {
    shortTerm?: string[]
    longTerm?: string[]
  }

  personality?: {
    traits?: string[]
    coreTraits?: string[]
    strengths?: string[]
    areasForGrowth?: string[]
  }

  careerPaths?: {
    title: string
    reasoning?: string
    match_score?: number
  }[]

  // List of clubs, internships, etc.
  exposure?: string[]
  // Free text aspiration
  aspiration?: string
  resumeUrl?: string

  // AI Generated Intelligence
  aiContextPrompt?: string // The massive prompt for the AI agent
  intelligenceSummary?: string // Human readable summary of the user
  cognitiveBand?: 'High' | 'Above Average' | 'Moderate' | 'Developing'

  // Legacy/Computed fields
  computedSkills?: {
    name: string
    count: number
    source?: 'manual' | 'ai_chat' | 'resume'
  }[]

  // Psychometric Test Results (Placeholder)
  psychometricResults?: {
    riasec?: Record<string, number> // Realistic, Investigative, etc.
    personality?: Record<string, number> // Big 5 / Ocean etc.
    aptitude?: Record<string, number> // Logical, Verbal, etc.
    topCareers?: string[]
  }

  // Usage & Subscription
  plan: 'free' | 'basic' | 'advance'
  usageStats?: {
    councilorSessionsCount: number
    modulesCompletedCount: number
    lastActive: string
  }

  metadata: {
    createdAt: string
    updatedAt: string
    lastLogin: string
  }
}
