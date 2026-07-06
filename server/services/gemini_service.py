import json
from google import genai
from config import Config

client = genai.Client(
    api_key=Config.GEMINI_API_KEY
)


def recommend_restaurants(cuisine, restaurants):

    restaurant_names = []

    for restaurant in restaurants:

       restaurant_names.append({

         "name": restaurant["name"],

         "address": restaurant["address"]

       })

    prompt = f"""
You are an Indian restaurant recommendation AI.

The user selected:

Cuisine: {cuisine}

Below are restaurants returned by Geoapify.

{restaurant_names}

Choose ONLY restaurants that are likely to serve {cuisine}.

Return ONLY JSON.

Example:

[
    {{
        "name":"Mainland China",
        "reason":"One of the best Chinese restaurants."
    }},
    {{
        "name":"Blue Fox",
        "reason":"Popular Chinese cuisine."
    }}
]

If none match, return [].
"""

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt
    )

    text = response.text.strip()

    text = text.replace("```json", "")
    text = text.replace("```", "")

    return json.loads(text)