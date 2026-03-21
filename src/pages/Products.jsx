export default function Products() {
  return (
    <div className="bg-white">

      {/* INTRO */}
      <section className="pt-40 pb-32">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-sm font-medium text-indigo-600">
            Neozync • AI Products
          </p>

          <h1 className="mt-4 text-4xl md:text-5xl font-semibold text-gray-900 tracking-tight">
            AI Systems Designed for  
            <span className="block mt-2">
              Operational Reality
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-600">
            We build focused, production-ready AI products that integrate
            directly into business workflows — not experimental demos.
          </p>
        </div>
      </section>

      {/* PRODUCT 01 */}
      <section className="py-32 border-t border-gray-200">
        <div className="mx-auto max-w-6xl px-6 grid grid-cols-1 lg:grid-cols-2 gap-20">

          <div>
            <p className="text-sm font-medium text-green-600">
              ● In production
            </p>

            <h2 className="mt-4 text-3xl font-semibold text-gray-900">
              SupportMind AI
            </h2>

            <p className="mt-6 text-gray-600">
              SupportMind AI is an enterprise-grade AI support and knowledge
              intelligence system that understands your internal documents,
              policies, and structured data.
            </p>

            <div className="mt-8 space-y-3 text-gray-600">
              <p>— AI-powered knowledge ingestion</p>
              <p>— Context-aware responses with source grounding</p>
              <p>— Multi-tenant, secure architecture</p>
              <p>— Built for scale and compliance</p>
            </div>

            <div className="mt-10">
              <a
                href="#contact"
                className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
              >
                Request access →
              </a>
            </div>
          </div>

          <div className="rounded-2xl bg-gray-50 border border-gray-200 p-10">
            <p className="text-xs uppercase tracking-wide text-gray-500">
              Used by
            </p>
            <p className="mt-3 text-gray-700 leading-relaxed">
              SaaS platforms, internal support teams, operations departments,
              and organizations managing large knowledge bases.
            </p>
          </div>
        </div>
      </section>

      {/* PRODUCT 02 */}
      <section className="py-32 border-t border-gray-200">
        <div className="mx-auto max-w-6xl px-6 grid grid-cols-1 lg:grid-cols-2 gap-20">

          <div>
            <p className="text-sm font-medium text-green-600">
              ● In production
            </p>

            <h2 className="mt-4 text-3xl font-semibold text-gray-900">
              Document Intelligence Engine
            </h2>

            <p className="mt-6 text-gray-600">
              A high-performance AI engine for large-scale document processing,
              extraction, validation, and structured storage.
            </p>

            <div className="mt-8 space-y-3 text-gray-600">
              <p>— Handles complex PDF and document formats</p>
              <p>— Deterministic extraction with AI verification</p>
              <p>— Optimized for large datasets</p>
              <p>— API-first integration</p>
            </div>

            <div className="mt-10">
              <a
                href="#contact"
                className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
              >
                Discuss implementation →
              </a>
            </div>
          </div>

          <div className="rounded-2xl bg-gray-50 border border-gray-200 p-10">
            <p className="text-xs uppercase tracking-wide text-gray-500">
              Built for
            </p>
            <p className="mt-3 text-gray-700 leading-relaxed">
              Government workflows, survey processing, compliance systems,
              enterprise reporting, and data-heavy operations.
            </p>
          </div>
        </div>
      </section>

      {/* ROADMAP */}
      <section className="py-32 bg-gray-50 border-t border-gray-200">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-2xl font-semibold text-gray-900">
            Product Roadmap
          </h2>

          <p className="mt-4 text-gray-600 max-w-3xl">
            We are extending our platform toward deeper automation and AI-driven
            decision systems.
          </p>

          <div className="mt-12 space-y-8">
            {[
              "AI workflow orchestration for operations teams",
              "Advanced data quality and validation intelligence",
              "Custom AI agents for internal business functions",
            ].map((item, index) => (
              <div
                key={index}
                className="border-l-4 border-indigo-600 pl-6 text-gray-700"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-semibold text-gray-900">
            Deploy AI that actually works in production
          </h2>

          <p className="mt-4 text-gray-600">
            We partner with teams to design and deploy AI systems aligned with
            real operational constraints.
          </p>

          <a
            href="#contact"
            className="mt-8 inline-block rounded-md bg-indigo-600 px-8 py-3 text-white font-semibold hover:bg-indigo-700 transition"
          >
            Talk to Neozync
          </a>
        </div>
      </section>

    </div>
  );
}
