"""
Career Counseling Prompts Package
Modular prompt system for different career modules
"""

from .modules import MODULES
from .mock_interview import get_mock_interview_prompt, get_mock_interview_welcome
from .resume_building import get_resume_building_prompt, get_resume_building_welcome
from .career_exploration import get_career_exploration_prompt, get_career_exploration_welcome
from .skills_assessment import get_skills_assessment_prompt, get_skills_assessment_welcome
from .networking_skills import get_networking_skills_prompt, get_networking_skills_welcome
from .salary_negotiation import get_salary_negotiation_prompt, get_salary_negotiation_welcome
from .scholarship_counselor import get_scholarship_prompt, get_scholarship_welcome

# Map module IDs to their prompt functions
PROMPT_FUNCTIONS = {
    'mock_interview': get_mock_interview_prompt,
    'resume_building': get_resume_building_prompt,
    'career_exploration': get_career_exploration_prompt,
    'skills_assessment': get_skills_assessment_prompt,
    'networking_skills': get_networking_skills_prompt,
    'salary_negotiation': get_salary_negotiation_prompt,
    'scholarship_counselor': get_scholarship_prompt,

}

WELCOME_FUNCTIONS = {
    'mock_interview': get_mock_interview_welcome,
    'resume_building': get_resume_building_welcome,
    'career_exploration': get_career_exploration_welcome,
    'skills_assessment': get_skills_assessment_welcome,
    'networking_skills': get_networking_skills_welcome,
    'salary_negotiation': get_salary_negotiation_welcome,
    'scholarship_counselor': get_scholarship_welcome,
}

def get_system_prompt(user_name, module, user_profile):
    """
    Generate module-specific system prompt
    
    Args:
        user_name: User's preferred name
        module: Dict with module information
        user_profile: Dict with user's career profile
    
    Returns:
        Formatted system prompt string
    """
    module_id = module['id']
    
    if module_id in PROMPT_FUNCTIONS:
        return PROMPT_FUNCTIONS[module_id](user_name, module, user_profile)
    else:
        return f"You are Coach, helping {user_name} with {module['title']}."

def get_welcome_message(user_name, module):
    """
    Generate personalized welcome message for module
    
    Args:
        user_name: User's preferred name
        module: Dict with module information
    
    Returns:
        Welcome message string
    """
    module_id = module['id']
    
    if module_id in WELCOME_FUNCTIONS:
        return WELCOME_FUNCTIONS[module_id](user_name)
    else:
        return f"Hey {user_name}! 👋 Let's work on {module['title']} together!"

def get_error_message():
    """Generic error message"""
    return "Oops! Something went wrong. Mind trying that again?"
