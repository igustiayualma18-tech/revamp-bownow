/* =============================================================
   BowNow Hero — "Warm Precision" design
   Left: headline + stats + CTAs | Right: dashboard mockup
   Background: warm white with dot-grid + watercolor blobs
   ============================================================= */

import { motion } from "framer-motion";
import { ArrowRight, Play, CheckCircle2 } from "lucide-react";

const stats = [
  { value: "11,000+", label: "Active Clients" },
  { value: "98.4%", label: "Retention Rate" },
  { value: "3 min", label: "Setup Time" },
];

const trustPoints = [
  "No credit card required",
  "Free trial available",
  "Southeast Asia focused",
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: "easeOut" as const },
  }),
};

const slideIn = {
  hidden: { opacity: 0, x: 48 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { delay: 0.4, duration: 0.8, ease: "easeOut" as const },
  },
};

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
      style={{ backgroundColor: "oklch(0.99 0.002 80)" }}
    >
      {/* Background: dot grid */}
      <div className="absolute inset-0 dot-grid-bg opacity-60 pointer-events-none" />

      {/* Background: watercolor blobs */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663344634973/aHSzW7HyAcfkSAHSkfUHrn/bownow-hero-bg-GSftioxEZFpbVUr7Pa5hrP.webp)`,
          backgroundSize: "cover",
          backgroundPosition: "top right",
          opacity: 0.6,
        }}
      />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center py-16 lg:py-24">
          {/* Left: Text content */}
          <div className="flex flex-col gap-6">
            {/* Section label */}
            <motion.div
              custom={0}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
            >
              <span className="section-label">
                ✦ Marketing Automation for SMEs
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight font-display"
              style={{ color: "oklch(0.22 0.06 250)" }}
            >
              Turn Website
              <br />
              Visitors Into{" "}
              <span
                className="relative inline-block"
                style={{ color: "oklch(0.58 0.21 28)" }}
              >
                Hot Leads
                <svg
                  className="absolute -bottom-1 left-0 w-full"
                  height="6"
                  viewBox="0 0 200 6"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0 5 Q100 0 200 5"
                    stroke="oklch(0.58 0.21 28)"
                    strokeWidth="2.5"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-lg leading-relaxed max-w-lg"
              style={{ color: "oklch(0.45 0.04 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              BowNow is the beginner-friendly B2B marketing automation platform
              built for Southeast Asian SMEs. Track leads, automate emails, and
              close more deals — without the complexity.
            </motion.p>

            {/* CTAs */}
            <motion.div
              custom={3}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-3"
            >
              <a href="#demo" className="btn-coral text-base px-7 py-3.5">
                Start Free Trial
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#demo"
                className="btn-outline-navy text-base px-7 py-3.5"
              >
                <Play className="w-4 h-4" />
                Watch Demo
              </a>
            </motion.div>

            {/* Trust points */}
            <motion.div
              custom={4}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex flex-wrap gap-x-5 gap-y-2"
            >
              {trustPoints.map((point) => (
                <span
                  key={point}
                  className="flex items-center gap-1.5 text-sm"
                  style={{ color: "oklch(0.52 0.03 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  <CheckCircle2
                    className="w-4 h-4 flex-shrink-0"
                    style={{ color: "oklch(0.58 0.21 28)" }}
                  />
                  {point}
                </span>
              ))}
            </motion.div>

            {/* Stats */}
            <motion.div
              custom={5}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex gap-8 pt-4 border-t"
              style={{ borderColor: "oklch(0.90 0.008 80)" }}
            >
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-0.5">
                  <span
                    className="text-2xl font-bold font-display"
                    style={{ color: "oklch(0.22 0.06 250)" }}
                  >
                    {stat.value}
                  </span>
                  <span
                    className="text-xs"
                    style={{ color: "oklch(0.52 0.03 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Dashboard mockup */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={slideIn}
            className="relative"
          >
            <div
              className="relative rounded-2xl overflow-hidden shadow-2xl"
              style={{ boxShadow: "0 32px 80px oklch(0.22 0.06 250 / 0.18)" }}
            >
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663344634973/aHSzW7HyAcfkSAHSkfUHrn/bownow-hero-dashboard-VpJhSPQvbxut5woM5FEaub.webp"
                alt="BowNow Marketing Automation Dashboard"
                className="w-full h-auto"
                loading="eager"
              />
            </div>

            {/* Floating badge: Retention */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="absolute -left-6 bottom-12 bg-white rounded-xl px-4 py-3 shadow-xl border border-gray-100 flex items-center gap-3"
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white text-lg font-bold font-display flex-shrink-0"
                style={{ backgroundColor: "oklch(0.58 0.21 28)" }}
              >
                ★
              </div>
              <div>
                <div
                  className="text-lg font-bold font-display"
                  style={{ color: "oklch(0.22 0.06 250)" }}
                >
                  98.4%
                </div>
                <div
                  className="text-xs"
                  style={{ color: "oklch(0.52 0.03 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Client Retention
                </div>
              </div>
            </motion.div>

            {/* Floating badge: Clients */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.1, duration: 0.5 }}
              className="absolute -right-4 top-8 bg-white rounded-xl px-4 py-3 shadow-xl border border-gray-100"
            >
              <div
                className="text-lg font-bold font-display"
                style={{ color: "oklch(0.22 0.06 250)" }}
              >
                11,000+
              </div>
              <div
                className="text-xs"
                style={{ color: "oklch(0.52 0.03 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Active Clients
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave divider */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <path
            d="M0 60 L0 30 Q360 0 720 30 Q1080 60 1440 30 L1440 60 Z"
            fill="oklch(0.96 0.004 80)"
          />
        </svg>
      </div>
    </section>
  );
}
