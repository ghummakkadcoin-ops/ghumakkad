import { useEffect, useState } from "react"
import { FaBars, FaTimes } from "react-icons/fa"

import {
  FaHome,
  FaHotel,
  FaSuitcaseRolling,
  FaPhoneAlt,
  FaCompass,
} from "react-icons/fa"

import { MdVilla } from "react-icons/md"

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 flex items-center justify-between px-8 py-5 transition-all duration-300 ${
        scrolled
          ? "bg-black/70 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >

      {/* Logo */}
      <h1 className="flex items-center gap-3 text-4xl font-extrabold tracking-wide">

        <FaCompass className="text-yellow-400" />

        <span className="bg-gradient-to-r from-yellow-300 to-orange-500 bg-clip-text text-transparent">
          Ghumakkad
        </span>

      </h1>

      {/* Mobile Menu Button */}
      <button
      className="md:hidden text-2xl text-white"
      onClick={() => setMenuOpen(!menuOpen)}
      >
     {menuOpen ? <FaTimes /> : <FaBars />}
     </button>
      
      {/* Nav Links */}
      <ul className="hidden md:flex gap-8 font-medium items-center">

      <a
      href="#home"
      className="flex items-center gap-2 cursor-pointer text-white hover:text-yellow-300 transition"
      >
     <FaHome />
     Home
     </a>

        <li className="flex items-center gap-2 cursor-pointer text-white hover:text-yellow-300 transition">
          <FaHotel />
          Hotels
        </li>

        <li className="flex items-center gap-2 cursor-pointer text-white hover:text-yellow-300 transition">
          <MdVilla />
          Resorts
        </li>

        <li className="flex items-center gap-2 cursor-pointer text-white hover:text-yellow-300 transition">
          <FaSuitcaseRolling />
          Packages
        </li>

        <a
         href="#contact"
         className="flex items-center gap-2 cursor-pointer text-white hover:text-yellow-300 transition"
         >
         <FaPhoneAlt />
         Contact
        </a>

      </ul>

       {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-black/95 backdrop-blur-md flex flex-col items-center gap-6 py-8 md:hidden">

          <a
            href="#home"
            className="text-white hover:text-yellow-300 transition"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </a>

          <a
            href="#stays"
            className="text-white hover:text-yellow-300 transition"
            onClick={() => setMenuOpen(false)}
          >
            Hotels
          </a>

          <a
            href="#stays"
            className="text-white hover:text-yellow-300 transition"
            onClick={() => setMenuOpen(false)}
          >
            Resorts
          </a>

          <a
            href="#stays"
            className="text-white hover:text-yellow-300 transition"
            onClick={() => setMenuOpen(false)}
          >
            Packages
          </a>

          <a
            href="#contact"
            className="text-white hover:text-yellow-300 transition"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </a>

        </div>
      )}
    </nav>
    
  )
}

export default Navbar