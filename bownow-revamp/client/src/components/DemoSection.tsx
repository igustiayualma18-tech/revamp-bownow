/* =============================================================
   BowNow Demo CTA — "Warm Precision" design
   Full-width coral-red CTA band with demo form
   ============================================================= */

import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight, Clock, CheckCircle2 } from "lucide-react";

export default function DemoSection() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="demo"
      className="py-24 lg:py-32"
      style={{ backgroundColor: "oklch(0.22 0.06 250)" }}
    >
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <span className="section-label self-start" style={{ backgroundColor: "oklch(0.30 0.06 250)", color: "oklch(0.78 0.10 28)" }}>
              Get Started Today
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display leading-tight"
              style={{ color: "white" }}
            >
              See BowNow in
              <br />
              <span style={{ color: "oklch(0.78 0.10 28)" }}>action — for free</span>
            </h2>
            <p
              className="text-lg leading-relaxed"
              style={{ color: "oklch(0.72 0.03 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Book a 30-minute demo with one of our marketing automation
              consultants. We'll show you exactly how BowNow can help your
              business generate more leads and close more deals.
            </p>

            <div className="flex flex-col gap-3">
              {[
                "Demo request completed in 30 seconds",
                "Professional consultant walks you through the product",
                "No commitment required — completely free",
              ].map((point) => (
                <div key={point} className="flex items-center gap-3">
                  <CheckCircle2
                    className="w-5 h-5 flex-shrink-0"
                    style={{ color: "oklch(0.78 0.10 28)" }}
                  />
                  <span
                    className="text-sm"
                    style={{ color: "oklch(0.85 0.02 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {point}
                  </span>
                </div>
              ))}
            </div>

            <div
              className="flex items-center gap-2 text-sm"
              style={{ color: "oklch(0.72 0.03 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              <Clock className="w-4 h-4" />
              Reception: Weekdays 10:00–12:00 / 13:00–17:00 (SGT/MYT)
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div
              className="rounded-2xl p-8"
              style={{ backgroundColor: "white" }}
            >
              {submitted ? (
                <div className="flex flex-col items-center gap-4 py-8 text-center">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "oklch(0.96 0.02 28)" }}
                  >
                    <CheckCircle2
                      className="w-8 h-8"
                      style={{ color: "oklch(0.58 0.21 28)" }}
                    />
                  </div>
                  <h3
                    className="text-xl font-bold font-display"
                    style={{ color: "oklch(0.22 0.06 250)" }}
                  >
                    Request received!
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "oklch(0.52 0.03 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    Our team will reach out within one business day to schedule
                    your personalized demo.
                  </p>
                </div>
              ) : (
                <>
                  <h3
                    className="text-xl font-bold font-display mb-6"
                    style={{ color: "oklch(0.22 0.06 250)" }}
                  >
                    Request a Free Demo
                  </h3>
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div>
                      <label
                        className="block text-sm font-semibold mb-1.5 font-display"
                        style={{ color: "oklch(0.35 0.04 250)" }}
                      >
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-lg border text-sm outline-none transition-all"
                        style={{
                          borderColor: "oklch(0.90 0.008 80)",
                          color: "oklch(0.22 0.06 250)",
                          fontFamily: "'Plus Jakarta Sans', sans-serif",
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "oklch(0.58 0.21 28)")}
                        onBlur={(e) => (e.target.style.borderColor = "oklch(0.90 0.008 80)")}
                      />
                    </div>
                    <div>
                      <label
                        className="block text-sm font-semibold mb-1.5 font-display"
                        style={{ color: "oklch(0.35 0.04 250)" }}
                      >
                        Work Email
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full px-4 py-3 rounded-lg border text-sm outline-none transition-all"
                        style={{
                          borderColor: "oklch(0.90 0.008 80)",
                          color: "oklch(0.22 0.06 250)",
                          fontFamily: "'Plus Jakarta Sans', sans-serif",
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "oklch(0.58 0.21 28)")}
                        onBlur={(e) => (e.target.style.borderColor = "oklch(0.90 0.008 80)")}
                      />
                    </div>
                    <div>
                      <label
                        className="block text-sm font-semibold mb-1.5 font-display"
                        style={{ color: "oklch(0.35 0.04 250)" }}
                      >
                        Company Name
                      </label>
                      <input
                        type="text"
                        required
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="Your company"
                        className="w-full px-4 py-3 rounded-lg border text-sm outline-none transition-all"
                        style={{
                          borderColor: "oklch(0.90 0.008 80)",
                          color: "oklch(0.22 0.06 250)",
                          fontFamily: "'Plus Jakarta Sans', sans-serif",
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "oklch(0.58 0.21 28)")}
                        onBlur={(e) => (e.target.style.borderColor = "oklch(0.90 0.008 80)")}
                      />
                    </div>
                    <button type="submit" className="btn-coral mt-2 text-base py-3.5">
                      Book My Free Demo
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <p
                      className="text-xs text-center"
                      style={{ color: "oklch(0.65 0.02 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      By submitting, you agree to our Privacy Policy. We'll
                      never spam you.
                    </p>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
