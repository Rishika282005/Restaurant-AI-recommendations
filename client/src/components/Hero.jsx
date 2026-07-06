function Hero() {
  return (
    <section className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 pt-36 pb-40">

      <div className="max-w-7xl mx-auto px-8">

        <div className="grid md:grid-cols-2 gap-10 items-center">

          <div>

            <h1 className="text-6xl font-extrabold text-white leading-tight">

              Discover India's

              <span className="block text-yellow-300">

                Best Restaurants

              </span>

            </h1>

            <p className="text-white text-xl mt-6 leading-8">

              Find restaurants based on cuisine,
              city and state.

              Get AI recommendations instantly.

            </p>

            <button className="mt-8 bg-white text-orange-600 font-bold px-8 py-4 rounded-xl hover:scale-105 transition">

              Explore Now

            </button>

          </div>

          <div>

            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800"
              className="rounded-3xl shadow-2xl"
              alt="Restaurant"
            />

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;