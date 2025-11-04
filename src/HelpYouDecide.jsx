import React from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Brain, MessageCircle, Sparkles, Video } from "lucide-react";

const HelpYouDecide = () => {
  return (
    <>
      {/* ✅ SEO Helmet */}
      <Helmet>
        <title>
          Free 1:1 Consultation | NeoZync Technologies - App, Web & Automation
          Experts
        </title>
        <meta
          name="description"
          content="Not sure what kind of app or software your business needs? Book a free 1:1 Google Meet consultation with NeoZync Technologies. We’ll analyze your goals and suggest the best digital solution."
        />
        <meta
          name="keywords"
          content="NeoZync Consultation, Hire App Developers, Free Tech Consultation, 1:1 Google Meet Call, Software Ideas, Startup Tech Guidance, Automation Solutions, Web Development Help"
        />
        <meta property="og:title" content="Free 1:1 Consultation | NeoZync Technologies" />
        <meta
          property="og:description"
          content="Book a free Google Meet call with NeoZync’s expert team. We’ll guide you toward the right tech solution for your business."
        />
        <meta property="og:image" content="/logo.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.neozync.com/help" />
        <link rel="canonical" href="https://www.neozync.com/help" />

        {/* ✅ LocalBusiness Schema (for credibility) */}
        <script type="application/ld+json">{`
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Free 1:1 Business Consultation",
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
            "description": "Free 1:1 call to discuss your software, app, or automation project ideas with NeoZync’s experts."
          }
        `}</script>
      </Helmet>

      {/* ✅ Section */}
      <section
        id="help"
        className="py-24 bg-gradient-to-br from-violet-600 via-purple-600 to-orange-500 text-white relative overflow-hidden"
        aria-labelledby="help-heading"
      >
        {/* Background Blurs */}
        <div className="absolute w-96 h-96 bg-white/10 blur-3xl rounded-full -top-10 -left-10" />
        <div className="absolute w-80 h-80 bg-white/10 blur-3xl rounded-full bottom-0 right-0" />

        <div className="max-w-6xl mx-auto px-6 relative z-10 text-center">
          {/* --- Heading --- */}
          <motion.h2
            id="help-heading"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Not Sure What You Need?
          </motion.h2>

          <p className="text-white/90 max-w-2xl mx-auto mb-10 text-lg">
            Not every client knows exactly what app or software they need —
            and that’s okay! Our team will{" "}
            <strong>listen to your goals</strong>, analyze your business model,
            and recommend the best{" "}
            <strong>app, web, or automation solution</strong>.  
            Schedule a{" "}
            <span className="text-yellow-300 font-semibold">
              free 1:1 Google Meet call
            </span>{" "}
            with our experts today.
          </p>

          {/* --- Highlights --- */}
          <div className="flex flex-wrap justify-center gap-8 mb-10">
            <div className="flex flex-col items-center text-center max-w-[220px]">
              <Brain className="w-10 h-10 mb-3 text-yellow-300" />
              <h3 className="font-semibold text-white">We Listen</h3>
              <p className="text-sm text-white/80">
                Understand your goals, workflow, and business challenges.
              </p>
            </div>

            <div className="flex flex-col items-center text-center max-w-[220px]">
              <Sparkles className="w-10 h-10 mb-3 text-orange-300" />
              <h3 className="font-semibold text-white">We Suggest</h3>
              <p className="text-sm text-white/80">
                Share creative, cost-effective ideas for apps, bots, and web
                systems.
              </p>
            </div>

            <div className="flex flex-col items-center text-center max-w-[220px]">
              <Video className="w-10 h-10 mb-3 text-green-300" />
              <h3 className="font-semibold text-white">We Connect</h3>
              <p className="text-sm text-white/80">
                Schedule a free 1:1 call with our core development team.
              </p>
            </div>
          </div>

          {/* --- Call-to-Actions --- */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <a
              href="https://wa.me/9165880140"
              target="_blank"
              rel="noreferrer"
              aria-label="Chat on WhatsApp"
              className="inline-flex items-center gap-2 bg-white text-violet-700 px-8 py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>

            {/* 👇 Replace with your Google Form link */}
            <a
              href="https://forms.gle/bVQYZCAmgtNL3Wdy6"
              target="_blank"
              rel="noreferrer"
              aria-label="Book a free consultation"
              className="inline-flex items-center gap-2 bg-white/20 border border-white/30 px-8 py-3 rounded-xl font-semibold text-white hover:bg-white hover:text-violet-700 shadow-lg transition-all"
            >
              <Video className="w-5 h-5" />
              Book Free 1:1 Call
            </a>
          </motion.div>

          {/* --- Note for reassurance --- */}
          <p className="mt-10 text-sm text-white/80 max-w-2xl mx-auto">
            💡 We’ve helped startups, fintech companies, and enterprises plan
            their tech roadmap efficiently — saving them time and lakhs in
            development costs.
          </p>
        </div>
      </section>
    </>
  );
};

export default HelpYouDecide;
