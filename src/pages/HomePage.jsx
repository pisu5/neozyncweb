export default function HomePage() {
  return (
    <div className="bg-white">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 py-32 text-center">
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-gray-900 leading-tight">
            AI-Powered Software Solutions  
            <span className="block text-indigo-600 mt-2">
              Built for Modern Businesses
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
            Neozync helps companies automate operations, build intelligent
            applications, and scale faster using AI-driven software solutions.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="#contact"
              className="rounded-md bg-indigo-600 px-8 py-3 text-white text-sm font-semibold hover:bg-indigo-700 transition"
            >
              Book a Free Consultation
            </a>
            <a
              href="#products"
              className="rounded-md border border-gray-300 px-8 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-100 transition"
            >
              View AI Products
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="bg-gray-50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          
          <div className="text-center">
            <h2 className="text-3xl font-semibold text-gray-900">
              Our Services
            </h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              End-to-end software and AI solutions designed for performance,
              scalability, and long-term growth.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {[
              {
                title: "Custom Software Development",
                desc: "Scalable, secure, and high-performance software tailored to your business needs.",
              },
              {
                title: "Web & Mobile Applications",
                desc: "Modern web platforms and mobile apps with clean UX and robust backend systems.",
              },
              {
                title: "AI Automation & Agents",
                desc: "AI-powered automation, chatbots, data processing, and intelligent workflows.",
              },
              {
                title: "Data Processing & Analytics",
                desc: "Large-scale data ingestion, validation, analytics, and reporting solutions.",
              },
              {
                title: "Enterprise Integrations",
                desc: "Seamless integration with CRMs, ERPs, payment systems, and third-party APIs.",
              },
              {
                title: "Cloud & Backend Systems",
                desc: "High-availability backend architectures using cloud-native technologies.",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="rounded-xl bg-white p-8 shadow-sm border border-gray-200 hover:shadow-md transition"
              >
                <h3 className="text-lg font-semibold text-gray-900">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-gray-600">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
