from flask import Flask, request, jsonify
from flask_cors import CORS
# import google.generativeai as genai_old # REMOVED: Incompatible with Python 3.14 and not used.
from google import genai
from datetime import datetime
from functools import wraps
from prompts import get_system_prompt, get_welcome_message, MODULES
from prompts.scholarship_counselor import get_scholarship_prompt, get_scholarship_welcome
import os
import json
import uuid
import re
from dotenv import load_dotenv
from firebase_manager import firebase_manager
from firebase_admin import auth as firebase_auth

# Import service layer
from services import ChatbotService, SummaryService, PromptBuilder

load_dotenv()

app = Flask(__name__)
CORS(app, origins=["http://localhost:3000", "http://localhost:5000"], supports_credentials=True)

# Initialize Gemini API
# genai.configure(api_key=os.getenv('GEMINI_API_KEY'))
# model = genai.GenerativeModel('gemini-3-flash-preview')

client = genai.Client(api_key=os.getenv('GEMINI_API_KEY'))
MODEL_NAME = 'gemini-3-flash-preview'

# Initialize Services
summary_service = SummaryService(client, MODEL_NAME)
chatbot_service = ChatbotService(client, firebase_manager, summary_service, MODEL_NAME)
prompt_builder = PromptBuilder()

# ============================================
# AUTHENTICATION DECORATOR
# ============================================

def verify_token(f):
    """Verify Firebase ID Token from Authorization header"""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        auth_header = request.headers.get('Authorization')
        
        if not auth_header or not auth_header.startswith('Bearer '):
            return jsonify({'error': 'No token provided'}), 401
        
        token = auth_header.split('Bearer ')[1]
        
        try:
            decoded_token = firebase_auth.verify_id_token(token)
            request.user_id = decoded_token['uid']
            request.user_email = decoded_token.get('email')
            return f(*args, **kwargs)
        except Exception as e:
            print(f"❌ Token verification failed: {e}")
            return jsonify({'error': 'Invalid token'}), 401
    
    return decorated_function

# ============================================
# API ROUTES - MODULES
# ============================================

@app.route('/api/modules', methods=['GET'])
@verify_token
def get_modules():
    """Get all available modules"""
    try:
        return jsonify({
            'success': True,
            'modules': MODULES
        })
    except Exception as e:
        print(f"❌ Error getting modules: {e}")
        return jsonify({'error': 'Failed to get modules'}), 500

