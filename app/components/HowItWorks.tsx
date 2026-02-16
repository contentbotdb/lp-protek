export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-coral font-semibold tracking-widest uppercase text-sm text-center mb-3">
          How It Works
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-dark-green text-center mb-16">
          Net Metering & Utility Approval
        </h2>

        {/* Main explanation card */}
        <div className="max-w-4xl mx-auto bg-cream rounded-2xl border border-cream-dark p-8 md:p-12 mb-12">
          <div className="flex items-start gap-6">
            <div className="shrink-0 w-14 h-14 bg-coral/10 rounded-xl flex items-center justify-center">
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
                <path d="M17 1l4 4-4 4" />
                <path d="M3 11V9a4 4 0 0 1 4-4h14" />
                <path d="M7 23l-4-4 4-4" />
                <path d="M21 13v2a4 4 0 0 1-4 4H3" />
              </svg>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-dark-green mb-4">
                What is Net Metering?
              </h3>
              <p className="text-olive-light text-lg leading-relaxed mb-6">
                Net metering is a simple arrangement with your utility company.
                When your home produces more energy than you use, that extra
                energy goes back to the grid — and you receive credit on your
                bill. It&apos;s a utility-approved way to lower your overall energy
                costs.
              </p>
              <div className="bg-warm-white rounded-xl p-5 border border-cream-dark flex items-start gap-3">
                <span className="text-coral text-xl mt-0.5">&#9889;</span>
                <p className="text-dark-green font-medium">
                  This works with your utility, not against it. Solar is simply
                  the most common residential option for producing your own
                  energy.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="text-center">
            <div className="w-16 h-16 bg-coral rounded-2xl flex items-center justify-center mx-auto mb-5">
              <span className="text-white font-bold text-2xl">1</span>
            </div>
            <h4 className="text-xl font-bold text-dark-green mb-2">
              We Assess Your Home
            </h4>
            <p className="text-olive-light">
              We evaluate your roof, energy usage, and utility plan to design the
              right solar + roofing solution for you.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-coral rounded-2xl flex items-center justify-center mx-auto mb-5">
              <span className="text-white font-bold text-2xl">2</span>
            </div>
            <h4 className="text-xl font-bold text-dark-green mb-2">
              Professional Installation
            </h4>
            <p className="text-olive-light">
              Our licensed team handles everything — from permits and roofing to
              solar panel installation and utility coordination.
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-coral rounded-2xl flex items-center justify-center mx-auto mb-5">
              <span className="text-white font-bold text-2xl">3</span>
            </div>
            <h4 className="text-xl font-bold text-dark-green mb-2">
              Start Saving Immediately
            </h4>
            <p className="text-olive-light">
              Once connected, your system starts generating energy and credits.
              Watch your energy bills drop from day one.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
