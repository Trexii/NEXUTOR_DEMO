export type UserRole = 'school' | 'college'

export interface OnboardingData {
    // Step 1: Identity
    firstName: string
    lastName: string
    age: number | ''
    role: UserRole
    institutionName: string
    username: string // Unique ID

    // Step 2: Academic
    // School
    class?: string
    board?: string
    stream?: string
    marksRange?: string
    schoolSubjects?: {
        favorite: string[]
        leastFavorite: string[]
    }

    // College
    degree?: string
    major?: string
    year?: string | number | '' // 1, 2, 3, 4
    cgpa?: string
    collegeSubjects?: {
        strong: string[]
        weak: string[]
    }

    // Step 3: Interests (Weighted Map)
    // Structure: { "Technology": ["AI", "Web Dev"], "Business": ["Marketing"] }
    interests: Record<string, string[]>

    // Step 4: Skill Confidence (1-5 Scale)
    // Keys: "Mathematics", "Communication", "Logic", etc.
    skills: Record<string, number>

    // Step 5: Exposure
    exposure: string[] // Competitions, internships, etc.

    // Step 6: Resume (College Only)
    resumeUrl?: string

    // Step 7: Aspiration
    aspiration: string // Moonshot statement
}

export const initialOnboardingData: OnboardingData = {
    firstName: '',
    lastName: '',
    age: '',
    role: 'school',
    institutionName: '',
    username: '',
    interests: {},
    skills: {},
    exposure: [],
    aspiration: ''
}
