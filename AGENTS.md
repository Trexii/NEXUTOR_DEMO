## Project Summary
Nexutorai is an AI-powered career guidance platform designed to help students find their perfect career path. It features a modern white aesthetic, AI-driven counseling (Gemini), psychometric assessments, resume analysis, and a personalized dashboard with career roadmaps and module tracking.

## Tech Stack
- Frontend: Next.js (App Router), React 19, Tailwind CSS, Lucide React, Framer Motion (for animations)
- UI Components: Shadcn UI (Radix UI)
- Backend: Firebase (Auth, Firestore, Storage), Python (for AI services)
- AI: Google Gemini API, RAG (Retrieval-Augmented Generation)
- Payments: Stripe (Free, Basic, Advanced plans)

## Architecture
- `src/app`: App Router structure
  - `(auth)`: Login and Signup routes
  - `(dashboard)`: Core application features (Dashboard, Profile, Modules, etc.)
  - `api`: Backend API routes
- `src/components`: Shared UI and feature-specific components
- `src/lib`: Utility functions and service initializations (Firebase)

## User Preferences
- Style: Modern white style (light theme)
- Design: Bento grid layouts for Dashboard and Profile pages
- UI Patterns: Collapsible sidebar (icons only when collapsed, icons + text when open)
- Founders: Aryan Sawant, Rahul Kulkarni, Yash Raikar

## Project Guidelines
- No technical jargon for users.
- Bulletproof profile page (core data).
- Reuse components for AI counselor and module chatbots.
- Follow modern white design principles.

## Common Patterns
- Chat interface for AI interaction.
- Card-based bento grid layouts.
- Search and filter for resources and modules.
