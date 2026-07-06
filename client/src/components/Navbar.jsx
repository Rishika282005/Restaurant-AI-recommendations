import { FaUtensils } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="fixed w-full top-0 bg-white shadow-md z-50">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        <div className="flex items-center gap-3">

          <div className="bg-orange-500 text-white p-3 rounded-full">
            <FaUtensils />
          </div>

          <div>

            <h1 className="text-2xl font-bold">
              Restaurant AI
            </h1>

            <p className="text-gray-500 text-sm">
              Discover Amazing Food
            </p>

          </div>

        </div>

        <ul className="hidden md:flex gap-8 text-gray-700 font-medium">

          <li className="hover:text-orange-500 cursor-pointer transition">
            Home
          </li>

          <li className="hover:text-orange-500 cursor-pointer transition">
            Explore
          </li>

          <li className="hover:text-orange-500 cursor-pointer transition">
            Favorites
          </li>

          <li className="hover:text-orange-500 cursor-pointer transition">
            About
          </li>

        </ul>

      </div>

    </nav>
  );
}

export default Navbar;