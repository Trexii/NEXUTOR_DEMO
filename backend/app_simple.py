from flask import Flask, request, jsonify
from flask_cors import CORS
import google.generativeai as genai
from datetime import datetime
import os
import json
import uuid
import re
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app, origins=["http://localhost:3000"], supports_credentials=True)

# Initialize Gemini API
genai.configure(api_key=os.getenv('GEMINI_API_KEY'))
model = genai.GenerativeModel('gemini-2.0-flash-exp')

# In-memory storage for sessions (for testing)
sessions = {}

# ============================================
# CHATBOT ENDPOINTS
# ============================================

@app.route('/api/chat', methods=['POST'])
def chat():
    """
    Unified chat endpoint for modules
    Accepts: { message, session_id?, module_id? }
    Returns: { response, session_id }
    """
    try:
        data = request.json
        user_message = data.get('message', '')
        session_id = data.get('session_id') or str(uuid.uuid4())
        module_id = data.get('module_id', 'general')
        
        if not user_message:
            return jsonify({'error': 'No message provided'}), 400
        
        # Get or create session
        if session_id not in sessions:
            sessions[session_id] = {
                'messages': [],
                'module_id': module_id,
                'created_at': datetime.now().isoformat()
            }
        
        # Build conversation history for Gemini
        conversation = []
        
        # Add system context based on module
        system_prompt = get_module_system_prompt(module_id)
        conversation.append({
            'role': 'user',
            'parts': [system_prompt]
        })
        conversation.append({
            'role': 'model',
            'parts': ["I understand. I'm ready to help!"]
        })
        
        # Add previous messages
        for msg in sessions[session_id]['messages'][-10:]:  # Last 10 messages
            conversation.append({
                'role': 'user' if msg['role'] == 'user' else 'model',
                'parts': [msg['content']]
            })
        
        # Send to Gemini
        chat_session = model.start_chat(history=conversation)
        response = chat_session.send_message(user_message)
        ai_response = response.text
        
        # Save messages
        sessions[session_id]['messages'].append({
            'role': 'user',
            'content': user_message,
            'timestamp': datetime.now().isoformat()
        })
        sessions[session_id]['messages'].append({
            'role': 'assistant',
            'content': ai_response,
            'timestamp': datetime.now().isoformat()
        })
        
        return jsonify({
            'success': True,
            'response': ai_response,
            'session_id': session_id
        })
        
    except Exception as e:
        print(f"❌ Chat error: {e}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@app.route('/api/counselor/chat', methods=['POST'])
def counselor_chat():
    """
    AI Career Counselor endpoint - fetches user profile for personalized advice
    Accepts: { message, session_id?, user_id? }
    Returns: { response, session_id }
    """
    try:
        data = request.json
        user_message = data.get('message', '')
        session_id = data.get('session_id') or str(uuid.uuid4())
        user_id = data.get('user_id')  # Optional: pass from frontend
        
        if not user_message:
            return jsonify({'error': 'No message provided'}), 400
        
        # Get or create session
        if session_id not in sessions:
            sessions[session_id] = {
                'messages': [],
                'type': 'counselor',
                'created_at': datetime.now().isoformat()
            }
        
        # Fetch user profile from Firestore if user_id provided
        user_profile = None
        if user_id:
            try:
                from firebase_manager import firebase_manager
                user_profile = firebase_manager.get_user_profile(user_id)
                print(f"✅ Fetched profile for user: {user_id}")
            except Exception as e:
                print(f"⚠️ Could not fetch profile: {e}")
        
        # Build conversation for Gemini
        conversation = []
        
        # System prompt for career counselor with user context
        counselor_prompt = """You are an expert AI Career Counselor helping students with:
- Career exploration and guidance
- Academic planning and study strategies
- Skill development recommendations
- Interview preparation
- Resume and application advice
- Scholarship and opportunity discovery

Be friendly, encouraging, and provide actionable advice. Ask clarifying questions when needed.
Keep responses concise but helpful."""

        # Add user profile context if available
        if user_profile:
            profile_context = f"""

USER PROFILE CONTEXT:
Name: {user_profile.get('fullName', 'Student')}
Age: {user_profile.get('age', 'N/A')}
Type: {user_profile.get('userType', 'N/A')} student
Institution: {user_profile.get('institutionName', 'N/A')}

Academic Background:
{json.dumps(user_profile.get('academic', {}), indent=2)}

Interests:
{json.dumps(user_profile.get('interests', {}), indent=2)}

Skills:
{json.dumps(user_profile.get('skills', {}), indent=2)}

Career Aspirations:
{user_profile.get('aspirations', {}).get('longTerm', 'Not specified')}

Use this information to provide highly personalized career guidance tailored to their background, interests, and goals."""
            
            counselor_prompt += profile_context
        
        conversation.append({
            'role': 'user',
            'parts': [counselor_prompt]
        })
        conversation.append({
            'role': 'model',
            'parts': ["I understand. I'm your AI Career Counselor ready to provide personalized guidance!"]
        })
        
        # Add previous messages
        for msg in sessions[session_id]['messages'][-10:]:
            conversation.append({
                'role': 'user' if msg['role'] == 'user' else 'model',
                'parts': [msg['content']]
            })
        
        # Send to Gemini
        chat_session = model.start_chat(history=conversation)
        response = chat_session.send_message(user_message)
        ai_response = response.text
        
        # Save messages
        sessions[session_id]['messages'].append({
            'role': 'user',
            'content': user_message,
            'timestamp': datetime.now().isoformat()
        })
        sessions[session_id]['messages'].append({
            'role': 'assistant',
            'content': ai_response,
            'timestamp': datetime.now().isoformat()
        })
        
        return jsonify({
            'success': True,
            'response': ai_response,
            'session_id': session_id
        })
        
    except Exception as e:
        print(f"❌ Counselor chat error: {e}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@app.route('/api/modules', methods=['GET'])
def get_modules():
    """Get available modules"""
    modules = {
        'mock_interview': {
            'id': 'mock_interview',
            'title': 'Practice Interview Answers',
            'description': 'Practice interviewing for a job and get feedback',
            'icon': '💼'
        },
        'resume_building': {
            'id': 'resume_building',
            'title': 'Build a Winning Resume',
            'description': 'Create or improve your resume with expert guidance',
            'icon': '📄'
        },
        'career_exploration': {
            'id': 'career_exploration',
            'title': 'Explore Career Paths',
            'description': 'Discover careers matching your interests and skills',
            'icon': '🧭'
        },
        'skills_assessment': {
            'id': 'skills_assessment',
            'title': 'Assess Your Skills',
            'description': 'Identify strengths and areas for development',
            'icon': '⭐'
        }
    }
    
    return jsonify({
        'success': True,
        'modules': list(modules.values())
    })

# ============================================
# HELPER FUNCTIONS
# ============================================

def get_module_system_prompt(module_id):
    """Get system prompt based on module - loads from prompts/ directory"""
    try:
        # Try to load from prompts package
        from prompts import get_system_prompt, MODULES
        
        if module_id in MODULES:
            module = MODULES[module_id]
            # Create a basic user profile for the prompt
            user_profile = {
                'interests': {},
                'skills': {},
                'academic': {}
            }
            return get_system_prompt('Student', module, user_profile)
    except Exception as e:
        print(f"⚠️ Could not load module prompt: {e}")
    
    # Fallback prompts
    prompts = {
        'mock_interview': """You are an expert interview coach. Help the user practice answering interview questions.
- Ask common interview questions
- Provide constructive feedback on their answers
- Suggest improvements
- Be encouraging and supportive""",
        
        'resume_building': """You are a professional resume writer. Help the user create or improve their resume.
- Ask about their experience, skills, and goals
- Provide specific suggestions for resume content
- Explain best practices
- Help with formatting and structure""",
        
        'career_exploration': """You are a career counselor helping users explore career options.
- Ask about their interests, skills, and values
- Suggest relevant career paths
- Explain what different careers involve
- Provide guidance on next steps""",
        
        'skills_assessment': """You are a skills assessment expert.
- Help users identify their strengths
- Suggest areas for development
- Recommend learning resources
- Provide actionable feedback""",
        
        'general': """You are a helpful AI career assistant.
- Provide career guidance and advice
- Answer questions about education and skills
- Be supportive and encouraging"""
    }
    
    return prompts.get(module_id, prompts['general'])

if __name__ == '__main__':
    print("🚀 NexutorAI Chatbot Backend starting...")
    print("🤖 Gemini AI configured")
    print("🔗 CORS enabled for http://localhost:3000")
    print("💬 Chat endpoints ready:")
    print("   - POST /api/chat (modules)")
    print("   - POST /api/counselor/chat (AI coach)")
    print("   - GET /api/modules (list modules)")
    app.run(debug=True, port=5000, host='0.0.0.0')
