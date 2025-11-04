import React from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <>
      {/* ✅ SEO Helmet */}
      <Helmet>
        <title>
          NeoZync Technologies | App, Web & AI Automation Development Company
        </title>
        <meta
          name="description"
          content="NeoZync Technologies builds high-quality Android apps, web platforms, and AI automation solutions for startups, enterprises, and businesses worldwide. Fast delivery, modern design, and powerful performance."
        />
        <meta
          name="keywords"
          content="NeoZync Technologies, Android App Development, Web Development, AI Bots, Automation, Custom Software, Fintech App Development, ERP Solutions, SaaS Apps"
        />
        <meta property="og:title" content="NeoZync Technologies | App, Web & AI Automation Experts" />
        <meta
          property="og:description"
          content="Smart Apps. Scalable Systems. Powerful Bots. NeoZync helps businesses grow with modern software and AI automation solutions."
        />
        <meta property="og:image" content="/logo.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.neozync.com" />
        <link rel="canonical" href="https://www.neozync.com" />
      </Helmet>

      {/* ✅ Hero Section */}
      <section
        id="hero"
        className="min-h-[90vh] flex flex-col justify-center items-center text-center bg-gradient-to-br from-violet-600 via-purple-500 to-orange-400 text-white px-6 relative overflow-hidden"
        aria-labelledby="hero-heading"
      >
        {/* Background Glow */}
        <div className="absolute w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl top-10 left-10 animate-pulse" />
        <div className="absolute w-[400px] h-[400px] bg-white/10 rounded-full blur-3xl bottom-0 right-0 animate-pulse" />

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 max-w-3xl"
        >
          <h1
            id="hero-heading"
            className="text-5xl md:text-6xl font-bold mb-6 drop-shadow-md leading-tight"
          >
            Welcome to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-200">
              NeoZync Technologies
            </span>
          </h1>

          <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-8 max-w-2xl mx-auto">
            <strong>NeoZync Technologies</strong> is a leading{" "}
            <em>software development company</em> delivering{" "}
            <strong>Android apps</strong>, <strong>web solutions</strong>, and{" "}
            <strong>AI-powered automation</strong> to help businesses grow faster
            and smarter. We turn your ideas into beautiful, scalable products.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#services"
              aria-label="Explore our development services"
              className="px-8 py-3 bg-white text-violet-600 font-semibold rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition-all"
            >
              Explore Services
            </a>
            <a
              href="https://wa.me/9165880140"
              target="_blank"
              rel="noreferrer"
              aria-label="Chat with NeoZync on WhatsApp"
              className="px-8 py-3 border-2 border-white text-white rounded-xl hover:bg-white hover:text-violet-600 font-semibold transition-all"
            >
              Chat on WhatsApp
            </a>
          </div>

          {/* Trust Line / Social Proof */}
          <p className="mt-10 text-sm text-white/80">
            🚀 Trusted by startups and growing businesses across India.
          </p>
        </motion.div>
      </section>
    </>
  );
};

export default Hero;
