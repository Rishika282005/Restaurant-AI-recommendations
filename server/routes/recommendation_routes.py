from flask import Blueprint, jsonify, request
from services.recommendation_service import get_ai_recommendations

api = Blueprint("api", __name__)

@api.route("/")
def home():
    return jsonify({"message": "Restaurant AI Backend Running"})

@api.route("/restaurants")
def restaurants():

    city = request.args.get("city")
    cuisine = request.args.get("cuisine", "all")

    if not city:
        return jsonify({"error": "City required"}), 400

    data = get_ai_recommendations(city, cuisine)

    return jsonify(data)