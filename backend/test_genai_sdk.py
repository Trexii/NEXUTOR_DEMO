from google import genai
import os
from dotenv import load_dotenv

load_dotenv()

api_key = os.getenv('GEMINI_API_KEY')
print(f"API Key present: {bool(api_key)}")

try:
    client = genai.Client(api_key=api_key)
    
    print("\n--- Testing Single Generation ---")
    response = client.models.generate_content(
        model="gemini-3-flash-preview", 
        contents="Hello, this is a test."
    )
    print(f"Response: {response.text}")

    if hasattr(client, 'chats'):
        print("Client has 'chats' attribute.")
        
        # Test history format
        history = [
            {'role': 'user', 'parts': [{'text': 'Hello, act as a career coach.'}]},
            {'role': 'model', 'parts': [{'text': 'I am ready to help.'}]}
        ]
        
        try:
            chat = client.chats.create(model="gemini-3-flash-preview", history=history)
            response = chat.send_message("What can you do?")
            print(f"Chat Response: {response.text}")
        except Exception as e:
            print(f"❌ Error with history: {e}")
    else:
        print("Client does NOT have 'chats' attribute. Checking generation with list.")
        
except Exception as e:
    print(f"❌ Error: {e}")
