import moment1 from "../../assets/moment1 (1).jpg"
import moment2 from "../../assets/moment1 (2).jpg"
import moment3 from "../../assets/moment1 (3).jpg"
import moment4 from "../../assets/moment1 (4).jpg"

import { motion } from "framer-motion"

function Moments() {
  const images = [moment1, moment2, moment3, moment4]

  return (
    <section className="bg-[#0a0a0a] text-white py-24 px-6 md:px-16">

      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="text-5xl font-bold mb-4">
          Captured Moments
        </h2>

        <p className="text-gray-400 text-lg">
          Memories created with Ghumakkad experiences
        </p>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        {images.map((img, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.03 }}
            className="overflow-hidden rounded-3xl cursor-pointer"
          >
            <img
              src={img}
              alt="moment"
              className="w-full h-[400px] object-cover hover:scale-110 transition duration-700"
            />
          </motion.div>
        ))}

      </div>
    </section>
  )
}

export default Moments