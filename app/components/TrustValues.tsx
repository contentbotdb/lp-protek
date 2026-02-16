export default function TrustValues() {
  const values = [
    {
      icon: (
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      ),
      title: "Education First",
      description:
        "We explain everything clearly before you decide anything. Knowledge empowers better decisions.",
    },
    {
      icon: (
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
      title: "No Pressure",
      description:
        "Take the time you need. We'll be here when you're ready. No rush, no aggressive sales tactics.",
    },
    {
      icon: (
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <polyline points="9 12 11 14 15 10" />
        </svg>
      ),
      title: "Transparent Process",
      description:
        "No hidden fees, no surprises. What we say is what you get. Complete honesty at every step.",
    },
    {
      icon: (
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      ),
      title: "Ongoing Support",
      description:
        "Questions after installation? We're always a call away. Your satisfaction is our long-term commitment.",
    },
  ];

  return (
    <section className="py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-dark-green text-center mb-4">
          A Long-Term Energy Solution
          <br />
          <span className="text-coral">You Can Trust</span>
        </h2>
        <p className="text-olive-light text-lg text-center max-w-2xl mx-auto mb-16">
          We believe in building relationships, not just installing panels. Here&apos;s
          what sets Protek apart.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, i) => (
            <div key={i} className="text-center group">
              <div className="w-16 h-16 bg-cream border border-cream-dark rounded-2xl flex items-center justify-center mx-auto mb-5 text-coral group-hover:bg-coral group-hover:text-white group-hover:border-coral transition-all">
                {value.icon}
              </div>
              <h3 className="text-xl font-bold text-dark-green mb-2">
                {value.title}
              </h3>
              <p className="text-olive-light text-sm leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
