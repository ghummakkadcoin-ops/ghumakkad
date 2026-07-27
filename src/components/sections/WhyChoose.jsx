import { motion } from "framer-motion";
import {
  FaMapMarkedAlt,
  FaHotel,
  FaHeadset,
  FaLeaf,
} from "react-icons/fa";

const features = [
  {
    icon: <FaMapMarkedAlt size={32} />,
    title: "Local Expertise",
    description:
      "Explore Ramtek, Pench and Khindsi with trusted local knowledge.",
  },
  {
    icon: <FaHotel size={32} />,
    title: "Verified Stays",
    description:
      "Handpicked hotels and resorts for every budget and travel style.",
  },
  {
    icon: <FaHeadset size={32} />,
    title: "Easy Booking",
    description:
      "Quick WhatsApp support for inquiries and reservations.",
  },
  {
    icon: <FaLeaf size={32} />,
    title: "Nature Experiences",
    description:
      "Discover wildlife, temples, lakes and unforgettable journeys.",
  },
];

const WhyChoose = () => {
  return (
    <section className="bg-[#F8F5F0] py-24">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-[#1B4332]">
            Why Choose Ghumakkad?
          </h2>

          <p className="mt-5 text-gray-600 max-w-2xl mx-auto">
            We help travelers discover the best hotels, resorts,
            restaurants and experiences across Ramtek, Pench and
            Khindsi.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity:0, y:40 }}
              whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }}
              transition={{ delay:index*0.15 }}
              className="bg-white rounded-3xl p-8 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all"
            >

              <div className="text-[#D4AF37] mb-6">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold mb-3 text-[#1B4332]">
                {item.title}
              </h3>

              <p className="text-gray-600">
                {item.description}
              </p>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default WhyChoose;