export default function Footer() {
  return (
    <footer className="bg-coral text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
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
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
              </div>
              <span className="text-xl font-bold">Protek Roofing & Solar</span>
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
              Helping homeowners switch to smarter energy solutions. Licensed,
              insured, and committed to your savings.
            </p>
          </div>

          {/* Our Company */}
          <div>
            <h4 className="font-bold text-lg mb-4">Our Company</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-white/80 hover:text-white text-sm transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="text-white/80 hover:text-white text-sm transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#promises" className="text-white/80 hover:text-white text-sm transition-colors">
                  Our Promise
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-white/80 hover:text-white text-sm transition-colors">
                  Testimonials
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-lg mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-white/80 hover:text-white text-sm transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white text-sm transition-colors">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white text-sm transition-colors">
                  Licensing Info
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold text-lg mb-4">Support</h4>
            <ul className="space-y-2">
              <li>
                <a href="#contact" className="text-white/80 hover:text-white text-sm transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#faq" className="text-white/80 hover:text-white text-sm transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="tel:+17866716070" className="text-white/80 hover:text-white text-sm transition-colors">
                  (786) 671-6070
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/70 text-sm">
            &copy; 2026 Protek Roofing & Solar. Licensed & Insured in Florida.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-white/70 text-sm">Powered by</span>
            <span className="font-bold text-white">Protek</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
