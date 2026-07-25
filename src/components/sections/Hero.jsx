import hero from "../../assets/Hero.jpg"
import { motion } from "framer-motion"

function Hero() {
  return (
    <section id="home"
      className="relative min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${hero})` }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-5 sm:px-6 md:px-10 text-white">
        
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight"
        >
          Escape Into Nature
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-5 max-w-xl md:max-w-2xl text-base sm:text-lg md:text-xl text-gray-200"
        >
          Discover hotels, resorts, and unforgettable
          travel packages around Pench, Ramtek & Khindsi.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-8 flex flex-col sm:flex-row justify-center gap-4 w-full sm:w-auto"
        >
          <button className="bg-yellow-400 text-black px-8 py-3 rounded-full font-semibold hover:scale-105 transition duration-300 w-full sm:w-auto">
            Explore Packages
          </button>

          <a
         href="#stays"
         className="border border-white px-8 py-3 rounded-full hover:bg-white hover:text-black transition duration-300 w-full sm:w-auto"
         >
         Discover Stays
         </a>
         
        </motion.div>
      </div>
    </section>
  )
}

export default Hero