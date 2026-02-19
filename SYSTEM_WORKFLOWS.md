# NexutorAI - System Workflows & Connections

This document visualizes how the different parts of NexutorAI connect and communicate.

## 1. The Core "Brain" (Data Flow)

Everything centers around the **User Profile**. The AI reads the profile to give advice, and writes back to it when it learns something new about you.

```mermaid
graph TD
    User((User))
    Frontend[Frontend (Next.js)]
    Backend[Backend (Flask)]
    Database[(Firebase Firestore)]
    Gemini[Google Gemini AI]

    User -->|Interacts| Frontend
    Frontend -->|API Request + Token| Backend
    Backend -->|Read/Write| Database
    Backend -->|Generate Content| Gemini
    Gemini -->|Analysis/Summary| Backend
    Backend -->|JSON Response| Frontend
```

---

## 2. Onboarding & Profile Creation Flow

**Goal:** Turn user inputs into a structured "Intelligence Summary".

1.  **User** fills out the Onboarding Wizard (Name, Interests, Skills).
2.  **Frontend** packs this data into a huge text prompt (`aiContextPrompt`).
3.  **Frontend** sends it to `/api/profile/sync`.
4.  **Backend** sees this is a new profile.
5.  **Backend** asks **Gemini**: *"Analyze this student and write a professional summary."*
6.  **Gemini** returns the summary (e.g., *"A driven Computer Science student..."*).
7.  **Backend** saves EVERYTHING to **Firebase**.

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant Gemini
    participant Firebase

    User->>Frontend: Fills Onboarding Form
    Frontend->>Frontend: Generates 'aiContextPrompt'
    Frontend->>Backend: POST /api/profile/sync
    Backend->>Gemini: Generate Intelligence Summary
    Gemini-->>Backend: Returns Summary Text
    Backend->>Firebase: Save Profile + Summary
    Firebase-->>Backend: Success
    Backend-->>Frontend: Profile Created
    Frontend->>User: Redirect to Dashboard
```

---

## 3. The "Universal Chat" System

We have ONE chat interface (`ChatInterface.tsx`) that behaves differently based on the **Mode**.

| Feature | Mode ID | Endpoint | Description |
| :--- | :--- | :--- | :--- |
| **AI Mentor** | `general` | `/api/general-chat/*` | Uses your Profile to give career advice. |
| **Modules** | `module_id` | `/api/chat` | Teaches you a specific topic (Context = Module Content). |
| **Scholarships** | `scholarship` | `/api/scholarship-chat` | helps you find funding (Context = Scholarship DB). |

### Connection Diagram

```mermaid
graph LR
    Frontend[Chat Interface]
    
    subgraph Backend Services
    Router{Request Router}
    ChatService[ChatbotService]
    PromptBuilder[PromptBuilder]
    end
    
    Frontend -->|Mode: 'general'| Router
    Frontend -->|Mode: 'module'| Router
    Frontend -->|Mode: 'scholarship'| Router
    
    Router --> ChatService
    
    ChatService -->|Fetch Context| PromptBuilder
    PromptBuilder -->|Profile Data| Firebase[(User Profile)]
    PromptBuilder -->|Module Content| Hardcoded[ModuleDB]
    PromptBuilder -->|Scholarship Data| Firebase[(Scholarships)]
    
    ChatService -->|Send Context + Msg| Gemini[Gemini AI]
```

---

## 4. The Learning Cycle (Auto-Update)

This is the "Magic" feature. The AI learns from every conversation.

**Scenario:** You finish a Module about "Resume Building".

1.  **User** clicks "Complete Module".
2.  **Frontend** calls `/api/complete-module`.
3.  **Backend** (`SummaryService`) takes the WHOLE chat transcript.
4.  **Backend** asks **Gemini**: *"Summarize this and tell me what the user learned."*
5.  **Gemini** returns a JSON:
    ```json
    {
      "skills_identified": ["Resume Formatting", "Action Verbs"],
      "interests": ["Professional Writing"]
    }
    ```
6.  **Backend** automatically **UPDATES your Profile** in Firebase with these new skills.
7.  **Next Time:** The AI Mentor knows you have these skills!

```mermaid
stateDiagram-v2
    [*] --> Chatting
    Chatting --> CompleteSession: User Clicks Finish
    CompleteSession --> GenerateSummary: Backend Trigger
    GenerateSummary --> ExtractInsights: Gemini Analysis
    ExtractInsights --> UpdateProfile: Save to Firebase
    UpdateProfile --> [*]: Cycle Complete
```

---

## 5. Directory Mapping (Where code lives)

*   **Onboarding Logic:** `src/components/onboarding/OnboardingWizard.tsx`
*   **Profile Page:** `src/app/(dashboard)/profile/page.tsx`
*   **Chat UI:** `src/components/ChatInterface.tsx`
*   **Chat Backend:** `backend/services/chatbot_service.py`
*   **AI Summarizer:** `backend/services/summary_service.py`
