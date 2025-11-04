import React, { useEffect } from "react";
import { HelmetProvider } from "react-helmet-async";
import Header from "./Header";
import Hero from "./Hero";
import About from "./About";
import Services from "./Services";
import WhatWeBuild from "./WhatWeBuild";
import HelpYouDecide from "./HelpYouDecide";
import Contact from "./Contact";
import Footer from "./Footer";
import "./App.css";

function App() {
  // ✅ Scroll to top when app loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <HelmetProvider>
      {/* ✅ Global SEO fallback meta */}
      <div className="App bg-white text-gray-900 overflow-x-hidden">
        <header>
          <Header />
        </header>

        <main>
          <Hero />
          <About />
          <Services />
          <WhatWeBuild />
          <HelpYouDecide />
          <Contact />
        </main>

        <footer>
          <Footer />
        </footer>
      </div>
    </HelmetProvider>
  );
}

export default App;
