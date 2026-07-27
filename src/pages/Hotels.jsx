import { useState } from "react";
import { motion } from "framer-motion";

import HotelCard from "../components/cards/HotelCard";
import { hotels } from "../data/hotels";

const Hotels = () => {
  const [search, setSearch] = useState("");

  const filteredHotels = hotels.filter((hotel) =>
    hotel.name.toLowerCase().includes(search.toLowerCase()) ||
    hotel.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* Hero Section */}
      <section className="h-[50vh] bg-gradient-to-r from-green-900 via-green-700 to-yellow-600 flex items-center justify-center text-white">
        <div className="text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold mb-4"
          >
            Discover Amazing Hotels
          </motion.h1>

          <p className="text-lg text-gray-200">
            Stay in the best hotels across Ramtek, Pench & Khindsi.
          </p>
        </div>
      </section>

      {/* Search */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <input
          type="text"
          placeholder="Search hotels by name or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded-xl px-5 py-4 shadow-md focus:outline-none focus:ring-2 focus:ring-green-600"
        />
      </section>

      {/* Hotel Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredHotels.length > 0 ? (
            filteredHotels.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))
          ) : (
            <p className="text-center text-gray-500 col-span-full">
              No hotels found.
            </p>
          )}
        </motion.div>
      </section>
    </>
  );
};

export default Hotels;