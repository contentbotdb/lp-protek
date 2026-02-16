export default function Testimonials() {
  const reviews = [
    {
      name: "Maria Rodriguez",
      date: "Jan 15, 2026",
      text: "Working with Protek has been spectacular! Not only did they keep me informed but they made sure I had the best product to meet my needs. The roof looks amazing and the solar panels are already saving us money!",
      stars: 5,
    },
    {
      name: "James Patterson",
      date: "Dec 8, 2025",
      text: "Our crew arrived 15 minutes early and were ready to start on the button of 8:30. They were friendly, courteous, and knew their stuff. The roofing and solar job was finished in about 6 hours. TERRIFIC!",
      stars: 5,
    },
    {
      name: "Sandra Williams",
      date: "Nov 22, 2025",
      text: "I was hesitant at first, but Protek explained everything clearly. No pressure, no rush. After installation, my energy bill dropped by 60%. Best decision I've made for my home!",
      stars: 5,
    },
    {
      name: "Carlos Mendez",
      date: "Oct 5, 2025",
      text: "From the initial consultation to the final installation, everything was seamless. The team was professional and the new roof with solar panels looks incredible. Already seeing savings on our bill!",
      stars: 5,
    },
    {
      name: "Lisa Thompson",
      date: "Sep 18, 2025",
      text: "Protek Roofing & Solar came highly recommended by our neighbors. After 2 years, I can say the investment has paid for itself. Energy production is consistently exceeding expectations.",
      stars: 5,
    },
    {
      name: "David Chen",
      date: "Aug 30, 2025",
      text: "The entire process was transparent from start to finish. They handled all the permits and utility coordination. My new roof is beautiful and the solar system is performing great!",
      stars: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-coral font-semibold tracking-widest uppercase text-sm text-center mb-3">
          Real Experiences
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-dark-green text-center mb-4">
          Homeowners Like You
        </h2>
        <p className="text-olive-light text-lg text-center max-w-2xl mx-auto mb-10">
          Real homeowners sharing their genuine experiences. No scripts, no hype
          — just honest feedback.
        </p>

        {/* Rating */}
        <div className="text-center mb-14">
          <div className="flex justify-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="#E8603C"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
          </div>
          <p className="text-2xl font-bold text-dark-green">
            4.9 <span className="text-olive-light font-normal text-lg">out of 5</span>
          </p>
          <p className="text-olive-light text-sm mt-1">
            Based on <span className="font-semibold text-dark-green">200+</span>{" "}
            verified reviews
          </p>
        </div>

        {/* Review cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <div
              key={i}
              className="bg-warm-white rounded-2xl p-6 border border-cream-dark hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-coral/10 rounded-full flex items-center justify-center">
                  <span className="text-coral font-bold text-sm">
                    {review.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-dark-green text-sm">
                    {review.name}
                  </p>
                  <p className="text-olive-light text-xs">{review.date}</p>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {[...Array(review.stars)].map((_, j) => (
                    <svg
                      key={j}
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="#E8603C"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
              </div>
              <div className="mb-3">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-cream-dark"
                >
                  <path
                    d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"
                    fill="currentColor"
                  />
                  <path
                    d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <p className="text-olive-light text-sm leading-relaxed">
                {review.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
