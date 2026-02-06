export interface Module {
  id: string
  title: string
  description: string
  duration: string
  icon: string
  category: string
  isPremium?: boolean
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
