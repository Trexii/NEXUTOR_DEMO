import os
from dotenv import load_dotenv
from google import genai

# Load environment variables
load_dotenv()

print("\n--- Testing gemini-2.0-flash ---")
try:
    model = genai.GenerativeModel('gemini-2.0-flash')
    response = model.generate_content("Hello")
    print(f"✅ Success! Response: {response.text}")
except Exception as e:
    print(f"❌ Error with gemini-1.5-flash: {e}")

try:
    print("\n--- Testing gemini-pro ---")
    model = genai.GenerativeModel('gemini-pro')
    response = model.generate_content("Hello")
    print(f"✅ Success! Response: {response.text}")
except Exception as e:
    print(f"❌ Error with gemini-pro: {e}")