@app.route('/api/start-module', methods=['POST'])
@verify_token
def start_module():
    try:
        data = request.json
        module_id = data.get('module_id')
        
        if not module_id or module_id not in MODULES:
            return jsonify({'error': 'Invalid module'}), 400
        
        user_id = request.user_id
        module = MODULES[module_id]
        
        # Get user profile for context
        user_profile = firebase_manager.get_user_profile(user_id)
        user_name = user_profile.get('displayName', 'there').split()[0] if user_profile else 'there'
        career_profile = user_profile.get('careerProfile', {}) if user_profile else {}
        
        # Build system prompt using PromptBuilder
        system_prompt = get_system_prompt(user_name, module, career_profile)
        
        # Generate welcome message
        welcome = get_welcome_message(user_name, module)
        
        # Start chat session using ChatbotService
        session_id, welcome_message = chatbot_service.start_chat_session(
            user_id=user_id,
            chat_type=ChatbotService.CHAT_TYPE_MODULE,
            system_prompt=system_prompt,
            welcome_message=welcome,
            context_id=module_id,
            context_title=module['title']
        )
        
        return jsonify({
            'session_id': session_id,
            'module': module,
            'welcome_message': welcome_message,
            'timestamp': datetime.now().isoformat()
        })
        
    except Exception as e:
        print(f"❌ Error starting module: {e}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': 'Failed to start module'}), 500

@app.route('/api/chat', methods=['POST'])
@verify_token
def chat_api():
    try:
        data = request.json
        user_message = data.get('message', '')
        session_id = data.get('session_id')
        module_id = data.get('module_id')
        
        if not user_message or not session_id or not module_id:
            return jsonify({'error': 'Missing required fields'}), 400
        
        user_id = request.user_id
        
        # Get user profile
        user_profile = firebase_manager.get_user_profile(user_id)
        career_profile = user_profile.get('careerProfile', {}) if user_profile else {}
        
        # Get module and generate system prompt
        module = MODULES.get(module_id)
        if not module:
            return jsonify({'error': 'Invalid module'}), 400
        
        user_name = user_profile.get('displayName', 'there').split()[0] if user_profile else 'there'
        system_prompt = get_system_prompt(user_name, module, career_profile)
        
        # Send message using ChatbotService
        ai_response = chatbot_service.send_message(
            user_id=user_id,
            session_id=session_id,
            user_message=user_message,
            system_prompt=system_prompt,
            max_history=10
        )
        
        return jsonify({
            'response': ai_response,
            'timestamp': datetime.now().isoformat()
        })
        
    except Exception as e:
        print(f"❌ Error in chat: {e}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': 'Sorry, I encountered an error'}), 500

@app.route('/api/complete-module', methods=['POST'])
@verify_token
def complete_module():
    try:
        data = request.json
        session_id = data.get('session_id')
        module_id = data.get('module_id')
        
        if not session_id or not module_id:
            return jsonify({'error': 'Missing required fields'}), 400
        
        user_id = request.user_id
        module = MODULES.get(module_id)
        
        if not module:
            return jsonify({'error': 'Invalid module'}), 400
        
        # Complete session using ChatbotService
        summary = chatbot_service.complete_session(
            user_id=user_id,
            session_id=session_id,
            context_title=module['title'],
            module_id=module_id
        )
        
        return jsonify({
            'success': True,
            'message': 'Module completed successfully',
            'summary': summary
        })
        
    except Exception as e:
        print(f"❌ Error completing module: {e}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': 'Failed to complete module'}), 500

# ============================================
# API ROUTES - AI COUNSELOR
# ============================================

@app.route('/api/counselor/chat', methods=['POST'])
@verify_token
def counselor_chat():
    """AI Counselor endpoint - general career counseling"""
    try:
        data = request.json
        user_message = data.get('message', '')
        session_id = data.get('session_id')
        
        if not user_message:
            return jsonify({'error': 'No message provided'}), 400
        
        user_id = request.user_id
        user_profile = firebase_manager.get_user_profile(user_id)
        user_name = user_profile.get('displayName', 'there').split()[0] if user_profile else 'there'
        
        # Build general chat prompt using PromptBuilder
        system_prompt = prompt_builder.build_general_chat_prompt(user_name, user_profile or {})
        
        # Create session if not provided
        if not session_id:
            welcome_message = f"Hey {user_name}! 👋 I'm Coach, your AI career counselor. How can I help you today?"
            session_id, _ = chatbot_service.start_chat_session(
                user_id=user_id,
                chat_type=ChatbotService.CHAT_TYPE_COUNSELOR,
                system_prompt=system_prompt,
                welcome_message=welcome_message,
                context_id='counselor',
                context_title='AI Career Counselor'
            )
        
        # Send message using ChatbotService
        ai_response = chatbot_service.send_message(
            user_id=user_id,
            session_id=session_id,
            user_message=user_message,
            system_prompt=system_prompt,
            max_history=10
        )
        
        return jsonify({
            'success': True,
            'response': ai_response,
            'session_id': session_id
        })
        
    except Exception as e:
        print(f"❌ Error in counselor chat: {e}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@app.route('/api/counselor/complete', methods=['POST'])
@verify_token
def complete_counselor_chat():
    """Complete AI counselor chat session"""
    try:
        data = request.json
        session_id = data.get('session_id')
        
        if not session_id:
            return jsonify({'error': 'Session ID required'}), 400
        
        user_id = request.user_id
        
        # Complete session using ChatbotService
        summary = chatbot_service.complete_session(
            user_id=user_id,
            session_id=session_id,
            context_title='AI Career Counselor'
        )
        
        return jsonify({
            'success': True,
            'message': 'Chat completed successfully',
            'summary': summary
        })
        
    except Exception as e:
        print(f"❌ Error completing counselor chat: {e}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

# ============================================
# API ROUTES - GENERAL AI CHAT
# ============================================

@app.route('/api/general-chat/start', methods=['POST'])
@verify_token
def start_general_chat():
    """Start a general AI chat session"""
    try:
        user_id = request.user_id
        user_profile = firebase_manager.get_user_profile(user_id)
        user_name = user_profile.get('displayName', 'there').split()[0] if user_profile else 'there'
        
        # Build general chat prompt
        system_prompt = prompt_builder.build_general_chat_prompt(user_name, user_profile or {})
        welcome_message = f"Hey {user_name}! 👋 I'm Coach, your AI assistant. How can I help you today?"
        
        # Start chat session
        session_id, welcome = chatbot_service.start_chat_session(
            user_id=user_id,
            chat_type=ChatbotService.CHAT_TYPE_GENERAL,
            system_prompt=system_prompt,
            welcome_message=welcome_message,
            context_id='general',
            context_title='General AI Chat'
        )
        
        return jsonify({
            'success': True,
            'session_id': session_id,
            'welcome_message': welcome,
            'timestamp': datetime.now().isoformat()
        })
        
    except Exception as e:
        print(f"❌ Error starting general chat: {e}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': 'Failed to start chat'}), 500

@app.route('/api/general-chat/message', methods=['POST'])
@verify_token
def send_general_chat_message():
    """Send message in general AI chat"""
    try:
        data = request.json
        user_message = data.get('message', '')
        session_id = data.get('session_id')
        
        if not user_message or not session_id:
            return jsonify({'error': 'Missing required fields'}), 400
        
        user_id = request.user_id
        user_profile = firebase_manager.get_user_profile(user_id)
        user_name = user_profile.get('displayName', 'there').split()[0] if user_profile else 'there'
        
        # Build general chat prompt
        system_prompt = prompt_builder.build_general_chat_prompt(user_name, user_profile or {})
        
        # Send message
        ai_response = chatbot_service.send_message(
            user_id=user_id,
            session_id=session_id,
            user_message=user_message,
            system_prompt=system_prompt,
            max_history=10
        )
        
        return jsonify({
            'success': True,
            'response': ai_response,
            'timestamp': datetime.now().isoformat()
        })
        
    except Exception as e:
        print(f"❌ Error in general chat: {e}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': 'Sorry, I encountered an error'}), 500

@app.route('/api/general-chat/complete', methods=['POST'])
@verify_token
def complete_general_chat():
    """Complete general AI chat session"""
    try:
        data = request.json
        session_id = data.get('session_id')
        
        if not session_id:
            return jsonify({'error': 'Session ID required'}), 400
        
        user_id = request.user_id
        
        # Complete session
        summary = chatbot_service.complete_session(
            user_id=user_id,
            session_id=session_id,
            context_title='General AI Chat'
        )
        
        return jsonify({
            'success': True,
            'message': 'Chat completed successfully',
            'summary': summary
        })
        
    except Exception as e:
        print(f"❌ Error completing general chat: {e}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

# ============================================
# API ROUTES - SCHOLARSHIPS
# ============================================

@app.route('/api/scholarships', methods=['GET'])
@verify_token
def get_scholarships():
    """Get all scholarships from Firebase"""
    try:
        scholarships_ref = firebase_manager.db.collection('scholarships')
        scholarships = scholarships_ref.where('active', '==', True).stream()
        
        scholarship_list = []
        for sch in scholarships:
            data = sch.to_dict()
            scholarship_list.append(data)
        
        return jsonify({
            'success': True,
            'scholarships': scholarship_list
        })
    except Exception as e:
        print(f"❌ Error getting scholarships: {e}")
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/scholarship-chat', methods=['POST'])
@verify_token
def scholarship_chat_message():
    """Scholarship counselor chat with Firebase scholarship data"""
    try:
        data = request.json
        user_message = data.get('message', '')
        session_id = data.get('session_id')
        
        if not user_message:
            return jsonify({'success': False, 'error': 'No message provided'}), 400
        
        user_id = request.user_id
        user_profile = firebase_manager.get_user_profile(user_id)
        user_name = user_profile.get('displayName', 'there').split()[0] if user_profile else 'there'
        
        # Fetch scholarships from Firebase
        scholarships_ref = firebase_manager.db.collection('scholarships')
        scholarships = scholarships_ref.where('active', '==', True).stream()
        
        scholarship_data = []
        for sch in scholarships:
            scholarship_data.append(sch.to_dict())
        
        print(f"📚 Loaded {len(scholarship_data)} scholarships from Firebase")
        
        # Build scholarship prompt
        system_prompt = get_scholarship_prompt(
            user_name=user_name,
            user_profile=user_profile or {},
            scholarship_data=scholarship_data
        )
        
        # Create session if not provided
        if not session_id:
            welcome_message = get_scholarship_welcome(user_name)
            session_id, _ = chatbot_service.start_chat_session(
                user_id=user_id,
                chat_type=ChatbotService.CHAT_TYPE_SCHOLARSHIP,
                system_prompt=system_prompt,
                welcome_message=welcome_message,
                context_id='scholarship',
                context_title='Scholarship Counseling'
            )
        
        # Send message using ChatbotService
        ai_response = chatbot_service.send_message(
            user_id=user_id,
            session_id=session_id,
            user_message=user_message,
            system_prompt=system_prompt,
            max_history=10
        )
        
        return jsonify({
            'success': True,
            'response': ai_response,
            'session_id': session_id
        })
        
    except Exception as e:
        print(f"❌ Error in scholarship chat: {e}")
        import traceback
        traceback.print_exc()
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/scholarship-chat/complete', methods=['POST'])
@verify_token
def complete_scholarship_chat():
    """Complete scholarship chat session"""
    try:
        data = request.json
        session_id = data.get('session_id')
        
        if not session_id:
            return jsonify({'error': 'Session ID required'}), 400
        
        user_id = request.user_id
        
        # Complete session using ChatbotService
        summary = chatbot_service.complete_session(
            user_id=user_id,
            session_id=session_id,
            context_title='Scholarship Counseling'
        )
        
        return jsonify({
            'success': True,
            'message': 'Chat completed successfully',
            'summary': summary
        })
        
    except Exception as e:
        print(f"❌ Error completing scholarship chat: {e}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

# ============================================
# API ROUTES - PROFILE MANAGEMENT & DASHBOARD
# ============================================

@app.route('/api/dashboard', methods=['GET'])
@verify_token
def get_dashboard():
    """Get full analytical dashboard data including profile, history, and progress"""
    try:
        user_id = request.user_id
        dashboard_data = firebase_manager.get_user_dashboard_data(user_id)
        
        if not dashboard_data:
            return jsonify({'error': 'Dashboard data not found'}), 404
            
        return jsonify({
            'success': True,
            'dashboard': dashboard_data
        })
    except Exception as e:
        print(f"❌ Error getting dashboard: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/profile', methods=['GET'])
@verify_token
def get_profile():
    """Get user profile"""
    try:
        user_id = request.user_id
        profile = firebase_manager.get_user_profile(user_id)
        
        if not profile:
            return jsonify({'error': 'Profile not found'}), 404
        
        return jsonify({
            'success': True,
            'profile': profile
        })
    except Exception as e:
        print(f"❌ Error getting profile: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/profile/sync', methods=['POST'])
@verify_token
def sync_profile():
    """Sync profile data from frontend (onboarding, edits)"""
    try:
        user_id = request.user_id
        profile_data = request.json
        
        if not profile_data:
            return jsonify({'error': 'No profile data provided'}), 400
        
        # If this is onboarding completion, generate AI summary
        if profile_data.get('onboardingCompleted') and profile_data.get('aiContextPrompt'):
            print("🧠 Generating AI Intelligence Summary for new profile...")
            ai_summary = summary_service.generate_onboarding_summary(profile_data)
            profile_data['intelligenceSummary'] = ai_summary
            print(f"✅ Generated Summary: {ai_summary[:50]}...")
        
        # Update or create profile
        success = firebase_manager.update_user_profile(user_id, profile_data)
        
        if success:
            return jsonify({
                'success': True,
                'message': 'Profile synced successfully',
                'profile': profile_data # Return updated profile
            })
        else:
            return jsonify({'error': 'Failed to sync profile'}), 500
            
    except Exception as e:
        print(f"❌ Error syncing profile: {e}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@app.route('/api/psychometric', methods=['POST'])
@verify_token
def save_psychometric():
    """Save psychometric test results"""
    try:
        user_id = request.user_id
        test_results = request.json
        
        if not test_results:
            return jsonify({'error': 'No test results provided'}), 400
        
        # Save to Firebase
        success = firebase_manager.save_psychometric_results(user_id, test_results)
        
        if success:
            return jsonify({
                'success': True,
                'message': 'Psychometric results saved successfully'
            })
        else:
            return jsonify({'error': 'Failed to save results'}), 500
            
    except Exception as e:
        print(f"❌ Error saving psychometric results: {e}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

# ============================================
# API ROUTES - CHAT HISTORY
# ============================================

@app.route('/api/chat-history', methods=['GET'])
@verify_token
def api_chat_history():
    """Get user's chat history"""
    try:
        user_id = request.user_id
        limit = request.args.get('limit', 50, type=int)
        sessions = firebase_manager.get_chat_history(user_id, limit=limit)
        
        return jsonify({
            'success': True,
            'sessions': sessions
        })
    except Exception as e:
        print(f"❌ Error getting chat history: {e}")
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/session/<session_id>', methods=['GET'])
@verify_token
def get_session(session_id):
    """Get session details"""
    try:
        user_id = request.user_id
        session_data = firebase_manager.get_session_details(user_id, session_id)
        
        if not session_data:
            return jsonify({'error': 'Session not found'}), 404
        
        return jsonify({
            'success': True,
            'session': session_data
        })
    except Exception as e:
        print(f"❌ Error getting session: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/session/<session_id>', methods=['DELETE'])
@verify_token
def delete_session(session_id):
    """Delete a chat session"""
    try:
        user_id = request.user_id
        firebase_manager.delete_chat_session(user_id, session_id)
        
        return jsonify({
            'success': True,
            'message': 'Session deleted successfully'
        })
    except Exception as e:
        print(f"❌ Error deleting session: {e}")
        return jsonify({'success': False, 'error': str(e)}), 500


if __name__ == '__main__':
    print("🚀 NexutorAI Backend API starting...")
    print("📁 Firebase connected")
    print("🤖 Gemini AI configured")
    print("🔗 CORS enabled for http://localhost:3000")
    print("✨ Service layer initialized")
    app.run(debug=True, port=5000, host='0.0.0.0')

