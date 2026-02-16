import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-bg.jpg"
          alt="Beautiful Florida home with solar panels"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-cream/95 via-cream/80 to-cream/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full">
        <div className="max-w-2xl">
          <p className="text-coral font-semibold tracking-widest uppercase text-sm mb-4">
            Protek Roofing & Solar
          </p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-dark-green leading-tight mb-6">
            Life on max.
            <br />
            <span className="text-coral">Bills on min.</span>
          </h1>
          <p className="text-lg md:text-xl text-olive-light mb-8 leading-relaxed max-w-lg">
            Helping homeowners reduce their energy cost per kWh by switching how
            their energy is produced — through utility-approved solutions.
          </p>

          {/* Badges */}
          <div className="flex flex-wrap gap-3 mb-10">
            <span className="flex items-center gap-2 bg-warm-white/80 backdrop-blur-sm border border-cream-dark px-4 py-2 rounded-full text-sm font-medium text-dark-green">
              <span className="w-2 h-2 bg-coral rounded-full" />
              Utility Approved
            </span>
            <span className="flex items-center gap-2 bg-warm-white/80 backdrop-blur-sm border border-cream-dark px-4 py-2 rounded-full text-sm font-medium text-dark-green">
              <span className="w-2 h-2 bg-coral rounded-full" />
              Licensed & Insured
            </span>
            <span className="flex items-center gap-2 bg-warm-white/80 backdrop-blur-sm border border-cream-dark px-4 py-2 rounded-full text-sm font-medium text-dark-green">
              <span className="w-2 h-2 bg-coral rounded-full" />
              Roofing & Solar Experts
            </span>
          </div>

          {/* CTA */}
          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="bg-coral hover:bg-coral-dark text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:shadow-lg hover:shadow-coral/25 hover:-translate-y-0.5"
            >
              Get Your Free Quote
            </a>
            <a
              href="#how-it-works"
              className="bg-dark-green hover:bg-olive text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5"
            >
              How It Works
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#E8603C"
          strokeWidth="2"
        >
          <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
        </svg>
      </div>
    </section>
  );
}
