/* =============================================================
   BowNow How It Works — "Warm Precision" design
   3-step horizontal process with connecting line
   ============================================================= */

import { motion } from "framer-motion";
import { Settings, Zap, TrendingUp } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: Settings,
    title: "Set up in 3 minutes",
    description:
      "Install the BowNow tracking script on your website, import your existing contacts, and connect your email. No IT team required — our setup wizard guides you through every step.",
    color: "oklch(0.58 0.21 28)",
    bg: "oklch(0.98 0.01 28)",
  },
  {
    step: "02",
    icon: Zap,
    title: "Identify & score leads automatically",
    description:
      "BowNow immediately starts tracking which companies visit your website, scoring their intent based on behavior, and surfacing the hottest prospects to your sales team in real time.",
    color: "oklch(0.48 0.09 250)",
    bg: "oklch(0.97 0.01 250)",
  },
  {
    step: "03",
    icon: TrendingUp,
    title: "Nurture, convert & grow",
    description:
      "Launch automated email campaigns to warm up cold leads, let your sales team focus on hot prospects, and watch your pipeline grow — all tracked in one clean dashboard.",
    color: "oklch(0.55 0.15 180)",
    bg: "oklch(0.97 0.01 180)",
  },
];

export default function HowItWorksSection() {
  return (
    <section
      className="py-24 lg:py-32"
      style={{ backgroundColor: "oklch(0.96 0.004 80)" }}
    >
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-label mb-4">How It Works</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display mt-4"
            style={{ color: "oklch(0.22 0.06 250)" }}
          >
            From sign-up to
            <br />
            <span style={{ color: "oklch(0.58 0.21 28)" }}>first lead in under an hour</span>
          </motion.h2>
        </div>

        {/* Steps */}
        <div className="relative grid md:grid-cols-3 gap-8">
          {/* Connecting line (desktop only) */}
          <div
            className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 pointer-events-none"
            style={{
              background: "linear-gradient(to right, oklch(0.58 0.21 28), oklch(0.48 0.09 250), oklch(0.55 0.15 180))",
              top: "3rem",
              left: "20%",
              right: "20%",
            }}
          />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="relative flex flex-col items-center text-center gap-5"
              >
                {/* Step number + icon */}
                <div className="relative">
                  <div
                    className="w-24 h-24 rounded-2xl flex items-center justify-center shadow-lg"
                    style={{ backgroundColor: step.bg }}
                  >
                    <Icon className="w-10 h-10" style={{ color: step.color }} />
                  </div>
                  <div
                    className="absolute -top-3 -right-3 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-display text-white"
                    style={{ backgroundColor: step.color }}
                  >
                    {step.step}
                  </div>
                </div>

                {/* Content */}
                <div>
                  <h3
                    className="text-lg font-bold font-display mb-2"
                    style={{ color: "oklch(0.22 0.06 250)" }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "oklch(0.45 0.04 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-center mt-14"
        >
          <a href="#demo" className="btn-coral text-base px-8 py-3.5">
            Get Started Free — No Credit Card
          </a>
          <p
            className="text-sm mt-3"
            style={{ color: "oklch(0.52 0.03 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Registration complete in 3 minutes. Start generating leads today.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
