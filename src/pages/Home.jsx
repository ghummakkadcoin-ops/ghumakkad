import Hero from "../components/sections/Hero";
import FeaturedHotels from "../components/sections/FeaturedHotels";
import WhyChoose from "../components/sections/WhyChoose";
import Explore from "../components/sections/Explore";
import Stats from "../components/sections/Stats";
import Moments from "../components/sections/Moments";

const Home = () => {
  return (
    <>
      <Hero />
      <Explore />
      <FeaturedHotels />
      <Stats />
      <Moments />
      <WhyChoose />
    </>
  );
};

export default Home;