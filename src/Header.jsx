import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Menu, X } from "lucide-react";
import logo from "./assets/logo.png"; // ✅ Adjust path as needed

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  // ✅ Sticky shadow effect when scrolling
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* ✅ SEO Helmet for Brand Consistency */}
      <Helmet>
        <title>NeoZync Technologies | App, Web & Automation Experts</title>
        <meta
          name="description"
          content="NeoZync Technologies is a professional app and software development company building Android apps, web solutions, and AI automation bots for growing businesses."
        />
        <meta
          name="keywords"
          content="NeoZync Technologies, Android App Development, Web App Development, Software Company India, AI Bots, Automation, Fintech Apps, ERP Software"
        />
        <meta property="og:title" content="NeoZync Technologies" />
        <meta
          property="og:description"
          content="Build Android apps, web apps, and automation software with NeoZync Technologies — India's trusted tech partner."
        />
        <meta property="og:image" content="/logo.png" />
        <meta property="og:url" content="https://www.neozync.com" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://www.neozync.com" />
      </Helmet>

      {/* ✅ Header Section */}
      <header
        role="banner"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 shadow-md backdrop-blur-lg border-b border-gray-200"
            : "bg-white/70 backdrop-blur-md"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          {/* --- Logo Section --- */}
          <a
            href="#home"
            className="flex items-center space-x-3"
            aria-label="NeoZync Technologies Home"
          >
            <img
              src={logo}
              alt="NeoZync Technologies Logo"
              className="w-10 h-10 object-contain rounded-lg shadow-sm"
              loading="lazy"
            />
            <h1 className="text-xl md:text-2xl font-bold text-gray-900 tracking-tight">
              NeoZync{" "}
              <span className="bg-gradient-to-r from-violet-500 to-orange-400 bg-clip-text text-transparent">
                Technologies
              </span>
            </h1>
          </a>

          {/* --- Desktop Navigation --- */}
          <nav
            className="hidden md:flex space-x-10 font-medium text-gray-700"
            role="navigation"
            aria-label="Main Navigation"
          >
            <a
              href="#about"
              className="hover:text-violet-600 transition-colors"
            >
              About
            </a>
            <a
              href="#services"
              className="hover:text-violet-600 transition-colors"
            >
              Services
            </a>
            <a
              href="#build"
              className="hover:text-violet-600 transition-colors"
            >
              What We Build
            </a>
            <a href="#help" className="hover:text-violet-600 transition-colors">
              Help You Decide
            </a>
            <a
              href="#contact"
              className="hover:text-violet-600 transition-colors"
            >
              Contact
            </a>
          </nav>

          {/* --- CTA Button (Desktop) --- */}
          <a
            href="https://wa.me/9165880140"
            target="_blank"
            rel="noreferrer"
            aria-label="Get project quote on WhatsApp"
            className="hidden md:inline-block bg-gradient-to-r from-violet-500 to-orange-400 text-white px-5 py-2 rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all font-medium"
          >
            Get Quote
          </a>

          {/* --- Mobile Menu Toggle --- */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 text-gray-700 hover:text-violet-600 transition"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* --- Mobile Dropdown Menu --- */}
        {isOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-md shadow-lg border-t border-gray-200 absolute w-full left-0">
            <nav
              className="flex flex-col items-center py-4 space-y-4 font-medium text-gray-700"
              role="navigation"
              aria-label="Mobile Navigation"
            >
              <a
                href="#about"
                onClick={toggleMenu}
                className="hover:text-violet-600"
              >
                About
              </a>
              <a
                href="#services"
                onClick={toggleMenu}
                className="hover:text-violet-600"
              >
                Services
              </a>
              <a
                href="#build"
                onClick={toggleMenu}
                className="hover:text-violet-600"
              >
                What We Build
              </a>
              <a
                href="#help"
                onClick={toggleMenu}
                className="hover:text-violet-600"
              >
                Help You Decide
              </a>
              <a
                href="#contact"
                onClick={toggleMenu}
                className="hover:text-violet-600"
              >
                Contact
              </a>
              <a
                href="https://wa.me/9165880140"
                target="_blank"
                rel="noreferrer"
                className="mt-2 bg-gradient-to-r from-violet-500 to-orange-400 text-white px-5 py-2 rounded-xl shadow-md hover:scale-105 transition-all"
              >
                Get Quote
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
