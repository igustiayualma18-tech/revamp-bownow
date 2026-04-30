/* =============================================================
   BowNow Features — "Warm Precision" design
   3-column card grid with icon + title + description
   Alternating full-width feature spotlights
   ============================================================= */

import { motion } from "framer-motion";
import {
  Users,
  BarChart3,
  Mail,
  Target,
  FileText,
  Shield,
  TrendingUp,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Users,
    title: "CRM & Lead Management",
    description:
      "Manage all your leads and prospects in one place. Track status, log activities, and run account-based marketing campaigns with ease.",
    color: "oklch(0.58 0.21 28)",
    bg: "oklch(0.98 0.01 28)",
  },
  {
    icon: BarChart3,
    title: "Web Analytics & Tracking",
    description:
      "See exactly which companies are visiting your website, what pages they browse, and how long they stay — even before they fill out a form.",
    color: "oklch(0.48 0.09 250)",
    bg: "oklch(0.97 0.01 250)",
  },
  {
    icon: Mail,
    title: "Email Marketing",
    description:
      "Send targeted email campaigns to segmented lists. Track open rates, click rates, and automate follow-up sequences without any coding.",
    color: "oklch(0.55 0.15 180)",
    bg: "oklch(0.97 0.01 180)",
  },
  {
    icon: Target,
    title: "Hot Lead Scoring",
    description:
      "Automatically score leads based on their online behavior. Your sales team always knows who to call first — the hottest leads rise to the top.",
    color: "oklch(0.58 0.21 28)",
    bg: "oklch(0.98 0.01 28)",
  },
  {
    icon: FileText,
    title: "Inquiry Form Builder",
    description:
      "Create custom inquiry forms and embed them on your website in minutes. Every submission is automatically captured as a lead in BowNow.",
    color: "oklch(0.48 0.09 250)",
    bg: "oklch(0.97 0.01 250)",
  },
  {
    icon: TrendingUp,
    title: "Graphical Reports",
    description:
      "Visualize your pipeline, campaign performance, and lead funnel with clear, intuitive charts. Share reports with your team in one click.",
    color: "oklch(0.55 0.15 180)",
    bg: "oklch(0.97 0.01 180)",
  },
  {
    icon: Zap,
    title: "Sales Process Automation",
    description:
      "Set up automated nurture sequences, task reminders, and follow-up triggers so no lead ever falls through the cracks again.",
    color: "oklch(0.58 0.21 28)",
    bg: "oklch(0.98 0.01 28)",
  },
  {
    icon: Shield,
    title: "Privacy & Compliance",
    description:
      "Built with PDPA and GDPR compliance in mind. Manage consent, unsubscribes, and data retention policies with confidence.",
    color: "oklch(0.48 0.09 250)",
    bg: "oklch(0.97 0.01 250)",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.5, ease: "easeOut" as const },
  }),
};

export default function FeaturesSection() {
  return (
    <section
      id="features"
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
            <span className="section-label mb-4">Features</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display mt-4"
            style={{ color: "oklch(0.22 0.06 250)" }}
          >
            Everything you need to
            <br />
            <span style={{ color: "oklch(0.58 0.21 28)" }}>grow your B2B pipeline</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-4 text-lg leading-relaxed"
            style={{ color: "oklch(0.45 0.04 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            BowNow bundles all the tools a growing SME needs into one
            affordable, easy-to-use platform. No technical expertise required.
          </motion.p>
        </div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={cardVariants}
                className="card-hover bg-white rounded-2xl p-6 flex flex-col gap-4 border"
                style={{ borderColor: "oklch(0.90 0.008 80)" }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: feature.bg }}
                >
                  <Icon className="w-5 h-5" style={{ color: feature.color }} />
                </div>
                <div>
                  <h3
                    className="text-base font-bold mb-2 font-display"
                    style={{ color: "oklch(0.22 0.06 250)" }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "oklch(0.52 0.03 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {feature.description}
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
          transition={{ duration: 0.5 }}
          className="text-center mt-12"
        >
          <a href="#demo" className="btn-coral text-base px-8 py-3.5">
            See All Features
          </a>
        </motion.div>
      </div>
    </section>
  );
}
