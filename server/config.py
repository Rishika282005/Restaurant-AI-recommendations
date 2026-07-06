from dotenv import load_dotenv
import os

load_dotenv()

class Config:

    GEOAPIFY_API_KEY = os.getenv("GEOAPIFY_API_KEY")

    GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")