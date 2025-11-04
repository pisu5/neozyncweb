import React from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import {
  Smartphone,
  Bot,
  Building2,
  ShoppingBag,
  Globe,
  BarChart3,
} from "lucide-react";

const projects = [
  {
    icon: <Smartphone className="w-10 h-10 text-violet-600" />,
    title: "Android Apps for Companies",
    desc: "We develop secure, high-performance Android apps — from employee attendance systems to complete enterprise management tools.",
    highlight: "10+ corporate deployments",
  },
  {
    icon: <Bot className="w-10 h-10 text-orange-500" />,
    title: "Automation & AI Bots",
    desc: "We build intelligent bots that reduce manual workload by 10x — automating data extraction, PDF analysis, and reporting workflows.",
    highlight: "Saved clients ₹5+ lakh annually",
  },
  {
    icon: <Building2 className="w-10 h-10 text-violet-600" />,
    title: "Custom ERP & Billing Systems",
    desc: "End-to-end ERP and billing software with inventory, GST, and reporting — scalable across teams, industries, and devices.",
    highlight: "Used in 8+ industries",
  },
  {
    icon: <ShoppingBag className="w-10 h-10 text-orange-500" />,
    title: "E-commerce Websites & Apps",
    desc: "High-converting online stores and e-commerce apps with integrated payments, inventory sync, and admin dashboards.",
    highlight: "Launched 10+ live stores",
  },
  {
    icon: <Globe className="w-10 h-10 text-violet-600" />,
    title: "Company & Portfolio Websites",
    desc: "Elegant, SEO-friendly business websites using React, Next.js, and Tailwind — optimized for lead generation and performance.",
    highlight: "25+ websites delivered",
  },
  {
    icon: <BarChart3 className="w-10 h-10 text-orange-500" />,
    title: "Data Dashboards & Analytics",
    desc: "Real-time business dashboards and analytics tools that transform your raw data into actionable insights.",
    highlight: "Empowering startups & enterprises",
  },
];

const WhatWeBuild = () => {
  return (
    <>
      {/* ✅ SEO Helmet */}
      <Helmet>
        <title>
          What We Build | NeoZync Technologies - Apps, ERP, and Automation Bots
        </title>
        <meta
          name="description"
          content="Explore what NeoZync Technologies builds — from Android apps and automation bots to ERP, fintech, e-commerce, and analytics platforms that power modern businesses."
        />
        <meta
          name="keywords"
          content="NeoZync Technologies, ERP Software, Android App Development, Automation Bots, Fintech App, E-commerce Websites, Data Analytics Dashboard, AI Automation"
        />
        <meta
          property="og:title"
          content="What We Build | NeoZync Technologies"
        />
        <meta
          property="og:description"
          content="We build intelligent, scalable, and secure digital products — ERP systems, automation bots, mobile apps, and web platforms — for startups and enterprises."
        />
        <meta property="og:image" content="/logo.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.neozync.com/build" />
        <link rel="canonical" href="https://www.neozync.com/build" />

        {/* ✅ Schema Markup for Portfolio / Projects */}
        <script type="application/ld+json">{`
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "What We Build - NeoZync Technologies",
            "description": "List of software products and solutions developed by NeoZync Technologies including Android apps, ERP systems, automation bots, and web platforms.",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Android Apps for Companies" },
              { "@type": "ListItem", "position": 2, "name": "Automation & AI Bots" },
              { "@type": "ListItem", "position": 3, "name": "Custom ERP & Billing Systems" },
              { "@type": "ListItem", "position": 4, "name": "E-commerce Websites & Apps" },
              { "@type": "ListItem", "position": 5, "name": "Company & Portfolio Websites" },
              { "@type": "ListItem", "position": 6, "name": "Data Dashboards & Analytics" }
            ]
          }
        `}</script>
      </Helmet>

      {/* ✅ Section Layout */}
      <section
        id="build"
        className="py-24 bg-gray-50 relative overflow-hidden"
        aria-labelledby="build-heading"
      >
        {/* Background Accents */}
        <div className="absolute w-96 h-96 bg-violet-300/20 blur-3xl rounded-full -top-10 -left-10"></div>
        <div className="absolute w-96 h-96 bg-orange-300/20 blur-3xl rounded-full bottom-0 right-0"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.h2
            id="build-heading"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
          >
            What <span className="text-violet-600">We Build</span>
          </motion.h2>

          <p className="text-gray-600 max-w-2xl mx-auto mb-12">
            At <strong>NeoZync Technologies</strong>, we develop everything from{" "}
            <em>automation bots</em> to <em>enterprise-grade ERP systems</em>.
            Our mission is to create digital products that simplify operations,
            reduce costs, and drive growth for businesses.
          </p>

          {/* ✅ Grid of Projects */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((proj, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-8 bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-left border border-transparent hover:border-violet-200"
              >
                <div className="mb-4">{proj.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {proj.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">{proj.desc}</p>
                <span className="inline-block text-sm font-medium text-violet-700 bg-violet-50 rounded-lg px-3 py-1">
                  {proj.highlight}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default WhatWeBuild;
