"""
Firebase Manager for Career Coach Platform
Handles all Firebase operations: Authentication, Firestore data management
"""

import firebase_admin
from firebase_admin import credentials, firestore, auth
from datetime import datetime
import json

class FirebaseManager:
    def __init__(self, credentials_path='firebase-credentials.json'):
        """Initialize Firebase connection"""
        if not firebase_admin._apps:
            cred = credentials.Certificate(credentials_path)
            firebase_admin.initialize_app(cred)
        
        self.db = firestore.client()
        print("✅ Firebase initialized successfully")
    
    # ============================================
    # USER MANAGEMENT
    # ============================================
    
    def create_user(self, email, password, name, phone='', education=None):
        """
        Create new user in Firebase Auth and Firestore
        
        Args:
            email: User's email
            password: User's password
            name: User's full name
            phone: User's phone number
            education: Dict with education details
        
        Returns:
            user_id or None if failed
        """
        try:
            # Create user in Firebase Authentication
            user = auth.create_user(
                email=email,
                password=password,
                display_name=name
            )
            
            user_id = user.uid
            
            # Create user document in Firestore
            user_data = {
                'userId': user_id,
                'email': email,
                'name': name,
                'phone': phone or '',
                'role': 'student',
                'createdAt': datetime.now(),
                'lastLogin': datetime.now(),
                
                # Education
                'education': education or {
                    'currentLevel': '',
                    'institution': '',
                    'fieldOfStudy': '',
                    'graduationYear': None
                },
                
                # Career Profile (starts empty, builds over time)
                'careerProfile': {
                    'skills': [],
                    'interests': [],
                    'experienceLevel': 'beginner',
                    'targetIndustries': [],
                    'careerGoals': []
                },
                
                # Personality (extracted from chat sessions)
                'personality': {
                    'traits': [],
                    'strengths': [],
                    'areasForGrowth': [],
                    'workStyle': '',
                    'communicationStyle': ''
                },
                
                # Usage Statistics
                'usageStats': {
                    'totalSessions': 0,
                    'totalTimeSpent': 0,
                    'modulesCompleted': [],
                    'lastActive': datetime.now()
                }
            }
            
            self.db.collection('users').document(user_id).set(user_data)
            print(f"✅ User created: {email} ({user_id})")
            return user_id
            
        except Exception as e:
            print(f"❌ Error creating user: {e}")
            return None
    
    def get_user_by_email(self, email):
        """Get user by email address"""
        try:
            users = self.db.collection('users').where('email', '==', email).limit(1).stream()
            for user in users:
                return user.to_dict()
            return None
        except Exception as e:
            print(f"❌ Error getting user: {e}")
            return None
    
    def get_user_profile(self, user_id):
        """Get complete user profile"""
        try:
            user_ref = self.db.collection('users').document(user_id)
            user_doc = user_ref.get()
            
            if user_doc.exists:
                return user_doc.to_dict()
            return None
        except Exception as e:
            print(f"❌ Error getting user profile: {e}")
            return None
    
    def update_user_profile(self, user_id, updates):
        """Update user profile fields"""
        try:
            user_ref = self.db.collection('users').document(user_id)
            
            # Check if user exists, if not create
            if not user_ref.get().exists:
                # Create new user document
                user_ref.set({
                    'userId': user_id,
                    'createdAt': datetime.now(),
                    'lastLogin': datetime.now(),
                    **updates
                })
            else:
                user_ref.update(updates)
            
            print(f"✅ User profile updated: {user_id}")
            return True
        except Exception as e:
            print(f"❌ Error updating profile: {e}")
            return False
    
    def save_psychometric_results(self, user_id, results):
        """Save psychometric test results to user profile"""
        try:
            user_ref = self.db.collection('users').document(user_id)
            user_ref.update({
                'psychometricResults': results,
                'metadata.updatedAt': datetime.now()
            })
            print(f"✅ Psychometric results saved: {user_id}")
            return True
        except Exception as e:
            print(f"❌ Error saving psychometric results: {e}")
            return False
    
    def update_last_login(self, user_id):
        """Update user's last login timestamp"""
        try:
            self.db.collection('users').document(user_id).update({
                'lastLogin': datetime.now(),
                'usageStats.lastActive': datetime.now()
            })
        except Exception as e:
            print(f"❌ Error updating last login: {e}")
    
    def delete_chat_session(self, user_id, session_id):
        """Delete a chat session"""
        try:
            session_ref = self.db.collection('users').document(user_id)\
                .collection('chatSessions').document(session_id)
            session_ref.delete()
            print(f"✅ Session deleted: {session_id}")
            return True
        except Exception as e:
            print(f"❌ Error deleting session: {e}")
            return False
    
    # ============================================
    # CHAT SESSION MANAGEMENT
    # ============================================
    
    def create_chat_session(self, user_id, module_id, module_title):
        """Create new chat session"""
        try:
            session_ref = self.db.collection('users').document(user_id)\
                .collection('chatSessions').document()
            
            session_id = session_ref.id
            
            session_data = {
                'sessionId': session_id,
                'moduleId': module_id,
                'moduleTitle': module_title,
                'startTime': datetime.now(),
                'endTime': None,
                'status': 'active',
                'messageCount': 0,
                'messages': [],
                'summary': None
            }
            
            session_ref.set(session_data)
            print(f"✅ Chat session created: {session_id}")
            return session_id
            
        except Exception as e:
            print(f"❌ Error creating session: {e}")
            return None
    
    def save_message(self, user_id, session_id, role, content):
        """Add message to chat session"""
        try:
            session_ref = self.db.collection('users').document(user_id)\
                .collection('chatSessions').document(session_id)
            
            message = {
                'role': role,
                'content': content,
                'timestamp': datetime.now()
            }
            
            session_ref.update({
                'messages': firestore.ArrayUnion([message]),
                'messageCount': firestore.Increment(1)
            })
            
        except Exception as e:
            print(f"❌ Error saving message: {e}")
    
    def complete_chat_session(self, user_id, session_id, summary):
        """
        Complete chat session and save AI-generated summary
        
        Args:
            user_id: User ID
            session_id: Session ID
            summary: Complete AI-generated summary (your exact JSON structure)
        """
        try:
            session_ref = self.db.collection('users').document(user_id)\
                .collection('chatSessions').document(session_id)
            
            # Update session with summary and completion
            session_ref.update({
                'endTime': datetime.now(),
                'status': 'completed',
                'summary': summary  # Your exact JSON structure goes here
            })
            
            print(f"✅ Session completed with summary: {session_id}")
            
            # Update user profile based on summary
            self._update_profile_from_summary(user_id, summary, session_id)
            
            return True
            
        except Exception as e:
            print(f"❌ Error completing session: {e}")
            return False
    
    def _update_profile_from_summary(self, user_id, summary, session_id):
        """
        Extract data from summary and update user profile
        Automatically builds comprehensive profile over time
        """
        try:
            user_ref = self.db.collection('users').document(user_id)
            user_data = user_ref.get().to_dict()
            
            # Extract insights from summary
            key_insights = summary.get('key_insights', {})
            coaching_notes = summary.get('coaching_notes', {})
            session_overview = summary.get('session_overview', {})
            
            # Update career profile
            current_skills = set(user_data.get('careerProfile', {}).get('skills', []))
            new_skills = set(key_insights.get('skills_identified', []))
            all_skills = list(current_skills | new_skills)
            
            current_interests = set(user_data.get('careerProfile', {}).get('interests', []))
            new_interests = set(key_insights.get('career_interests', []))
            all_interests = list(current_interests | new_interests)
            
            # Update personality
            current_traits = set(user_data.get('personality', {}).get('traits', []))
            new_traits = set(key_insights.get('personality_traits', []))
            all_traits = list(current_traits | new_traits)
            
            # Prepare updates
            updates = {
                'careerProfile.skills': all_skills,
                'careerProfile.interests': all_interests,
                'careerProfile.experienceLevel': key_insights.get('experience_level', 'beginner'),
                'personality.traits': all_traits,
                'personality.strengths': coaching_notes.get('strengths', []),
                'personality.areasForGrowth': coaching_notes.get('areas_for_growth', []),
                'usageStats.totalSessions': firestore.Increment(1),
                'usageStats.lastActive': datetime.now()
            }
            
            user_ref.update(updates)
            print(f"✅ User profile updated from session insights")
            
        except Exception as e:
            print(f"❌ Error updating profile from summary: {e}")
    
    def get_chat_history(self, user_id, limit=10):
        """Get user's recent chat sessions"""
        try:
            sessions = self.db.collection('users').document(user_id)\
                .collection('chatSessions')\
                .order_by('startTime', direction=firestore.Query.DESCENDING)\
                .limit(limit)\
                .stream()
            
            return [session.to_dict() for session in sessions]
            
        except Exception as e:
            print(f"❌ Error getting chat history: {e}")
            return []
    
    def get_session_details(self, user_id, session_id):
        """Get complete session details including summary"""
        try:
            session_ref = self.db.collection('users').document(user_id)\
                .collection('chatSessions').document(session_id)
            
            session_doc = session_ref.get()
            if session_doc.exists:
                return session_doc.to_dict()
            return None
            
        except Exception as e:
            print(f"❌ Error getting session details: {e}")
            return None
    
    # ============================================
    # PROGRESS TRACKING
    # ============================================
    
    def update_module_progress(self, user_id, module_id, module_title):
        """Update progress for specific module"""
        try:
            progress_ref = self.db.collection('users').document(user_id)\
                .collection('progress').document(module_id)
            
            progress_doc = progress_ref.get()
            
            if progress_doc.exists:
                # Increment existing progress
                progress_ref.update({
                    'sessionsCompleted': firestore.Increment(1),
                    'lastSessionDate': datetime.now(),
                    'status': 'completed'
                })
            else:
                # Create new progress entry
                progress_ref.set({
                    'moduleId': module_id,
                    'moduleTitle': module_title,
                    'sessionsCompleted': 1,
                    'timeSpent': 0,
                    'firstSessionDate': datetime.now(),
                    'lastSessionDate': datetime.now(),
                    'status': 'completed'
                })
            
            # Add to user's completed modules
            user_ref = self.db.collection('users').document(user_id)
            user_ref.update({
                'usageStats.modulesCompleted': firestore.ArrayUnion([module_id])
            })
            
            print(f"✅ Module progress updated: {module_id}")
            return True
            
        except Exception as e:
            print(f"❌ Error updating progress: {e}")
            return False
    
    def get_user_progress(self, user_id):
        """Get all module progress for user"""
        try:
            progress = self.db.collection('users').document(user_id)\
                .collection('progress')\
                .stream()
            
            return [prog.to_dict() for prog in progress]
            
        except Exception as e:
            print(f"❌ Error getting progress: {e}")
            return []
    
    # ============================================
    # ANALYTICS & INSIGHTS
    # ============================================
    
    def get_user_dashboard_data(self, user_id):
        """Get comprehensive dashboard data for user"""
        try:
            user_profile = self.get_user_profile(user_id)
            recent_sessions = self.get_chat_history(user_id, 5)
            progress = self.get_user_progress(user_id)
            
            return {
                'profile': user_profile,
                'recentSessions': recent_sessions,
                'progress': progress,
                'stats': {
                    'totalSessions': user_profile.get('usageStats', {}).get('totalSessions', 0),
                    'modulesCompleted': len(user_profile.get('usageStats', {}).get('modulesCompleted', [])),
                    'skillsIdentified': len(user_profile.get('careerProfile', {}).get('skills', [])),
                    'careerInterests': len(user_profile.get('careerProfile', {}).get('interests', []))
                }
            }
            
        except Exception as e:
            print(f"❌ Error getting dashboard data: {e}")
            return None

# Initialize Firebase Manager
firebase_manager = FirebaseManager()
