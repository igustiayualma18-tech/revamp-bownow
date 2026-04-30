/* =============================================================
   BowNow Footer — "Warm Precision" design
   Deep navy background, organized link columns, copyright
   ============================================================= */

import { Mail, Phone, Globe } from "lucide-react";

const footerLinks = [
  {
    heading: "Product",
    links: [
      { label: "What is BowNow", href: "#why" },
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "Integrations", href: "#features" },
      { label: "Security & Privacy", href: "#features" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "BowNow Guide", href: "#resources" },
      { label: "B2B Marketing Handbook", href: "#resources" },
      { label: "Digital Marketing Guide", href: "#resources" },
      { label: "Blog", href: "#blog" },
      { label: "Webinars", href: "#resources" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Cloud CIRCUS", href: "#" },
      { label: "Case Studies", href: "#case-studies" },
      { label: "Partners", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Contact", href: "#demo" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Information Security Policy", href: "#" },
      { label: "PDPA Compliance", href: "#" },
      { label: "Site Map", href: "#" },
    ],
  },
];

const languages = ["English", "中文 (繁體)", "Bahasa Indonesia", "Tiếng Việt", "ภาษาไทย"];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "oklch(0.16 0.05 250)" }}>
      <div className="container py-16 lg:py-20">
        {/* Top: Logo + tagline + contact */}
        <div className="grid lg:grid-cols-5 gap-10 pb-12 border-b" style={{ borderColor: "oklch(0.25 0.06 250)" }}>
          {/* Brand */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="flex items-center">
              <img
                src="/manus-storage/bownow-logo-original_d0a7d60e.png"
                alt="BowNow by CloudCIRCUS"
                className="h-10 w-auto object-contain"
                style={{ filter: "brightness(0) invert(1)" }}
              />
            </div>
            <p
              className="text-sm leading-relaxed max-w-xs"
              style={{ color: "oklch(0.65 0.03 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              BowNow is a B2B marketing automation platform built for SMEs in
              Southeast Asia. Trusted by 11,000+ businesses to generate leads,
              automate emails, and close more deals.
            </p>
            <div className="flex flex-col gap-2 mt-2">
              <a
                href="mailto:support@bow-now.com"
                className="flex items-center gap-2 text-sm transition-colors"
                style={{ color: "oklch(0.65 0.03 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                <Mail className="w-4 h-4" style={{ color: "oklch(0.58 0.21 28)" }} />
                support@bow-now.com
              </a>
              <a
                href="tel:+6531234567"
                className="flex items-center gap-2 text-sm transition-colors"
                style={{ color: "oklch(0.65 0.03 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                <Phone className="w-4 h-4" style={{ color: "oklch(0.58 0.21 28)" }} />
                Weekdays 10:00–17:00 (SGT)
              </a>
              <div
                className="flex items-center gap-2 text-sm"
                style={{ color: "oklch(0.65 0.03 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                <Globe className="w-4 h-4" style={{ color: "oklch(0.58 0.21 28)" }} />
                Available in 5 languages
              </div>
            </div>

            {/* Language selector */}
            <div className="flex flex-wrap gap-2 mt-2">
              {languages.map((lang, i) => (
                <button
                  key={lang}
                  className="px-2.5 py-1 rounded text-xs transition-colors font-display"
                  style={
                    i === 0
                      ? { backgroundColor: "oklch(0.58 0.21 28)", color: "white" }
                      : { color: "oklch(0.65 0.03 250)", border: "1px solid oklch(0.30 0.06 250)" }
                  }
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerLinks.map((col) => (
              <div key={col.heading} className="flex flex-col gap-3">
                <h4
                  className="text-sm font-bold font-display"
                  style={{ color: "white" }}
                >
                  {col.heading}
                </h4>
                <ul className="flex flex-col gap-2">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm transition-colors hover:text-white"
                        style={{ color: "oklch(0.65 0.03 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom: Copyright */}
        <div
          className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8"
        >
          <p
            className="text-sm"
            style={{ color: "oklch(0.52 0.03 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            © {new Date().getFullYear()} Cloud CIRCUS, Inc. All rights reserved.
            BowNow is a product of Cloud CIRCUS.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="#demo"
              className="btn-coral text-sm px-5 py-2.5"
            >
              Try BowNow Free
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
