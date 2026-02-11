import { UserProfile } from '@/types/user'

export type PlanType = 'free' | 'basic' | 'advance'

export interface PlanConfig {
    id: PlanType
    name: string
    price: number
    features: {
        councilorSessionsPerWeek: number // -1 for unlimited
        modulesPerDay: number
        accessEducation: boolean // Scholarships & Exams
        accessOpportunities: boolean // Jobs/Internships
        accessResources: boolean // Books/Papers
        aiHelpEnabled: boolean // "Get AI Help" for education/opportunities
        viewProfileAnalytics: boolean
    }
}

export const PLANS: Record<PlanType, PlanConfig> = {
    free: {
        id: 'free',
        name: 'Free Starter',
        price: 0,
        features: {
            councilorSessionsPerWeek: 2, // Total lifetime? Plan says "2 tries/forever", but simplified to week for now or handle specifically
            modulesPerDay: 1, // Only Getting Started
            accessEducation: false,
            accessOpportunities: false,
            accessResources: false,
            aiHelpEnabled: false,
            viewProfileAnalytics: false
        }
    },
    basic: {
        id: 'basic',
        name: 'Basic Plan',
        price: 49, // or 99
        features: {
            councilorSessionsPerWeek: 5,
            modulesPerDay: 4,
            accessEducation: true,
            accessOpportunities: true,
            accessResources: true,
            aiHelpEnabled: false,
            viewProfileAnalytics: true
        }
    },
    advance: {
        id: 'advance',
        name: 'Pro Advance',
        price: 499,
        features: {
            councilorSessionsPerWeek: 12,
            modulesPerDay: 10,
            accessEducation: true,
            accessOpportunities: true,
            accessResources: true,
            aiHelpEnabled: true,
            viewProfileAnalytics: true
        }
    }
}

export function getPlanConfig(planId: PlanType): PlanConfig {
    return PLANS[planId] || PLANS.free
}

export function checkFeatureAccess(user: UserProfile, feature: keyof PlanConfig['features']): boolean {
    if (!user || !user.plan) return false
    const config = getPlanConfig(user.plan as PlanType)
    return config.features[feature] as boolean
}

export function getRemainingQuota(user: UserProfile, type: 'councilor' | 'modules'): number {
    if (!user || !user.plan) return 0
    const config = getPlanConfig(user.plan as PlanType)

    // TODO: Fetch usage from user.usageStats and compare with limits
    // limit - used
    return 0
}
