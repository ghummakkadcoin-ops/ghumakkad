import pench from "../../assets/pench.jpg"
import khindsi from "../../assets/khindsi.jpg"
import ramtek from "../../assets/ramtek.jpg"

import { motion } from "framer-motion"

function Destinations() {
  const places = [
    {
      title: "Pench",
      image: pench,
      desc: "Wildlife safaris and jungle adventures.",
    },

    {
      title: "Khindsi",
      image: khindsi,
      desc: "Peaceful lakeside escapes and boating.",
    },

    {
      title: "Ramtek",
      image: ramtek,
      desc: "Historic temples and scenic hill views.",
    },
  ]

  return (
    <section className="bg-black text-white py-24 px-6 md:px-16">

      <div className="text-center mb-16">
        <h2 className="text-5xl font-bold mb-4">
          Featured Destinations
        </h2>

        <p className="text-gray-400 text-lg">
          Explore the beauty around Pench & Ramtek
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">

        {places.map((place, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -10 }}
            className="overflow-hidden rounded-3xl bg-[#111] group"
          >

            <div className="overflow-hidden h-[300px]">
              <img
                src={place.image}
                alt={place.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />
            </div>

            <div className="p-6">
              <h3 className="text-3xl font-bold mb-3">
                {place.title}
              </h3>

              <p className="text-gray-400 mb-5">
                {place.desc}
              </p>

              <button className="text-yellow-400 font-semibold hover:translate-x-2 transition">
                Explore →
              </button>
            </div>

          </motion.div>
        ))}

      </div>
    </section>
  )
}

export default Destinations