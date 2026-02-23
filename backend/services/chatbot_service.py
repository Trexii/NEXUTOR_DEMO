"""
ChatbotService
Unified service for handling all chat interactions (general, modules, scholarships)
"""

from typing import Dict, Any, List, Optional, Tuple
from datetime import datetime
from google import genai
from google.genai import types

class ChatbotService:
    """
    Unified chatbot service for all chat types
    Handles session management, message processing, and AI interactions
    """
    
    # Chat type constants
    CHAT_TYPE_GENERAL = "general"
    CHAT_TYPE_MODULE = "module"
    CHAT_TYPE_SCHOLARSHIP = "scholarship"
    CHAT_TYPE_COUNSELOR = "counselor"
    
    def __init__(self, client, firebase_manager, summary_service, model_name: str):
        """
        Initialize chatbot service
        
        Args:
            client: Configured Gemini Client instance
            firebase_manager: Firebase manager for data persistence
            summary_service: Summary service for generating summaries
            model_name: Name of the model to use
        """
        self.client = client
        self.firebase = firebase_manager
        self.summary_service = summary_service
        self.model_name = model_name
    
    def start_chat_session(
        self,
        user_id: str,
        chat_type: str,
        system_prompt: str,
        welcome_message: str,
        context_id: Optional[str] = None,
        context_title: Optional[str] = None
    ) -> Tuple[str, str]:
        """
        Start a new chat session
        """
        # Create session in Firebase
        session_id = self.firebase.create_chat_session(
            user_id=user_id,
            module_id=context_id or chat_type,
            module_title=context_title or self._get_default_title(chat_type)
        )
        
        # Save welcome message
        self.firebase.save_message(user_id, session_id, 'assistant', welcome_message)
        
        return session_id, welcome_message
    
    def send_message(
        self,
        user_id: str,
        session_id: str,
        user_message: str,
        system_prompt: str,
        max_history: int = 10
    ) -> str:
        """
        Send a message and get AI response
        """
        # Get session history from Firebase
        session_data = self.firebase.get_session_details(user_id, session_id)
        messages = session_data.get('messages', []) if session_data else []
        
        # Build conversation context
        conversation = self._build_conversation_context(
            system_prompt=system_prompt,
            messages=messages,
            max_history=max_history
        )
        
        # Get AI response
        ai_response = self._get_ai_response(conversation, user_message)
        
        # Save messages to Firebase
        self.firebase.save_message(user_id, session_id, 'user', user_message)
        self.firebase.save_message(user_id, session_id, 'assistant', ai_response)
        
        return ai_response
    
    def complete_session(
        self,
        user_id: str,
        session_id: str,
        context_title: str,
        module_id: Optional[str] = None
    ) -> Dict[str, Any]:
        """
        Complete a chat session and trigger summarization
        """
        # Get session data
        session_data = self.firebase.get_session_details(user_id, session_id)
        messages = session_data.get('messages', []) if session_data else []
        
        summary = None
        new_intel_summary = None
        
        if len(messages) > 1:
            # Generate AI summary
            summary = self.summary_service.generate_summary(messages, context_title)
            
            # Get current profile to update intel summary
            user_profile = self.firebase.get_user_profile(user_id)
            current_intel_summary = user_profile.get('intelligenceSummary')
            if current_intel_summary and summary.get('key_insights'):
                new_intel_summary = self.summary_service.generate_updated_intelligence_summary(
                    current_intel_summary, 
                    summary.get('key_insights')
                )
            
            # Complete session with summary in Firebase
            self.firebase.complete_chat_session(user_id, session_id, summary, new_intel_summary=new_intel_summary)
            
            # Update module progress if applicable
            if module_id:
                module_assessment = summary.get('module_assessment')
                self.firebase.update_module_progress(user_id, module_id, context_title, module_assessment)
        
        return summary or self.summary_service._get_default_summary()
    
    def _build_conversation_context(
        self,
        system_prompt: str,
        messages: List[Dict[str, str]],
        max_history: int = 10
    ) -> List[Dict[str, Any]]:
        """
        Build conversation context for Gemini (New SDK Format)
        Returns list of Content dictionaries/objects
        """
        conversation = []
        
        # Add system context (as user/model turn for compatibility with 'chats' if needed, 
        # but typically system instructions are passed separately. 
        # For now, we will prepend it as a user message to ensure it's in context.)
        
        conversation.append({
            'role': 'user',
            'parts': [{'text': system_prompt}]
        })
        conversation.append({
            'role': 'model',
            'parts': [{'text': "I understand. I'm Coach, ready to help!"}]
        })
        
        # Add recent history
        for msg in messages[-max_history:]:
            role = 'user' if msg['role'] == 'user' else 'model'
            conversation.append({
                'role': role,
                'parts': [{'text': msg['content']}]
            })
        
        return conversation
    
    def _get_ai_response(
        self,
        conversation: List[Dict[str, Any]],
        user_message: str
    ) -> str:
        """
        Get AI response from Gemini
        """
        try:
            chat = self.client.chats.create(model=self.model_name, history=conversation)
            response = chat.send_message(user_message)
            return response.text
        except Exception as e:
            print(f"Chat Error: {e}")
            # Fallback or re-raise
            raise e
    
    def _get_default_title(self, chat_type: str) -> str:
        titles = {
            self.CHAT_TYPE_GENERAL: "General AI Chat",
            self.CHAT_TYPE_MODULE: "Module Chat",
            self.CHAT_TYPE_SCHOLARSHIP: "Scholarship Counseling",
            self.CHAT_TYPE_COUNSELOR: "AI Career Counselor"
        }
        return titles.get(chat_type, "Chat Session")
