export interface Module {
  id: string
  title: string
  description: string
  duration: string // e.g. "45m"
  estimatedTime?: number // numeric minutes for calculations
  icon: string
  category: string
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced'
  isPremium?: boolean
  xpReward?: number
  tags?: string[]
  // User specific
  status?: 'not-started' | 'in-progress' | 'completed'
  progress?: number // 0-100
}

export interface ChatSession {
  sessionId: string
  userId: string
  moduleId: string
  moduleTitle: string
  startTime: Date
  endTime?: Date
  status: 'active' | 'completed'
  messageCount: number
  messages: ChatMessage[]
  summary?: SessionSummary
}

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export interface SessionSummary {
  sessionOverview: {
    mainTopic: string
    userGoal: string
    sessionQuality: 'high' | 'medium' | 'low'
  }
  keyInsights: {
    careerInterests: string[]
    skillsIdentified: string[]
    skillGaps: string[]
    experienceLevel: string
    personalityTraits: string[]
  }
  conversationHighlights: string[]
  actionItems: string[]
  recommendedNextModules: {
    highPriority: string[]
    mediumPriority: string[]
    reason: string
  }
  coachingNotes: {
    strengths: string
    areasForGrowth: string
    overallAssessment: string
  }
}
