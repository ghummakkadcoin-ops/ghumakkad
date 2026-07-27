import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import HotelCard from "../cards/HotelCard";
import { hotels } from "../../data/hotels";

const FeaturedHotels = () => {
  const featuredHotels = hotels.slice(0, 3);

  return (
    <section className="py-24 bg-[#F8F5F0]">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between mb-12"
        >
          <div>
            <p className="text-[#D4AF37] font-semibold uppercase tracking-widest">
              Stay With Comfort
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-[#1B4332] mt-2">
              Featured Hotels
            </h2>

            <p className="text-gray-600 mt-4 max-w-2xl">
              Handpicked hotels across Ramtek, Pench and Khindsi offering
              comfort, great hospitality and memorable stays.
            </p>
          </div>

          <Link
            to="/hotels"
            className="mt-6 md:mt-0 bg-[#1B4332] hover:bg-[#143524] text-white px-6 py-3 rounded-xl transition duration-300"
          >
            View All Hotels →
          </Link>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredHotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturedHotels;