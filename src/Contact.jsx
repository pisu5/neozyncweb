import React from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Mail, Phone, MessageCircle, Clock } from "lucide-react";

const Contact = () => {
  return (
    <>
      {/* ✅ SEO Helmet Setup */}
      <Helmet>
        <title>Contact NeoZync Technologies | Get a Free Quote or Consultation</title>
        <meta
          name="description"
          content="Contact NeoZync Technologies for Android app development, web solutions, and AI automation. Get a free consultation or quote — we deliver projects in 5–7 days."
        />
        <meta
          name="keywords"
          content="Contact NeoZync Technologies, Hire App Developers India, Android App Development Company, Web Development, Automation Bots, Software Development Quote, Get Free Consultation"
        />
        <meta property="og:title" content="Contact NeoZync Technologies" />
        <meta
          property="og:description"
          content="Reach out to NeoZync Technologies — expert developers in Android, Web, and Automation. We deliver professional solutions fast."
        />
        <meta property="og:image" content="/logo.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.neozync.com/contact" />
        <link rel="canonical" href="https://www.neozync.com/contact" />

        {/* ✅ Local Business Schema for Google */}
        <script type="application/ld+json">{`
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "NeoZync Technologies",
            "url": "https://www.neozync.com",
            "logo": "https://www.neozync.com/logo.png",
            "sameAs": [
              "https://www.linkedin.com/company/neozync",
              "https://www.instagram.com/neozync"
            ],
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+91-9165880140",
              "contactType": "Customer Support",
              "areaServed": "IN",
              "availableLanguage": "English"
            }
          }
        `}</script>
      </Helmet>

      {/* ✅ Contact Section */}
      <section
        id="contact"
        className="py-24 bg-gradient-to-br from-violet-600 via-purple-500 to-orange-400 text-white relative overflow-hidden"
        aria-labelledby="contact-heading"
      >
        {/* Decorative Blurs */}
        <div className="absolute w-96 h-96 bg-white/10 blur-3xl rounded-full -top-10 -left-10" />
        <div className="absolute w-96 h-96 bg-white/10 blur-3xl rounded-full bottom-0 right-0" />

        <div className="max-w-6xl mx-auto px-6 relative z-10 text-center">
          <motion.h2
            id="contact-heading"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Let’s <span className="text-yellow-300">Build Together</span>
          </motion.h2>

          <p className="text-lg text-white/90 max-w-2xl mx-auto mb-10">
            We develop <strong>Android apps, web solutions, and automation bots</strong>  
            that help companies grow faster.  
            Schedule your <strong>free consultation or project quote</strong> today —  
            we deliver projects within 5–7 days depending on complexity.
          </p>

          {/* Contact Buttons */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-6"
          >
            <a
              href="https://wa.me/9165880140"
              target="_blank"
              rel="noreferrer"
              aria-label="Chat on WhatsApp"
              className="flex items-center gap-2 bg-white text-violet-700 font-semibold px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>

            <a
              href="mailto:support@neozync.com"
              aria-label="Send an email to NeoZync"
              className="flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 px-6 py-3 rounded-xl font-semibold text-white hover:bg-white hover:text-violet-700 shadow-lg transition-all"
            >
              <Mail className="w-5 h-5" />
              Email Us
            </a>

            <a
              href="tel:+919165880140"
              aria-label="Call NeoZync Technologies"
              className="flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 px-6 py-3 rounded-xl font-semibold text-white hover:bg-white hover:text-violet-700 shadow-lg transition-all"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
          </motion.div>

          {/* Delivery Note */}
          <div className="mt-12 flex items-center justify-center gap-2 text-white/90">
            <Clock className="w-5 h-5" aria-hidden="true" />
            <span className="font-medium">
              Project delivery within 5–7 days (based on complexity)
            </span>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
