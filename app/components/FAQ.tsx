"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Am I buying anything?",
    answer:
      "No. This is structured as an energy service plan, not a purchase. You're simply switching how your energy is produced — from the traditional utility model to a cleaner, more cost-effective one. There's no product to buy and no equipment to own upfront.",
  },
  {
    question: "How does this affect my utility bill?",
    answer:
      "Your utility bill will decrease because your home will be generating its own energy through solar panels. Any excess energy is sent back to the grid through net metering, earning you credits. Most homeowners see a 30-60% reduction in their monthly energy costs.",
  },
  {
    question: "What about my roof? Does it need to be replaced first?",
    answer:
      "That's the advantage of working with Protek — we handle both roofing and solar. If your roof needs work before solar installation, we take care of everything in one seamless process. No need to coordinate with multiple contractors.",
  },
  {
    question: "Who do I contact if I have questions later?",
    answer:
      "You can reach our team anytime by phone at (786) 671-6070 or by email. We provide ongoing support after installation — you're never left on your own. Our team is always here to help with any questions or concerns.",
  },
  {
    question: "Is this really utility-approved?",
    answer:
      "Yes, absolutely. Net metering is a program approved and supported by major utility providers. Your solar installation will be fully permitted, inspected, and connected to the grid through official utility channels. Everything is done by the book.",
  },
  {
    question: "How long does the installation take?",
    answer:
      "Most residential installations are completed within 1-3 days for the physical installation. The full process — from initial assessment to utility connection — typically takes 4-8 weeks, including permitting and inspections.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-cream">
      <div className="max-w-3xl mx-auto px-6">
        <p className="text-coral font-semibold tracking-widest uppercase text-sm text-center mb-3">
          Common Questions
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-dark-green text-center mb-16">
          Frequently Asked Questions
        </h2>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-warm-white rounded-xl border border-cream-dark overflow-hidden"
            >
              <button
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-cream/50 transition-colors"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="font-semibold text-dark-green text-lg pr-4">
                  {faq.question}
                </span>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#E8603C"
                  strokeWidth="2"
                  className={`shrink-0 transition-transform duration-300 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              <div
                className={`faq-content ${openIndex === i ? "open" : ""}`}
              >
                <div className="px-6 pb-5">
                  <p className="text-olive-light leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
