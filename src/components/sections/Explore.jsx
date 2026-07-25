import hotel from "../../assets/hotel.jpg"
import resort from "../../assets/resort.jpg"
import packageImg from "../../assets/package.jpg"
import {
  FaHotel,
  FaUmbrellaBeach,
  FaMapMarkedAlt,
} from "react-icons/fa"

import { motion } from "framer-motion"

function Explore() {
const cards = [
    
  {
    title: "Hotels",
    desc: "Comfortable stays for every traveler.",
    image: hotel,
    icon: <FaHotel />,
  },

  {
    title: "Resorts",
    desc: "Luxury nature escapes around Pench & Khindsi.",
    image: resort,
    icon: <FaUmbrellaBeach />,
  },

  {
    title: "Packages",
    desc: "Safari, trekking & complete travel experiences.",
    image: packageImg,
    icon: <FaMapMarkedAlt />,
  },
]

  return (
    <section 
      id="stays"
     className="bg-[#111] py-24 px-6 md:px-16 text-white">

      <div className="text-center mb-16">
        <h2 className="text-5xl font-bold mb-4">
          Explore Ghumakkad
        </h2>

        <p className="text-gray-400 text-lg">
          Choose your perfect travel experience
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        
        {cards.map((card, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.03 }}
            className="relative h-[450px] rounded-3xl overflow-hidden group cursor-pointer"
          >
            {/* Background Image */}
            <img
              src={card.image}
              alt={card.title}
              className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50"></div>

            {/* Content */}
            <div className="absolute bottom-0 p-8 z-10">
              
              <div className="flex items-center gap-3 mb-3 text-yellow-400 text-2xl">
  {card.icon}

  <h3 className="text-4xl font-bold text-white">
    {card.title}
  </h3>
</div>

              <p className="text-gray-200 mb-6">
                {card.desc}
              </p>

              <button className="bg-yellow-400 text-black px-6 py-3 rounded-full font-semibold hover:scale-105 transition">
                Explore Now
              </button>

            </div>
          </motion.div>
        ))}

      </div>
    </section>
  )
}

export default Explore