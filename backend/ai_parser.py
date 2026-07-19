import os
import json
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

# Configure the API key
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)

# Define the JSON schema we want
JSON_SCHEMA = """
{
  "patient": {
    "name": "string",
    "age": "string",
    "date": "string",
    "doctor": "string",
    "reportType": "string"
  },
  "summary": "string",
  "mostImportantFinding": "string",
  "results": [
    {
      "name": "string",
      "value": "string",
      "unit": "string",
      "range": "string",
      "status": "normal" | "low" | "high" | "abnormal"
    }
  ],
  "recommendations": [
    "string"
  ],
  "terms": [
    {
      "term": "string",
      "definition": "string"
    }
  ]
}
"""

def parse_medical_text_to_json(raw_text: str) -> dict:
    if not GEMINI_API_KEY or GEMINI_API_KEY == "your_gemini_api_key_here":
        raise ValueError("GEMINI_API_KEY is missing or invalid. Please add it to your .env file.")

    prompt = f"""
    You are an expert medical AI assistant. Your task is to extract structured information from the following raw OCR text of a medical report.
    Output the data strictly in the following JSON schema:
    {JSON_SCHEMA}

    CRITICAL INSTRUCTIONS:
    1. If the Raw Medical Report Text is empty, or if it explicitly says "Error extracting text...", DO NOT invent or hallucinate data. Instead, return an empty string for all fields, and write "Error: Could not read text from document" in the summary.
    2. If a field is not found in the text, leave it as an empty string or empty array.
    3. Ensure "status" is one of: "normal", "low", "high", or "abnormal".
    4. Generate a brief summary (maximum 3 to 4 sentences). Write the summary in very simple, plain English that an elderly person with no medical background can easily understand. Avoid all medical jargon.
    5. Generate a short 'mostImportantFinding' sentence summarizing the most critical aspect to pay attention to.
    6. Generate a few actionable recommendations.
    7. Generate definitions for complex medical terms found in the text (max 3).

    Raw Medical Report Text:
    {raw_text}
    """

    try:
        try:
            model = genai.GenerativeModel(
                model_name="gemini-2.5-flash",
                generation_config={"response_mime_type": "application/json"}
            )
            response = model.generate_content(prompt)
        except Exception as model_error:
            print(f"Initial model failed. Error: {model_error}")
            print(f"Fetching available models to use as fallback...")
            available_models = [m.name for m in genai.list_models() if 'generateContent' in m.supported_generation_methods]
            
            if not available_models:
                raise Exception("No generative models available for this API key.")
            
            response = None
            # Prioritize models with "flash" in the name, but sort to put newer versions first if possible
            sorted_models = sorted(available_models, key=lambda x: "flash" in x.lower(), reverse=True)
            
            for m in sorted_models:
                try:
                    print(f"Trying dynamically found model: {m}")
                    model = genai.GenerativeModel(m)
                    response = model.generate_content(prompt)
                    break # Success! Break out of the loop
                except Exception as fallback_error:
                    print(f"Model {m} failed: {fallback_error}")
                    continue
                    
            if not response:
                raise Exception("All available fallback models failed to generate content.")
                
        text = response.text.strip()
        if text.startswith("```json"):
            text = text[7:]
        if text.startswith("```"):
            text = text[3:]
        if text.endswith("```"):
            text = text[:-3]
            
        structured_data = json.loads(text.strip())
        return structured_data
        
    except Exception as e:
        error_msg = f"Failed to parse document with AI: {str(e)}"
        print(f"Error parsing with Gemini: {e}")
        # fallback to a basic structure if LLM fails
        return {
            "error": error_msg,
            "raw_text": raw_text
        }
