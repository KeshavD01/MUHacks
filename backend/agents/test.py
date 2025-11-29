# simple_test.py
import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")
if not api_key:
    print("❌ GEMINI_API_KEY not set")
    exit(1)

genai.configure(api_key=api_key)

print("🔍 Testing common Gemini models...\n")

# Common model names to test
models_to_test = [
    "gemini-2.0-flash-exp",
    "gemini-1.5-flash", 
    "gemini-1.5-pro",
    "gemini-1.0-pro",
    "gemini-pro",
    "gemini-1.0-pro-vision"
]

working_models = []

for model_name in models_to_test:
    try:
        print(f"Testing: {model_name}...", end=" ")
        model = genai.GenerativeModel(model_name)
        response = model.generate_content("Say 'hello' in one word")
        print("✅ WORKS")
        working_models.append(model_name)
    except Exception as e:
        print(f"❌ FAILED - {str(e)[:80]}")

print(f"\n🎯 WORKING MODELS: {working_models}")

if working_models:
    print(f"\n💡 Use this model in your code: '{working_models[0]}'")