# Nexutor AI Backend - API Documentation

## Overview

The Nexutor AI Backend provides a modular, API-driven chatbot system with three main use cases:
1. **General AI Chat** - Personalized AI assistant with user profile context
2. **Module-Specific Chats** - Topic-focused conversations (career exploration, mock interviews, etc.)
3. **Scholarship Counseling** - AI help for scholarship eligibility and applications

All chat types support automatic learning: Chat → AI Summary → Profile Updates

## Base URL

```
http://localhost:5000/api
```

## Authentication

All endpoints require Firebase ID Token authentication.

**Header:**
```
Authorization: Bearer <firebase-id-token>
```

---

## General AI Chat Endpoints

### Start General Chat
**POST** `/general-chat/start`

Start a new general AI chat session.

**Response:**
```json
{
  "success": true,
  "session_id": "session-uuid",
  "welcome_message": "Hey User! 👋 I'm Coach...",
  "timestamp": "2026-02-11T21:00:00"
}
```

### Send Message
**POST** `/general-chat/message`

Send a message in general chat.

**Request Body:**
```json
{
  "session_id": "session-uuid",
  "message": "I'm interested in software engineering"
}
```

**Response:**
```json
{
  "success": true,
  "response": "AI response text...",
  "timestamp": "2026-02-11T21:00:00"
}
```

### Complete Chat
**POST** `/general-chat/complete`

Mark chat as done and generate summary.

**Request Body:**
```json
{
  "session_id": "session-uuid"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Chat completed successfully",
  "summary": {
    "session_overview": {...},
    "key_insights": {...},
    "conversation_highlights": [...],
    "action_items": [...],
    "coaching_notes": {...}
  }
}
```

---

## Module Chat Endpoints

### Get Available Modules
**GET** `/modules`

Get list of all available modules.

**Response:**
```json
{
  "success": true,
  "modules": {
    "mock_interview": {...},
    "resume_building": {...},
    "career_exploration": {...}
  }
}
```

### Start Module
**POST** `/start-module`

Start a module-specific chat session.

**Request Body:**
```json
{
  "module_id": "career_exploration"
}
```

**Response:**
```json
{
  "session_id": "session-uuid",
  "module": {...},
  "welcome_message": "Welcome message...",
  "timestamp": "2026-02-11T21:00:00"
}
```

### Send Module Message
**POST** `/chat`

Send a message in module chat.

**Request Body:**
```json
{
  "session_id": "session-uuid",
  "module_id": "career_exploration",
  "message": "I like coding and design"
}
```

**Response:**
```json
{
  "response": "AI response...",
  "timestamp": "2026-02-11T21:00:00"
}
```

### Complete Module
**POST** `/complete-module`

Complete module and generate summary.

**Request Body:**
```json
{
  "session_id": "session-uuid",
  "module_id": "career_exploration"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Module completed successfully",
  "summary": {...}
}
```

---

## AI Counselor Endpoints

### Counselor Chat
**POST** `/counselor/chat`

Chat with AI career counselor (creates session if not provided).

**Request Body:**
```json
{
  "message": "What career should I pursue?",
  "session_id": "session-uuid" // Optional
}
```

**Response:**
```json
{
  "success": true,
  "response": "AI counselor response...",
  "session_id": "session-uuid"
}
```

### Complete Counselor Chat
**POST** `/counselor/complete`

Complete counselor chat session.

**Request Body:**
```json
{
  "session_id": "session-uuid"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Chat completed successfully",
  "summary": {...}
}
```

---

## Scholarship Endpoints

### Get Scholarships
**GET** `/scholarships`

Get all active scholarships from Firebase.

**Response:**
```json
{
  "success": true,
  "scholarships": [...]
}
```

### Scholarship Chat
**POST** `/scholarship-chat`

Chat with scholarship counselor (creates session if not provided).

**Request Body:**
```json
{
  "message": "I'm in 12th grade, SC category, income 2L",
  "session_id": "session-uuid" // Optional
}
```

**Response:**
```json
{
  "success": true,
  "response": "Scholarship recommendations...",
  "session_id": "session-uuid"
}
```

### Complete Scholarship Chat
**POST** `/scholarship-chat/complete`

Complete scholarship chat session.

**Request Body:**
```json
{
  "session_id": "session-uuid"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Chat completed successfully",
  "summary": {...}
}
```

---

## Profile Management Endpoints

### Get Profile
**GET** `/profile`

Get user profile data.

**Response:**
```json
{
  "success": true,
  "profile": {
    "displayName": "User Name",
    "careerProfile": {...},
    "psychometricResults": {...}
  }
}
```

### Sync Profile
**POST** `/profile/sync`

Update user profile (from onboarding or edits).

**Request Body:**
```json
{
  "displayName": "User Name",
  "age": 18,
  "educationLevel": "college"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Profile synced successfully"
}
```

### Save Psychometric Results
**POST** `/psychometric`

Save psychometric test results.

**Request Body:**
```json
{
  "topInterests": ["Technology", "Arts"],
  "personalityType": "INTJ"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Psychometric results saved successfully"
}
```

---

## Chat History Endpoints

### Get Chat History
**GET** `/chat-history?limit=50`

Get user's recent chat sessions.

**Response:**
```json
{
  "success": true,
  "sessions": [...]
}
```

### Get Session Details
**GET** `/session/<session_id>`

Get specific session with messages and summary.

**Response:**
```json
{
  "success": true,
  "session": {
    "messages": [...],
    "summary": {...}
  }
}
```

### Delete Session
**DELETE** `/session/<session_id>`

Delete a chat session.

**Response:**
```json
{
  "success": true,
  "message": "Session deleted successfully"
}
```

---

## Automatic Learning Cycle

When any chat is marked as "done" (via complete endpoints):

1. **AI Summary Generation**: Gemini analyzes the conversation and generates a structured summary
2. **Profile Extraction**: Key information is extracted from the summary
3. **Profile Update**: User's careerProfile is automatically updated with:
   - Career interests
   - Skills identified
   - Skill gaps
   - Experience level
   - Personality traits
   - Goals and action items

4. **Next Chat**: Updated profile is used for better personalization

---

## Error Responses

All endpoints return error responses in this format:

```json
{
  "error": "Error message description"
}
```

Common HTTP status codes:
- `400` - Bad Request (missing fields)
- `401` - Unauthorized (invalid token)
- `404` - Not Found
- `500` - Internal Server Error
