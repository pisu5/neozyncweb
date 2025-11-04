import React from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import {
  Smartphone,
  Globe,
  Code2,
  Bot,
  CreditCard,
  FileSpreadsheet,
  Utensils,
} from "lucide-react";

const services = [
  {
    title: "Android App Development",
    icon: <Smartphone className="w-8 h-8 text-violet-600" />,
    desc: "Build professional Android apps with Firebase, REST APIs, and secure authentication — perfect for startups, enterprises, and businesses. Starting at ₹10,000.",
  },
  {
    title: "Web App & Website Development",
    icon: <Globe className="w-8 h-8 text-orange-500" />,
    desc: "Responsive and SEO-optimized web applications built using React, Next.js, and Tailwind CSS. Includes dashboards, analytics, and admin portals.",
  },
  {
    title: "Custom Software Solutions",
    icon: <Code2 className="w-8 h-8 text-violet-600" />,
    desc: "Tailor-made desktop and enterprise automation tools using Python, Electron, or PyQt to optimize your workflow and productivity.",
  },
  {
    title: "Python Automation & Bots",
    icon: <Bot className="w-8 h-8 text-orange-500" />,
    desc: "Smart automation bots to extract data from PDFs, scrape websites, automate downloads, and manage Excel reports efficiently.",
  },
  {
    title: "Fintech Apps",
    icon: <CreditCard className="w-8 h-8 text-violet-600" />,
    desc: "Design and build secure, scalable fintech apps — wallets, KYC systems, and payment gateways with admin control panels and compliance.",
  },
  {
    title: "Billing & ERP Systems",
    icon: <FileSpreadsheet className="w-8 h-8 text-orange-500" />,
    desc: "Custom-built ERP and billing software for inventory, GST, reporting, and team management — complete with cloud sync and analytics.",
  },
  {
    title: "Restaurant POS System",
    icon: <Utensils className="w-8 h-8 text-violet-600" />,
    desc: "Cloud-based restaurant POS with order management, billing, staff tracking, and analytics. Integrates with Android app for on-the-go control.",
  },
];

const Services = () => {
  return (
    <>
      {/* ✅ SEO Helmet Configuration */}
      <Helmet>
        <title>Services | NeoZync Technologies - App, Web & Automation Experts</title>
        <meta
          name="description"
          content="Explore NeoZync Technologies’ full range of development services — Android app development, web apps, custom software, ERP systems, fintech platforms, and automation bots."
        />
        <meta
          name="keywords"
          content="NeoZync Technologies, App Development, Web Development, ERP Software, Fintech Apps, POS System, Python Automation, AI Bots, Custom Software Development"
        />
        <meta property="og:title" content="Services | NeoZync Technologies" />
        <meta
          property="og:description"
          content="Professional software and automation development services — from Android apps to ERP systems — to scale your business with NeoZync Technologies."
        />
        <meta property="og:image" content="/logo.png" />
        <meta property="og:url" content="https://www.neozync.com/services" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://www.neozync.com/services" />

        {/* ✅ Schema Markup for Multiple Services */}
        <script type="application/ld+json">{`
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Software Development Services",
            "provider": {
              "@type": "Organization",
              "name": "NeoZync Technologies",
              "url": "https://www.neozync.com",
              "logo": "https://www.neozync.com/logo.png",
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+91-9165880140",
                "contactType": "Customer Support",
                "areaServed": "IN",
                "availableLanguage": "English"
              }
            },
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "NeoZync Technologies Services",
              "itemListElement": [
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Android App Development" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Web App Development" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Custom Software Solutions" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Python Automation & Bots" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Fintech Apps" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Billing & ERP Systems" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Restaurant POS System" } }
              ]
            }
          }
        `}</script>
      </Helmet>

      {/* ✅ Section Layout */}
      <section id="services" className="py-20 bg-gray-50 relative" aria-labelledby="services-heading">
        {/* Decorative Gradient Blurs */}
        <div className="absolute w-96 h-96 bg-violet-300/20 blur-3xl rounded-full -top-20 -left-20"></div>
        <div className="absolute w-96 h-96 bg-orange-300/20 blur-3xl rounded-full bottom-0 right-0"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.h2
            id="services-heading"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-12"
          >
            Our <span className="text-violet-600">Services</span>
          </motion.h2>

          {/* ✅ Service Cards Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-center border border-transparent hover:border-violet-200"
              >
                <div className="flex items-center justify-center mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
