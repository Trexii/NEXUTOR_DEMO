"""
SummaryService
Generates AI summaries from chat transcripts and extracts profile information
"""

import json
import re
from typing import Dict, Any, List
# import google.generativeai as genai
from google import genai

class SummaryService:
    """Handles chat summarization and profile extraction"""
    
    def __init__(self, client, model_name: str):
        """
        Initialize summary service
        
        Args:
            client: Configured Gemini Client
            model_name: Model name to use
        """
        self.client = client
        self.model_name = model_name
    
    def generate_summary(self, messages: List[Dict[str, str]], context_title: str) -> Dict[str, Any]:
        """
        Generate AI summary from chat transcript
        """
        try:
            if not messages or len(messages) < 2:
                return self._get_default_summary()
            
            conversation_text = "\n\n".join([
                f"{msg['role'].upper()}: {msg['content']}"
                for msg in messages
            ])
            
            summary_prompt = self._format_summary_prompt(conversation_text, context_title)
            
            # Using client.models.generate_content
            response = self.client.models.generate_content(
                model=self.model_name,
                contents=summary_prompt
            )
            
            json_match = re.search(r'\{[\s\S]*\}', response.text)
            
            if json_match:
                summary = json.loads(json_match.group(0))
                return summary
            
            return self._get_default_summary()
            
        except Exception as e:
            print(f"❌ Error generating summary: {e}")
            return self._get_default_summary()
    
    def extract_profile_updates(self, summary: Dict[str, Any]) -> Dict[str, Any]:
        """
        Extract user profile information from chat summary
        """
        profile_updates = {}
        
        try:
            key_insights = summary.get('key_insights', {})
            
            # Extract career interests
            if key_insights.get('career_interests'):
                profile_updates['career_interests'] = key_insights['career_interests']
            
            # Extract skills
            if key_insights.get('skills_identified'):
                profile_updates['skills_identified'] = key_insights['skills_identified']
            
            # Extract skill gaps
            if key_insights.get('skill_gaps'):
                profile_updates['skill_gaps'] = key_insights['skill_gaps']
            
            # Extract experience level
            if key_insights.get('experience_level'):
                profile_updates['experience_level'] = key_insights['experience_level']
            
            # Extract personality traits
            if key_insights.get('personality_traits'):
                profile_updates['personality_traits'] = key_insights['personality_traits']
            
            # Extract goals from action items
            if summary.get('action_items'):
                profile_updates['goals'] = summary['action_items']
            
            # Extract strengths and growth areas
            coaching_notes = summary.get('coaching_notes', {})
            if coaching_notes.get('strengths'):
                profile_updates['strengths'] = coaching_notes['strengths']
            
            if coaching_notes.get('areas_for_growth'):
                profile_updates['areas_for_growth'] = coaching_notes['areas_for_growth']
            
        except Exception as e:
            print(f"❌ Error extracting profile updates: {e}")
        
        return profile_updates

    def generate_onboarding_summary(self, profile_data: Dict[str, Any]) -> str:
        """
        Generate a professional profile summary from onboarding data
        """
        try:
            context_prompt = profile_data.get('aiContextPrompt', '')
            if not context_prompt:
                return "Profile summary not available."

            prompt = f"""
Analyze the following student profile context and generate a concise, professional, and inspiring "Intelligence Summary" (approx 2-3 sentences).
This summary will be displayed on their dashboard.

PROFILE CONTEXT:
{context_prompt}

OUTPUT GUIDELINES:
- Start with a strong persona definition (e.g., "A driven Computer Science enthusiast...", "An aspiring Medical professional...").
- Highlight their key strengths and main aspiration.
- End with a motivating outlook on their potential path.
- Write in the third person.
- Do NOT use specific names, just describe the profile.

EXAMPLE OUTPUT:
"A highly motivated engineering student with a strong foundation in mathematics and a passion for robotics. They demonstrate clear aptitude for problem-solving and are well-positioned to excel in advanced mechanical systems design."
"""
            # Using client.models.generate_content
            response = self.client.models.generate_content(
                model=self.model_name,
                contents=prompt
            )
            
            return response.text.strip()
            
        except Exception as e:
            print(f"❌ Error generating onboarding summary: {e}")
            return "Profile analysis pending."
    
    def generate_updated_intelligence_summary(self, current_summary: str, session_insights: Dict[str, Any]) -> str:
        """
        Update the user's intelligence summary based on new session insights.
        """
        try:
            prompt = f"""
The user has a current profile summary:
"{current_summary}"

They just completed a career/learning session with the following insights:
{json.dumps(session_insights, indent=2)}

Please write an updated, concise, professional, and inspiring "Intelligence Summary" (approx 2-3 sentences) that incorporates these new insights while maintaining the overall persona. Highlight their key strengths, main aspiration, and any new skills or interests discovered.
Write in the third person. Do NOT use specific names.
"""
            response = self.client.models.generate_content(
                model=self.model_name,
                contents=prompt
            )
            return response.text.strip()
        except Exception as e:
            print(f"❌ Error generating updated intelligence summary: {e}")
            return current_summary

    def _format_summary_prompt(self, conversation_text: str, context_title: str) -> str:
        """
        Create prompt for summary generation
        """
        return f"""
Analyze this career counseling conversation from "{context_title}" and generate a comprehensive JSON summary.

CONVERSATION:
{conversation_text}

Generate this exact JSON structure:
{{
    "session_overview": {{
        "main_topic": "Primary topic discussed",
        "user_goal": "What user wanted to achieve",
        "session_quality": "high/medium/low"
    }},
    "key_insights": {{
        "career_interests": ["list of careers mentioned"],
        "recommended_career_paths": [
            {{
                "title": "Software Engineer",
                "reasoning": "Matches their strong analytical skills and interest in coding",
                "match_score": 90
            }}
        ],
        "skills_identified": [
            {{"name": "Skill Name", "proficiency": 3}} 
        ],
        "ambitions": {{
            "short_term": ["Immediate goals"],
            "long_term": ["Future aspirations"]
        }},
        "core_traits": ["Analytical", "Creative", "Detail-oriented"],
        "skill_gaps": ["areas to improve"],
        "experience_level": "beginner/intermediate/advanced",
        "personality_traits": ["observed traits (legacy)"]
    }},
    "module_assessment": {{
        "score_out_of_10": 8,
        "reasoning": "Assessment of user performance (0 if not a learning module)"
    }},
    "conversation_highlights": [
        "Important point 1",
        "Important point 2",
        "Important point 3"
    ],
    "action_items": [
        "Next step 1",
        "Next step 2"
    ],
    "recommended_next_modules": {{
        "high_priority": ["module_id1"],
        "medium_priority": ["module_id2"],
        "reason": "Why recommended"
    }},
    "coaching_notes": {{
        "strengths": ["User strengths"],
        "areas_for_growth": ["Growth areas"],
        "overall_assessment": "Brief assessment"
    }}
}}

Respond with ONLY valid JSON.
"""
    
    def _get_default_summary(self) -> Dict[str, Any]:
        """
        Get default summary structure when AI generation fails
        """
        return {
            "session_overview": {
                "main_topic": "Career counseling",
                "user_goal": "Career guidance",
                "session_quality": "medium"
            },
            "key_insights": {
                "career_interests": [],
                "recommended_career_paths": [],
                "skills_identified": [],
                "ambitions": {
                    "short_term": [],
                    "long_term": []
                },
                "core_traits": [],
                "skill_gaps": [],
                "experience_level": "beginner",
                "personality_traits": []
            },
            "module_assessment": {
                "score_out_of_10": 0,
                "reasoning": "Not a module or no assessment available"
            },
            "conversation_highlights": ["Session completed"],
            "action_items": ["Continue learning"],
            "recommended_next_modules": {
                "high_priority": [],
                "medium_priority": [],
                "reason": "Explore more modules"
            },
            "coaching_notes": {
                "strengths": [],
                "areas_for_growth": [],
                "overall_assessment": "Session completed"
            }
        }
