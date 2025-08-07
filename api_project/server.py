import os
from fastapi import FastAPI
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
from ethical_bot import EthicalConsumerBot
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

# Set API key - REPLACE THIS WITH YOUR NEW API KEY FROM GOOGLE AI STUDIO
api_key = os.getenv("GEMINI_API_KEY") or "AIzaSyBG02M3rzh7rkk7oj4BQPOh3yqTQYw1mvg"
os.environ["GEMINI_API_KEY"] = api_key

app = FastAPI(title="Ethical Consumer Bot")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Ethical Consumer Bot API is running!"}

@app.post("/generate")
async def generate(request: dict):
    try:
        user_prompt = request.get("user_prompt", "")
        
        # Use the real ethical bot
        bot = EthicalConsumerBot()
        response_text = bot.generate(user_prompt)
        
        return {"response": response_text}
    except Exception as e:
        print(f"Error: {e}")
        return {"response": f"Sorry, there was an error: {str(e)}"}

