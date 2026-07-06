import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import API from "../services/api";

function SearchBar({ setRestaurants }) {

  const [city, setCity] = useState("Hyderabad");
  const [cuisine, setCuisine] = useState("all");

  const searchRestaurants = async () => {
    try {

      const res = await API.get("/restaurants", {
        params: {
          city,
          cuisine,
        },
      });

      setRestaurants(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="-mt-24 relative z-20">

      <div
        className="max-w-6xl mx-auto bg-white rounded-3xl
        shadow-2xl p-8"
      >

        <h2 className="text-4xl font-bold text-center mb-8">
          Find Your Perfect Restaurant
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <select
            value={cuisine}
            onChange={(e) => setCuisine(e.target.value)}
            className="border-2 border-gray-300 rounded-xl
            px-5 py-4 text-lg focus:outline-none
            focus:border-orange-500"
          >
            <option value="all">All</option>
            <option value="Chinese">Chinese</option>
            <option value="Biryani">Biryani</option>
            <option value="Italian">Italian</option>
            <option value="South Indian">South Indian</option>
            <option value="North Indian">North Indian</option>
            <option value="Pizza">Pizza</option>
            <option value="Burger">Burger</option>
          </select>

          <input
            type="text"
            placeholder="Enter City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="border-2 border-gray-300 rounded-xl
            px-5 py-4 text-lg focus:outline-none
            focus:border-orange-500"
          />

          <button
            onClick={searchRestaurants}
            className="bg-orange-500 hover:bg-orange-600
            text-white rounded-xl text-lg
            font-semibold flex items-center
            justify-center gap-3 transition"
          >
            <FaSearch />
            Search
          </button>

        </div>

      </div>

    </div>
  );
}

export default SearchBar;