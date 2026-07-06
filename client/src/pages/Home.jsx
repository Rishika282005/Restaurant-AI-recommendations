import { useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import RestaurantList from "../components/RestaurantList";

function Home() {

  const [restaurants, setRestaurants] = useState([]);

  return (
    <>
      <Navbar />
      <Hero />

      <SearchBar setRestaurants={setRestaurants} />

      <RestaurantList restaurants={restaurants} />
    </>
  );
}

export default Home;