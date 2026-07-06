from services.gemini_service import extract_preferences

result = extract_preferences(
    "Hyderabad",
    "Telangana",
    "Biryani"
)

print(result)