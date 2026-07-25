import {
  FaInstagram,
  FaFacebook,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa"

function Footer() {
  return (
  <footer id="contact"
    
    className="bg-black text-white pt-20 pb-10 px-6 md:px-16">

      <div className="grid md:grid-cols-4 gap-12">

        {/* Brand */}
        <div>
          <h1 className="text-4xl font-bold text-yellow-400 mb-4">
            Ghumakkad
          </h1>

          <p className="text-gray-400 leading-7">
            Explore hotels, resorts, and unforgettable
            travel packages around Pench, Ramtek & Khindsi.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-2xl font-semibold mb-5">
            Quick Links
          </h2>

          <ul className="space-y-3 text-gray-400">
            <li className="hover:text-yellow-400 cursor-pointer transition">
              Home
            </li>

            <li className="hover:text-yellow-400 cursor-pointer transition">
              Hotels
            </li>

            <li className="hover:text-yellow-400 cursor-pointer transition">
              Resorts
            </li>

            <li className="hover:text-yellow-400 cursor-pointer transition">
              Packages
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-2xl font-semibold mb-5">
            Contact
          </h2>

          <div className="space-y-4 text-gray-400">

            <p className="flex items-center gap-3">
              <FaPhoneAlt />
              +91 9876543210
            </p>

            <p className="flex items-center gap-3">
              <FaWhatsapp />
              WhatsApp Support
            </p>

            <p className="flex items-center gap-3">
              <FaMapMarkerAlt />
              Ramtek, Maharashtra
            </p>

          </div>
        </div>

        {/* Socials */}
        <div>
          <h2 className="text-2xl font-semibold mb-5">
            Follow Us
          </h2>

          <div className="flex gap-5 text-3xl">

            <FaInstagram className="cursor-pointer hover:text-pink-500 transition" />

            <FaFacebook className="cursor-pointer hover:text-blue-500 transition" />

            <FaWhatsapp className="cursor-pointer hover:text-green-500 transition" />

          </div>
        </div>

      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-800 mt-16 pt-6 text-center text-gray-500">
        © 2026 Ghumakkad. All rights reserved.
      </div>

    </footer>
  )
}

export default Footer