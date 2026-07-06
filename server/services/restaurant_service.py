import requests
from config import Config

API_KEY = Config.GEOAPIFY_API_KEY

def get_restaurants(city, cuisine):

    geo_url = (
        f"https://api.geoapify.com/v1/geocode/search?"
        f"text={city},India"
        f"&apiKey={API_KEY}"
    )

    geo_response = requests.get(geo_url).json()

    if not geo_response.get("features"):
        return []

    lat = geo_response["features"][0]["properties"]["lat"]
    lon = geo_response["features"][0]["properties"]["lon"]

    places_url = (
        f"https://api.geoapify.com/v2/places?"
        f"categories=catering.restaurant"
        f"&filter=circle:{lon},{lat},10000"
        f"&limit=20"
        f"&apiKey={API_KEY}"
    )

    response = requests.get(places_url)

    places = response.json()

    restaurants = []

    for item in places.get("features", []):

        props = item["properties"]

        restaurants.append({

            "id": props.get("place_id"),

            "name": props.get("name", "Restaurant"),

            "city": city,

            "address": props.get("formatted", ""),

            "rating": "N/A",

            "price": "N/A",

            "cuisine": cuisine,

            "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",

            "lat": props.get("lat"),

            "lon": props.get("lon")

        })

    return restaurants