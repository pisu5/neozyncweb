import React from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Lightbulb, Users, Rocket } from "lucide-react";
import image from "./assets/illus.svg"; // ✅ make sure image path is correct

const About = () => {
  return (
    <>
      {/* ✅ SEO Helmet Configuration */}
      <Helmet>
        <title>About NeoZync Technologies | App, Web & AI Automation Experts</title>
        <meta
          name="description"
          content="NeoZync Technologies is a leading software development company in India specializing in Android apps, web apps, automation bots, and AI-powered business solutions."
        />
        <meta
          name="keywords"
          content="NeoZync Technologies, About NeoZync, Android App Development, Web App Development, AI Automation, Python Bots, Custom Software, Fintech Solutions, ERP Development, Business Automation"
        />
        <meta property="og:title" content="About NeoZync Technologies" />
        <meta
          property="og:description"
          content="We help startups and enterprises build scalable Android apps, intelligent bots, and cloud-ready business software."
        />
        <meta property="og:image" content="/logo.png" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://www.neozync.com/about" />
      </Helmet>

      {/* ✅ About Section */}
      <section
        id="about"
        className="py-20 bg-white relative overflow-hidden"
        aria-labelledby="about-heading"
      >
        {/* Background Blur Effects */}
        <div className="absolute w-72 h-72 bg-violet-200/40 blur-3xl rounded-full -top-10 -left-10" />
        <div className="absolute w-72 h-72 bg-orange-200/40 blur-3xl rounded-full bottom-0 right-0" />

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2
              id="about-heading"
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              About <span className="text-violet-600">NeoZync Technologies</span>
            </h2>

            <p className="text-gray-700 leading-relaxed mb-6">
              <strong>NeoZync Technologies</strong> is a next-generation{" "}
              <em>software development company</em> delivering{" "}
              <strong>Android app development</strong>,{" "}
              <strong>web applications</strong>,{" "}
              <strong>automation bots</strong>, and{" "}
              <strong>AI-powered business tools</strong>.  
              We help startups, SMEs, and enterprises streamline operations,
              boost productivity, and save costs through intelligent digital solutions.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              With expertise across technologies like <strong>Firebase</strong>,
              <strong> React</strong>, <strong>Python</strong>, and{" "}
              <strong>Cloud Services</strong>, our mission is to build
              scalable, creative, and business-focused products that
              accelerate growth and innovation.
            </p>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Lightbulb className="text-violet-600 w-6 h-6" />
                <span className="text-gray-700 font-medium">
                  Innovative & Scalable Software Solutions
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Users className="text-orange-500 w-6 h-6" />
                <span className="text-gray-700 font-medium">
                  Transparent Communication & Collaboration
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Rocket className="text-violet-600 w-6 h-6" />
                <span className="text-gray-700 font-medium">
                  Fast, Agile, and Future-Ready Project Delivery
                </span>
              </div>
            </div>
          </motion.div>

          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <img
              src={image}
              alt="NeoZync Technologies software development illustration showing app, web, and AI solutions"
              className="w-96 md:w-[420px] rounded-2xl shadow-md"
              loading="lazy"
            />
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default About;
