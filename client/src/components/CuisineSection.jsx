import {
  FaPizzaSlice,
  FaHamburger,
  FaIceCream,
  FaFish,
} from "react-icons/fa";

import { GiNoodles, GiChickenOven } from "react-icons/gi";

const cuisines = [
  {
    name: "Pizza",
    icon: <FaPizzaSlice size={40} />,
    color: "from-red-400 to-red-600",
  },
  {
    name: "Biryani",
    icon: <GiChickenOven size={40} />,
    color: "from-yellow-400 to-orange-500",
  },
  {
    name: "Chinese",
    icon: <GiNoodles size={40} />,
    color: "from-green-400 to-green-600",
  },
  {
    name: "Burger",
    icon: <FaHamburger size={40} />,
    color: "from-orange-400 to-red-500",
  },
  {
    name: "Sea Food",
    icon: <FaFish size={40} />,
    color: "from-cyan-400 to-blue-500",
  },
  {
    name: "Desserts",
    icon: <FaIceCream size={40} />,
    color: "from-pink-400 to-pink-600",
  },
];

function CuisineSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">

      <h2 className="text-4xl font-bold text-center">
        🍽 Popular Cuisines
      </h2>

      <p className="text-center text-gray-500 mt-3">
        Explore your favourite cuisines
      </p>

      <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6 mt-14">

        {cuisines.map((item, index) => (
          <div
            key={index}
            className={`bg-gradient-to-br ${item.color}
            text-white rounded-3xl p-8
            shadow-xl
            hover:-translate-y-3
            hover:scale-105
            transition
            duration-300
            cursor-pointer
            text-center`}
          >
            <div className="flex justify-center">
              {item.icon}
            </div>

            <h3 className="mt-5 text-xl font-bold">
              {item.name}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CuisineSection;