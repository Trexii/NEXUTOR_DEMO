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
    
    def complete_chat_session(self, user_id, session_id, summary, new_intel_summary=None):
        """
        Complete chat session and save AI-generated summary
        
        Args:
            user_id: User ID
            session_id: Session ID
            summary: Complete AI-generated summary (your exact JSON structure)
            new_intel_summary: Optional updated user intelligence summary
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
            self._update_profile_from_summary(user_id, summary, session_id, new_intel_summary)
            
            return True
            
        except Exception as e:
            print(f"❌ Error completing session: {e}")
            return False
    
    def _update_profile_from_summary(self, user_id, summary, session_id, new_intel_summary=None):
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
            
            # Update skills (root level, map of string to frequency)
            existing_skills = user_data.get('skills') or {}
            new_skills_list = key_insights.get('skills_identified', [])
            
            for skill_item in new_skills_list:
                if isinstance(skill_item, dict):
                    skill_name = skill_item.get('name')
                    if skill_name:
                        # Increment the frequency counter for this skill
                        existing_skills[skill_name] = existing_skills.get(skill_name, 0) + 1
                elif isinstance(skill_item, str):
                    existing_skills[skill_item] = existing_skills.get(skill_item, 0) + 1
            
            # Update interests (root level, map of string to list string)
            existing_interests = user_data.get('interests') or {}
            new_interests_list = key_insights.get('career_interests', [])
            
            if new_interests_list:
                cat = "Discovered Interests"
                if cat not in existing_interests:
                    existing_interests[cat] = []
                for interest in new_interests_list:
                    if interest not in existing_interests[cat]:
                        existing_interests[cat].append(interest)
            
            # Update personality
            personality_dict = user_data.get('personality') or {}
            current_traits = set(personality_dict.get('traits') or [])
            new_traits = set(key_insights.get('personality_traits', []))
            all_traits = list(current_traits | new_traits)
            
            current_core_traits = set(personality_dict.get('coreTraits') or [])
            new_core_traits = set(key_insights.get('core_traits', []))
            all_core_traits = list(current_core_traits | new_core_traits)

            # Update ambitions
            existing_ambitions = user_data.get('ambitions') or {'shortTerm': [], 'longTerm': []}
            new_ambitions = key_insights.get('ambitions', {})
            
            st_ambitions = set(existing_ambitions.get('shortTerm') or [])
            lt_ambitions = set(existing_ambitions.get('longTerm') or [])
            st_ambitions.update(new_ambitions.get('short_term', []))
            lt_ambitions.update(new_ambitions.get('long_term', []))
            
            existing_ambitions['shortTerm'] = list(st_ambitions)
            existing_ambitions['longTerm'] = list(lt_ambitions)

            # Update career paths
            existing_paths = user_data.get('careerPaths', [])
            new_paths = key_insights.get('recommended_career_paths', [])
            
            # Simple merge: prepend new paths and keep top 5 unique by title
            merged_paths_dict = {p.get('title'): p for p in existing_paths}
            for p in new_paths:
                if p.get('title'):
                    merged_paths_dict[p.get('title')] = p
            all_paths = list(merged_paths_dict.values())[:5]

            # Prepare updates
            updates = {
                'skills': existing_skills,
                'interests': existing_interests,
                'ambitions': existing_ambitions,
                'careerPaths': all_paths,
                'personality.traits': all_traits,
                'personality.coreTraits': all_core_traits,
                'personality.strengths': coaching_notes.get('strengths', []),
                'personality.areasForGrowth': coaching_notes.get('areas_for_growth', []),
                'usageStats.totalSessions': firestore.Increment(1),
                'usageStats.lastActive': datetime.now()
            }
            
            if new_intel_summary:
                updates['intelligenceSummary'] = new_intel_summary
                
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
    
    def update_module_progress(self, user_id, module_id, module_title, module_assessment=None):
        """Update progress for specific module"""
        try:
            progress_ref = self.db.collection('users').document(user_id)\
                .collection('progress').document(module_id)
            
            progress_doc = progress_ref.get()
            
            if progress_doc.exists:
                # Increment existing progress
                update_data = {
                    'sessionsCompleted': firestore.Increment(1),
                    'lastSessionDate': datetime.now(),
                    'status': 'completed'
                }
                if module_assessment:
                    update_data['latestAssessment'] = module_assessment
                progress_ref.update(update_data)
            else:
                # Create new progress entry
                new_prog = {
                    'moduleId': module_id,
                    'moduleTitle': module_title,
                    'sessionsCompleted': 1,
                    'timeSpent': 0,
                    'firstSessionDate': datetime.now(),
                    'lastSessionDate': datetime.now(),
                    'status': 'completed'
                }
                if module_assessment:
                    new_prog['latestAssessment'] = module_assessment
                progress_ref.set(new_prog)
            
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
            
            # Get total available modules
            modules_ref = self.db.collection('modules')
            total_modules = 0
            try:
                # Count aggregation
                count_query = modules_ref.count()
                total_modules = count_query.get()[0][0].value
            except Exception as e:
                # Fallback if count aggregation fails
                print(f"Warning: Count query failed, falling back to len: {e}")
                docs = modules_ref.get()
                total_modules = len(docs)
                
            # Calculate total interests
            interests_dict = user_profile.get('interests', {})
            total_interests = sum(len(items) for items in interests_dict.values()) if isinstance(interests_dict, dict) else 0

            return {
                'profile': user_profile,
                'recentSessions': recent_sessions,
                'progress': progress,
                'stats': {
                    'totalSessions': user_profile.get('usageStats', {}).get('totalSessions', 0),
                    'modulesCompleted': len(user_profile.get('usageStats', {}).get('modulesCompleted', [])),
                    'totalModules': total_modules,
                    'skillsIdentified': len(user_profile.get('skills', {}).keys()) if isinstance(user_profile.get('skills'), dict) else 0,
                    'careerInterests': total_interests
                }
            }
            
        except Exception as e:
            print(f"❌ Error getting dashboard data: {e}")
            return None

# Initialize Firebase Manager
firebase_manager = FirebaseManager()
