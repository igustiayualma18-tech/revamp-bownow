/* =============================================================
   BowNow Navbar — "Warm Precision" design
   Transparent → frosted glass on scroll, coral CTA button
   ============================================================= */

import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  {
    label: "Product",
    href: "#features",
    children: [
      { label: "CRM & Lead Management", href: "#features" },
      { label: "Email Marketing", href: "#features" },
      { label: "Web Analytics", href: "#features" },
      { label: "Lead Qualification", href: "#features" },
    ],
  },
  { label: "Pricing", href: "#pricing" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Resources", href: "#resources" },
  { label: "Blog", href: "#blog" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100"
          : "bg-transparent"
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <a href="#" className="flex items-center group">
            <img
              src="/manus-storage/bownow-logo-original_d0a7d60e.png"
              alt="BowNow by CloudCIRCUS"
              className="h-10 w-auto object-contain"
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div key={link.label} className="relative group">
                {link.children ? (
                  <>
                    <button
                      className="flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-lg transition-colors hover:bg-gray-100"
                      style={{ color: "oklch(0.22 0.06 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                      onMouseEnter={() => setOpenDropdown(link.label)}
                      onMouseLeave={() => setOpenDropdown(null)}
                    >
                      {link.label}
                      <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
                    </button>
                    {openDropdown === link.label && (
                      <div
                        className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50"
                        onMouseEnter={() => setOpenDropdown(link.label)}
                        onMouseLeave={() => setOpenDropdown(null)}
                      >
                        {link.children.map((child) => (
                          <a
                            key={child.label}
                            href={child.href}
                            className="block px-4 py-2.5 text-sm hover:bg-gray-50 transition-colors"
                            style={{ color: "oklch(0.22 0.06 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                          >
                            {child.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <a
                    href={link.href}
                    className="px-4 py-2 text-sm font-medium rounded-lg transition-colors hover:bg-gray-100"
                    style={{ color: "oklch(0.22 0.06 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {link.label}
                  </a>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#login"
              className="px-4 py-2 text-sm font-medium transition-colors"
              style={{ color: "oklch(0.22 0.06 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Login
            </a>
            <a href="#demo" className="btn-coral text-sm px-5 py-2.5">
              Request Demo
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" style={{ color: "oklch(0.22 0.06 250)" }} />
            ) : (
              <Menu className="w-5 h-5" style={{ color: "oklch(0.22 0.06 250)" }} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="container py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-4 py-3 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
                style={{ color: "oklch(0.22 0.06 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-gray-100">
              <a
                href="#login"
                className="px-4 py-3 text-sm font-medium text-center rounded-lg border-2 transition-colors"
                style={{ borderColor: "oklch(0.22 0.06 250)", color: "oklch(0.22 0.06 250)" }}
              >
                Login
              </a>
              <a href="#demo" className="btn-coral text-center">
                Request Demo
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
