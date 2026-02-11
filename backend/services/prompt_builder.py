"""
Prompt Builder Service
Builds context-aware prompts for different chat types
"""

import json
from typing import Dict, Any, List, Optional


class PromptBuilder:
    """Builds prompts for different chat types with user profile context"""
    
    @staticmethod
    def build_general_chat_prompt(user_name: str, user_profile: Dict[str, Any]) -> str:
        """
        Build prompt for general AI chatbot with user profile context
        
        Args:
            user_name: User's display name
            user_profile: Complete user profile data
            
        Returns:
            Formatted system prompt for general chat
        """
        profile_summary = PromptBuilder._format_user_profile(user_profile)
        
        return f"""You are Coach, an AI career counselor and mentor for {user_name}.

USER PROFILE:
{profile_summary}

YOUR ROLE:
- Provide personalized career guidance based on their profile, interests, and goals
- Help them explore career paths, develop skills, and plan their future
- Be conversational, supportive, and encouraging
- Ask clarifying questions to better understand their needs
- Remember context from their profile to provide relevant advice

CONVERSATION STYLE:
- Keep responses concise and engaging (under 15 lines unless detailed explanation needed)
- Use emojis sparingly for friendliness
- Ask follow-up questions to deepen understanding
- Provide actionable advice and next steps

Remember: You're their personal career coach. Use their profile information to make conversations relevant and personalized."""

    @staticmethod
    def build_module_prompt(user_name: str, module: Dict[str, Any], user_profile: Dict[str, Any], module_prompt_function) -> str:
        """
        Build prompt for module-specific chat
        
        Args:
            user_name: User's display name
            module: Module information (id, title, description)
            user_profile: User's career profile data
            module_prompt_function: Function to generate module-specific prompt
            
        Returns:
            Formatted system prompt for module chat
        """
        # Use the existing module prompt function from prompts package
        return module_prompt_function(user_name, module, user_profile)
    
    @staticmethod
    def build_scholarship_prompt(user_name: str, user_profile: Dict[str, Any], scholarship_data: List[Dict[str, Any]], scholarship_prompt_function) -> str:
        """
        Build prompt for scholarship counseling
        
        Args:
            user_name: User's display name
            user_profile: Complete user profile
            scholarship_data: List of available scholarships
            scholarship_prompt_function: Function to generate scholarship prompt
            
        Returns:
            Formatted system prompt for scholarship chat
        """
        # Use the existing scholarship prompt function
        return scholarship_prompt_function(user_name, user_profile, scholarship_data)
    
    @staticmethod
    def _format_user_profile(user_profile: Dict[str, Any]) -> str:
        """
        Format user profile data for prompt context
        
        Args:
            user_profile: User profile dictionary
            
        Returns:
            Formatted profile string
        """
        if not user_profile:
            return "No profile data available yet. Learn about the user through conversation."
        
        # Extract key profile information
        profile_lines = []
        
        # Basic info
        if user_profile.get('displayName'):
            profile_lines.append(f"Name: {user_profile['displayName']}")
        
        if user_profile.get('age'):
            profile_lines.append(f"Age: {user_profile['age']}")
        
        if user_profile.get('educationLevel'):
            profile_lines.append(f"Education Level: {user_profile['educationLevel']}")
        
        # Career profile
        career_profile = user_profile.get('careerProfile', {})
        if career_profile:
            if career_profile.get('career_interests'):
                interests = ', '.join(career_profile['career_interests'][:5])
                profile_lines.append(f"Career Interests: {interests}")
            
            if career_profile.get('skills_identified'):
                skills = ', '.join(career_profile['skills_identified'][:5])
                profile_lines.append(f"Skills: {skills}")
            
            if career_profile.get('skill_gaps'):
                gaps = ', '.join(career_profile['skill_gaps'][:3])
                profile_lines.append(f"Areas to Improve: {gaps}")
            
            if career_profile.get('experience_level'):
                profile_lines.append(f"Experience Level: {career_profile['experience_level']}")
            
            if career_profile.get('personality_traits'):
                traits = ', '.join(career_profile['personality_traits'][:3])
                profile_lines.append(f"Personality Traits: {traits}")
        
        # Psychometric results
        if user_profile.get('psychometricResults'):
            psycho = user_profile['psychometricResults']
            if psycho.get('topInterests'):
                profile_lines.append(f"Top Interests: {', '.join(psycho['topInterests'][:3])}")
            if psycho.get('personalityType'):
                profile_lines.append(f"Personality Type: {psycho['personalityType']}")
        
        # Recent activity
        if user_profile.get('completedModules'):
            modules = ', '.join(user_profile['completedModules'][:3])
            profile_lines.append(f"Completed Modules: {modules}")
        
        if not profile_lines:
            return "No detailed profile data available yet. Learn about the user through conversation."
        
        return '\n'.join(profile_lines)
