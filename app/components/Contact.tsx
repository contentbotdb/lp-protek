export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-dark-green relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-coral/5 rounded-full" />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Questions? We&apos;re Here
          <br />
          <span className="text-coral">to Help</span>
        </h2>
        <p className="text-sage text-lg max-w-2xl mx-auto mb-12">
          Your energy advisor is available to walk you through anything. No rush,
          no pressure — just honest answers.
        </p>

        <div className="grid sm:grid-cols-3 gap-8 mb-12">
          {/* Phone */}
          <a
            href="tel:+17866716070"
            className="flex flex-col items-center gap-3 group"
          >
            <div className="w-14 h-14 bg-coral/20 rounded-xl flex items-center justify-center group-hover:bg-coral transition-colors">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>
            <span className="text-white font-semibold">(786) 671-6070</span>
          </a>

          {/* Email */}
          <a
            href="mailto:info@protekroofingsolar.com"
            className="flex flex-col items-center gap-3 group"
          >
            <div className="w-14 h-14 bg-coral/20 rounded-xl flex items-center justify-center group-hover:bg-coral transition-colors">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </div>
            <span className="text-white font-semibold text-sm">
              info@protekroofingsolar.com
            </span>
          </a>

          {/* Location */}
          <a
            href="https://maps.app.goo.gl/bp5PZsn7gqCRTfhu7?g_st=ic"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 group"
          >
            <div className="w-14 h-14 bg-coral/20 rounded-xl flex items-center justify-center group-hover:bg-coral transition-colors">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <span className="text-white font-semibold">Miami, Florida</span>
          </a>
        </div>

        {/* CTA */}
        <a
          href="tel:+17866716070"
          className="inline-block bg-coral hover:bg-coral-dark text-white px-10 py-4 rounded-full font-bold text-lg transition-all hover:shadow-lg hover:shadow-coral/25 hover:-translate-y-0.5"
        >
          Call Us Today
        </a>
      </div>
    </section>
  );
}
