# NexutorAI - System Documentation

## 1. System Architecture Overview

NexutorAI is a unified platform connecting students with AI-driven career guidance, scholarship opportunities, and learning modules.

### Tech Stack

**Frontend:**
- **Framework:** Next.js 15+ (App Router)
- **Styling:** Tailwind CSS + Shadcn UI + Framer Motion
- **State Management:** React Context (`ProfileContext`)
- **Authentication:** Firebase Auth (Client SDK)

**Backend:**
- **Framework:** Python Flask
- **AI Engine:** Google GenAI SDK (`google-genai` v1.0) -> Gemini 2.0 Flash
- **Database:** Firebase Firestore (Admin SDK)
- **Authentication:** Firebase Admin Auth (Token Verification)

---

## 2. Frontend-Backend Interconnection

The connection between Frontend and Backend is secured via **Firebase ID Tokens**.

### The Request Flow
1.  **User Action:** User clicks a button (e.g., "Start Chat" or "Save Profile").
2.  **API Client (`src/lib/api.ts`):**
    - Intercepts the request.
    - Calls `firebase.auth().currentUser.getIdToken()` to get a fresh JWT.
    - Adds `Authorization: Bearer <token>` header.
    - Sends HTTP request to `http://localhost:5000/api/...`.
3.  **Backend Decorator (`@verify_token` in `app.py`):**
    - Intercepts the request.
    - Decodes the JWT using `firebase-admin`.
    - Extracts `uid` (User ID).
    - Attaches `request.user_id` to the context.
4.  **Endpoint Execution:**
    - The specific route handler (e.g., `sync_profile`) executes using the secure `user_id`.
    - Returns JSON response.

---

## 3. Key Workflows & Data Logic

### A. Onboarding & Profile Creation
**File:** `src/components/onboarding/OnboardingWizard.tsx` -> `POST /api/profile/sync`

1.  **User Input:** User fills out multi-step form (Academic, Skills, Interests).
2.  **AI Context Generation:** Frontend constructs a massive string `aiContextPrompt` summarizing the user's data.
3.  **Sync Request:** Sends data + prompt to backend.
4.  **Backend Logic (`SummaryService`):**
    - Detects `onboardingCompleted: true`.
    - **Trigger:** Calls `generate_onboarding_summary(prompt)`.
    - **AI Action:** Gemini generates a professional "Intelligence Summary" (e.g., "A driven CS student...").
    - **Save:** Updates `users/{uid}` in Firestore with the profile AND the summary.

### B. Universal Chat System
**File:** `src/components/ChatInterface.tsx` -> `ChatbotService`

The backend uses a unified `ChatbotService` to handle three distinct modes:

1.  **General Chat (AI Mentor):**
    - **Endpoint:** `/api/general-chat/*`
    - **Context:** Loads User Profile (Skills, Interests) into System Prompt.
    - **Goal:** Career guidance and general Q&A.
    - **Persistence:** Saved in `chat_history/` collection.

2.  **Module Chat (Learning):**
    - **Endpoint:** `/api/chat`
    - **Context:** Loads specific Module Content (e.g., "Resume Building") + User Profile.
    - **Goal:** Teach a specific topic.

3.  **Scholarship Chat (Opportunities):**
    - **Endpoint:** `/api/scholarship-chat`
    - **Context:** Loads List of Active Scholarships from Firestore.
    - **Goal:** Match user to scholarships.

### C. The "Learning Cycle" (Auto-Summarization)
When a user clicks "Finish Session" or completes a module:

1.  **Frontend:** Calls `/api/*/complete` endpoint.
2.  **Backend:**
    - `ChatbotService` closes the session.
    - **Trigger:** `SummaryService.generate_summary(messages)`.
    - **Extraction:** AI analyzes chat for *new* skills or interests.
    - **Update:** `SummaryService.extract_profile_updates()` automatically updates the user's Firestore profile with these new insights.
    - **Result:** The user's profile grows "smarter" with every conversation.

---

## 4. Directory Structure

### Frontend (`src/`)
- `app/(dashboard)/`: Protected routes (Dashboard, Profile, Chat).
- `components/`:
    - `onboarding/`: The wizard flow.
    - `profile/`: Profile display and edit components.
    - `ui/`: Reusable Shadcn components.
- `contexts/`: `ProfileContext.tsx` (Global state for user data).
- `lib/`: `api.ts` (Centralized Fetch wrapper) and `firebase.ts`.

### Backend (`backend/`)
- `app.py`: Main Flask application and route definitions.
- `services/`:
    - `chatbot_service.py`: Core chat logic.
    - `summary_service.py`: AI summarization logic.
    - `prompt_builder.py`: Dynamic prompt engineering.
- `prompts/`: Text templates for different modules.
- `firebase_manager.py`: Database interaction layer.

---

## 5. API Reference (Simplified)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **POST** | `/api/profile/sync` | Create/Update profile & generate AI summary. |
| **GET** | `/api/profile` | Get current user profile. |
| **POST** | `/api/general-chat/start` | Init AI Mentor session. |
| **POST** | `/api/general-chat/message` | Send message to Mentor. |
| **POST** | `/api/chat` | Send message to Module/Course bot. |
| **POST** | `/api/psychometric` | Save test results. |
| **GET** | `/api/chat-history` | Get past conversations. |
