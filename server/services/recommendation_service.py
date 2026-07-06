from services.restaurant_service import get_restaurants
from services.gemini_service import recommend_restaurants


def get_ai_recommendations(city, cuisine):

    restaurants = get_restaurants(city, cuisine)

    if cuisine.lower() == "all":
        for restaurant in restaurants:
            restaurant["reason"] = "Popular restaurant in this city."
        return restaurants

    ai_results = recommend_restaurants(cuisine, restaurants)

    final_restaurants = []

    for ai in ai_results:

        for restaurant in restaurants:

            if ai["name"].lower() in restaurant["name"].lower() or restaurant["name"].lower() in ai["name"].lower():

                restaurant["reason"] = ai["reason"]

                final_restaurants.append(restaurant)
                
    print("Geoapify Restaurants")
    print(restaurants)

    print("Gemini Output")
    print(ai_results)

    print("Final Results")
    print(final_restaurants)

    return final_restaurants