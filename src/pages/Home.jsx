import { HelmetProvider } from "react-helmet-async";
import Header from "../Header";
import Hero from "../Hero";
import About from "../About";
import Services from "../Services";
import WhatWeBuild from "../WhatWeBuild";
import HelpYouDecide from "../HelpYouDecide";
import Contact from "../Contact";
import Footer from "../Footer";
import Navbar from "../Header";
import HomePage from "./HomePage";
const Home = () => {
  return (
    <>
      <HelmetProvider>
        {/* ✅ Global SEO fallback meta */}
        <div className="App bg-white text-gray-900 overflow-x-hidden">
          <header>
           <Navbar/>
          </header>

          <main>
            {/* <Hero />
            <About />
            <Services />
            <WhatWeBuild />
            <HelpYouDecide />
            <Contact /> */}
            <HomePage/>
          </main>

          <footer>
            <Footer />
          </footer>
        </div>
      </HelmetProvider>
    </>
  );
};

export default Home;
