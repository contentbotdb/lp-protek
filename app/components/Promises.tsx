export default function Promises() {
  return (
    <section id="promises" className="py-24 bg-dark-green relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-coral/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-coral/5 rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-6">
        <p className="text-coral font-semibold tracking-widest uppercase text-sm text-center mb-3">
          Our Promise
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
          The 3 Qualification Promises
        </h2>
        <p className="text-sage text-lg text-center max-w-2xl mx-auto mb-16">
          We only move forward if all three conditions are met. No exceptions.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-olive/40 backdrop-blur-sm border border-olive-light/20 rounded-2xl p-8 hover:bg-olive/60 transition-all hover:-translate-y-1 group">
            <div className="w-14 h-14 bg-coral/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-coral/30 transition-colors">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#E8603C"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="5" width="20" height="14" rx="2" />
                <line x1="2" y1="10" x2="22" y2="10" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">
              No Money Out of Pocket
            </h3>
            <p className="text-sage leading-relaxed">
              If we can&apos;t structure a solution with zero upfront cost to you, we
              don&apos;t move forward. Your savings start from day one.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-olive/40 backdrop-blur-sm border border-olive-light/20 rounded-2xl p-8 hover:bg-olive/60 transition-all hover:-translate-y-1 group">
            <div className="w-14 h-14 bg-coral/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-coral/30 transition-colors">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#E8603C"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">
              No Loans or Traditional Financing
            </h3>
            <p className="text-sage leading-relaxed">
              This is structured as a service plan, not a loan or lease. Simple,
              straightforward terms with no hidden fees.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-olive/40 backdrop-blur-sm border border-olive-light/20 rounded-2xl p-8 hover:bg-olive/60 transition-all hover:-translate-y-1 group">
            <div className="w-14 h-14 bg-coral/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-coral/30 transition-colors">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#E8603C"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                <polyline points="17 6 23 6 23 12" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">
              Lower Energy Costs Required
            </h3>
            <p className="text-sage leading-relaxed">
              Your monthly energy expense must decrease compared to your current
              utility rate. We proceed only when this condition is met.
            </p>
          </div>
        </div>

        {/* Disclaimer bar */}
        <div className="mt-12 bg-coral/10 border border-coral/20 rounded-xl px-6 py-4 flex items-center justify-center gap-3 max-w-3xl mx-auto">
          <span className="text-coral text-xl">&#9888;</span>
          <p className="text-white font-medium text-center">
            If these conditions are not met, we can&apos;t move forward.
          </p>
        </div>
      </div>
    </section>
  );
}
