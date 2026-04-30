/* =============================================================
   BowNow Why Section — "Warm Precision" design
   Alternating image + text spotlights for 3 core pillars
   ============================================================= */

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const pillars = [
  {
    label: "CRM & Lead Management",
    title: "Better manage every lead, from first touch to closed deal",
    description:
      "BowNow's CRM gives your sales team a clear view of every prospect. Track lead status, log call notes, manage follow-up tasks, and run account-based marketing — all from a single dashboard that syncs in real time.",
    points: [
      "Manage lead status and individual activity logs",
      "Account-based marketing for key target accounts",
      "Segment leads by industry, company size, or behavior",
    ],
    image:
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663344634973/aHSzW7HyAcfkSAHSkfUHrn/bownow-hero-dashboard-VpJhSPQvbxut5woM5FEaub.webp",
    reverse: false,
  },
  {
    label: "Web Analytics",
    title: "Identify hidden prospects visiting your website right now",
    description:
      "Most website visitors leave without filling in a form. BowNow's tracking technology identifies the companies behind anonymous visits, scores their intent, and surfaces the hottest leads to your sales team automatically.",
    points: [
      "Identify companies from anonymous website traffic",
      "Track pages visited, time on site, and return visits",
      "Auto-score leads based on browsing behavior",
    ],
    image:
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663344634973/aHSzW7HyAcfkSAHSkfUHrn/bownow-analytics-G3n5wJ8omB4cmNgpPKdWeY.webp",
    reverse: true,
  },
  {
    label: "Email Marketing",
    title: "Nurture leads automatically with targeted email campaigns",
    description:
      "Set up automated email sequences that send the right message at the right time. BowNow's email marketing tools are designed for non-technical marketers — no HTML coding, no complex workflows, just results.",
    points: [
      "Drag-and-drop email builder with professional templates",
      "Automated nurture sequences triggered by lead behavior",
      "Real-time open rate, click rate, and unsubscribe tracking",
    ],
    image:
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663344634973/aHSzW7HyAcfkSAHSkfUHrn/bownow-features-email-27qKnfPUCyjLprTTjiWTHA.webp",
    reverse: false,
  },
];

export default function WhySection() {
  return (
    <section
      id="why"
      className="py-24 lg:py-32"
      style={{ backgroundColor: "oklch(0.99 0.002 80)" }}
    >
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-label mb-4">Why BowNow</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display mt-4"
            style={{ color: "oklch(0.22 0.06 250)" }}
          >
            Built for the way
            <br />
            <span style={{ color: "oklch(0.58 0.21 28)" }}>SMEs actually work</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-4 text-lg leading-relaxed"
            style={{ color: "oklch(0.45 0.04 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Unlike enterprise MA tools that require months of setup and a
            dedicated IT team, BowNow is designed to be running in 3 minutes —
            with results in your first week.
          </motion.p>
        </div>

        {/* Pillars */}
        <div className="flex flex-col gap-24">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.label}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                pillar.reverse ? "lg:grid-flow-col-dense" : ""
              }`}
            >
              {/* Text */}
              <div
                className={`flex flex-col gap-5 ${
                  pillar.reverse ? "lg:col-start-2" : ""
                }`}
              >
                <span className="section-label self-start">{pillar.label}</span>
                <h3
                  className="text-2xl sm:text-3xl font-bold font-display leading-tight"
                  style={{ color: "oklch(0.22 0.06 250)" }}
                >
                  {pillar.title}
                </h3>
                <p
                  className="text-base leading-relaxed"
                  style={{ color: "oklch(0.45 0.04 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {pillar.description}
                </p>
                <ul className="flex flex-col gap-3">
                  {pillar.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-5 h-5 flex-shrink-0 mt-0.5"
                        style={{ color: "oklch(0.58 0.21 28)" }}
                      />
                      <span
                        className="text-sm leading-relaxed"
                        style={{ color: "oklch(0.35 0.04 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                      >
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#demo"
                  className="btn-coral self-start mt-2"
                >
                  Learn More
                </a>
              </div>

              {/* Image */}
              <div
                className={`relative ${
                  pillar.reverse ? "lg:col-start-1 lg:row-start-1" : ""
                }`}
              >
                <div
                  className="rounded-2xl overflow-hidden shadow-xl"
                  style={{ boxShadow: "0 20px 60px oklch(0.22 0.06 250 / 0.12)" }}
                >
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    className="w-full h-auto"
                    loading="lazy"
                  />
                </div>
                {/* Decorative accent */}
                <div
                  className="absolute -z-10 rounded-2xl"
                  style={{
                    inset: "-12px",
                    background: i % 2 === 0
                      ? "oklch(0.96 0.02 28)"
                      : "oklch(0.95 0.02 250)",
                    transform: "rotate(2deg)",
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
