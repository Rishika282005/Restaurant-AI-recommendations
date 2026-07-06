import RestaurantCard from "./RestaurantCard";

function RestaurantList({ restaurants }) {

  return (

    <section className="max-w-7xl mx-auto px-6 py-20">

      <h2 className="text-4xl font-bold text-center">
        ⭐ Restaurants
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mt-14">

        {restaurants.length === 0 ? (

          <p className="text-center col-span-3 text-gray-500">
            Search for restaurants above.
          </p>

        ) : (

          restaurants.map((restaurant) => (

            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
            />

          ))

        )}

      </div>

    </section>

  );

}

export default RestaurantList;