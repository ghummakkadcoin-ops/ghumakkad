import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaHome,
  FaHotel,
  FaSuitcaseRolling,
  FaPhoneAlt,
} from "react-icons/fa";
import { MdVilla } from "react-icons/md";

import logo from "../../assets/logo.png";

const navItems = [
  {
    name: "Home",
    path: "/",
    icon: <FaHome />,
  },
  {
    name: "Hotels",
    path: "/hotels",
    icon: <FaHotel />,
  },
  {
    name: "Resorts",
    path: "/resorts",
    icon: <MdVilla />,
  },
  {
    name: "Restaurants",
    path: "/restaurants",
    icon: "🍽️",
  },
  {
    name: "Packages",
    path: "/packages",
    icon: <FaSuitcaseRolling />,
  },
  {
    name: "Contact",
    path: "/contact",
    icon: <FaPhoneAlt />,
  },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Navbar background on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [menuOpen]);

  // Close menu using Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/80 backdrop-blur-xl shadow-xl"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">

        {/* ================= Logo ================= */}

        <NavLink
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-3"
        >
          <img
            src={logo}
            alt="Ghumakkad Logo"
            className="h-11 sm:h-12 md:h-14 w-auto object-contain"
          />

          <span className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-yellow-300 via-yellow-400 to-orange-500 bg-clip-text text-transparent">
            Ghumakkad
          </span>
        </NavLink>

        {/* ============== Desktop Menu ============== */}

        <ul className="hidden md:flex items-center gap-8">

          {navItems.map((item) => (

            <li key={item.path}>

              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `relative flex items-center gap-2 font-medium transition-all duration-300

                  ${
                    isActive
                      ? "text-yellow-400"
                      : "text-white hover:text-yellow-300"
                  }

                  after:absolute
                  after:left-0
                  after:-bottom-2
                  after:h-[2px]
                  after:bg-yellow-400
                  after:transition-all
                  after:duration-300

                  ${
                    isActive
                      ? "after:w-full"
                      : "after:w-0 hover:after:w-full"
                  }
                  `
                }
              >
                <span>{item.icon}</span>

                <span>{item.name}</span>

              </NavLink>

            </li>

          ))}

        </ul>

        {/* ============ Mobile Button ============ */}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
          className="md:hidden text-white text-3xl transition-transform duration-300 hover:scale-110"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {/* ================= Mobile Menu ================= */}

      <div
        className={`fixed top-20 left-0 w-full h-[calc(100vh-80px)]
        bg-black/95 backdrop-blur-xl
        flex flex-col justify-center items-center
        gap-8
        md:hidden
        transition-all duration-500

        ${
          menuOpen
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible -translate-y-10"
        }`}
      >        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 text-2xl font-semibold transition-all duration-300 ${
                isActive
                  ? "text-yellow-400 scale-105"
                  : "text-white hover:text-yellow-300 hover:scale-105"
              }`
            }
          >
            <span className="text-3xl">{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;