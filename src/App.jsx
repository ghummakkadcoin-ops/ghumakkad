import Navbar from "./components/layout/Navbar"
import Footer from "./components/layout/Footer"

import Hero from "./components/sections/Hero"
import Explore from "./components/sections/Explore"
import Stats from "./components/sections/Stats"
import Moments from "./components/sections/Moments"

import WhatsApp from "./components/ui/WhatsApp"

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Explore />
      <Stats />
      <Moments />
      <Footer />
      <WhatsApp />
    </>
  )
}

export default App