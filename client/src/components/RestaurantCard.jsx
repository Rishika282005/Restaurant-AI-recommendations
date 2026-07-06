import {
  FaHeart,
  FaMapMarkerAlt,
  FaStar,
} from "react-icons/fa";

function RestaurantCard({ restaurant }) {
  return (
    <div
      className="bg-white rounded-3xl overflow-hidden
      shadow-xl
      hover:shadow-2xl
      hover:-translate-y-3
      transition duration-300"
    >
      <img
        src={restaurant.image}
        alt={restaurant.name}
        className="w-full h-56 object-cover"
      />

      <div className="p-6">

        <div className="flex justify-between items-center">

          <h2 className="text-2xl font-bold">
            {restaurant.name}
          </h2>

          <button className="text-red-500 hover:scale-125 transition">
            <FaHeart />
          </button>

        </div>

        <div className="flex items-center gap-2 mt-3">
          <FaStar className="text-yellow-500" />
          <span>{restaurant.rating}</span>
        </div>

        <p className="mt-3 text-gray-600">
          🍽 {restaurant.cuisine}
        </p>

        <p className="text-gray-600">
          📍 {restaurant.address}
        </p>

        <p className="mt-3 font-bold text-orange-600">
          {restaurant.price}
        </p>

        {/* AI Recommendation */}
        {restaurant.reason && (
          <div className="mt-4 p-3 bg-green-100 rounded-xl">
            <p className="text-green-800 font-medium">
              🤖 {restaurant.reason}
            </p>
          </div>
        )}

        <a
          href={`https://www.google.com/maps?q=${restaurant.lat},${restaurant.lon}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 w-full bg-orange-500
          text-white
          rounded-xl
          py-3
          hover:bg-orange-600
          transition
          flex
          justify-center
          items-center
          gap-3"
        >
          <FaMapMarkerAlt />
          View on Maps
        </a>

      </div>
    </div>
  );
}

export default RestaurantCard;