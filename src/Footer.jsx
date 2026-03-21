export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-20">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              Neozync
            </h3>
            <p className="mt-4 text-sm text-gray-600 leading-relaxed">
              Neozync builds production-ready AI systems and software solutions
              designed for real operational workflows.
            </p>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900">
              Products
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-gray-600">
              <li>
                <a href="/products" className="hover:text-gray-900">
                  SupportMind AI
                </a>
              </li>
              <li>
                <a href="/products" className="hover:text-gray-900">
                  Document Intelligence Engine
                </a>
              </li>
              <li>
                <span className="text-gray-400">
                  AI Workflow Automation
                </span>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900">
              Company
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-gray-600">
              <li>
                <a href="/about" className="hover:text-gray-900">
                  About Neozync
                </a>
              </li>
              <li>
                <a href="/services" className="hover:text-gray-900">
                  Services
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-gray-900">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-gray-600">
              <li>
                <span>Email:</span>{" "}
                <a
                  href="mailto:contact@neozync.com"
                  className="hover:text-gray-900"
                >
                  contact@neozync.com
                </a>
              </li>
              <li>
                <span>Location:</span> India
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="mt-16 border-t border-gray-200 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">

          <p>
            © {new Date().getFullYear()} Neozync. All rights reserved.
          </p>

          <div className="mt-4 md:mt-0 flex items-center gap-6">
            <a href="/privacy" className="hover:text-gray-700">
              Privacy Policy
            </a>
            <a href="/terms" className="hover:text-gray-700">
              Terms of Service
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
}
