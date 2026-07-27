import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import WhatsApp from "../ui/WhatsApp";

const Layout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
      <WhatsApp />
    </>
  );
};

export default Layout;