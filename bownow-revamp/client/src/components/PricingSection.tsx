/* =============================================================
   BowNow Pricing — "Warm Precision" design
   3 pricing tiers with highlighted recommended plan
   ============================================================= */

import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    description: "Perfect for small teams getting started with marketing automation.",
    cta: "Start Free",
    ctaStyle: "outline",
    highlight: false,
    features: [
      "Up to 100 tracked leads",
      "Basic web analytics",
      "1 email campaign/month",
      "Inquiry form builder",
      "Email support",
    ],
  },
  {
    name: "Growth",
    price: "Contact Us",
    period: "",
    description: "For growing SMEs ready to scale their lead generation and sales pipeline.",
    cta: "Request Pricing",
    ctaStyle: "coral",
    highlight: true,
    badge: "Most Popular",
    features: [
      "Unlimited tracked leads",
      "Full web analytics & heatmaps",
      "Unlimited email campaigns",
      "Hot lead scoring & alerts",
      "CRM & lead management",
      "Sales process automation",
      "Graphical reports & dashboards",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Tailored solutions for larger teams with advanced requirements.",
    cta: "Talk to Sales",
    ctaStyle: "navy",
    highlight: false,
    features: [
      "Everything in Growth",
      "Account-based marketing",
      "Custom integrations & API",
      "Dedicated account manager",
      "SLA & uptime guarantee",
      "Custom onboarding & training",
    ],
  },
];

export default function PricingSection() {
  return (
    <section
      id="pricing"
      className="py-24 lg:py-32"
      style={{ backgroundColor: "oklch(0.99 0.002 80)" }}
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
            <span className="section-label mb-4">Pricing</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display mt-4"
            style={{ color: "oklch(0.22 0.06 250)" }}
          >
            Simple, transparent
            <br />
            <span style={{ color: "oklch(0.58 0.21 28)" }}>pricing for every stage</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-4 text-lg leading-relaxed"
            style={{ color: "oklch(0.45 0.04 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Start free and scale as your business grows. No hidden fees,
            no long-term contracts required.
          </motion.p>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`relative rounded-2xl p-8 flex flex-col gap-6 border ${
                plan.highlight ? "shadow-2xl" : ""
              }`}
              style={
                plan.highlight
                  ? {
                      backgroundColor: "oklch(0.22 0.06 250)",
                      borderColor: "oklch(0.22 0.06 250)",
                    }
                  : {
                      backgroundColor: "white",
                      borderColor: "oklch(0.90 0.008 80)",
                    }
              }
            >
              {/* Badge */}
              {plan.badge && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold font-display"
                  style={{
                    backgroundColor: "oklch(0.58 0.21 28)",
                    color: "white",
                  }}
                >
                  {plan.badge}
                </div>
              )}

              {/* Plan name & price */}
              <div>
                <h3
                  className="text-lg font-bold font-display mb-1"
                  style={{ color: plan.highlight ? "oklch(0.72 0.03 250)" : "oklch(0.52 0.03 250)" }}
                >
                  {plan.name}
                </h3>
                <div
                  className="text-4xl font-extrabold font-display"
                  style={{ color: plan.highlight ? "white" : "oklch(0.22 0.06 250)" }}
                >
                  {plan.price}
                </div>
                <p
                  className="text-sm mt-2 leading-relaxed"
                  style={{
                    color: plan.highlight ? "oklch(0.72 0.03 250)" : "oklch(0.52 0.03 250)",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                  }}
                >
                  {plan.description}
                </p>
              </div>

              {/* CTA */}
              {plan.ctaStyle === "coral" ? (
                <a href="#demo" className="btn-coral text-center">
                  {plan.cta}
                  <ArrowRight className="w-4 h-4" />
                </a>
              ) : plan.ctaStyle === "navy" ? (
                <a href="#demo" className="btn-navy text-center">
                  {plan.cta}
                </a>
              ) : (
                <a href="#demo" className="btn-outline-navy text-center">
                  {plan.cta}
                </a>
              )}

              {/* Divider */}
              <div
                className="border-t"
                style={{
                  borderColor: plan.highlight
                    ? "oklch(0.30 0.06 250)"
                    : "oklch(0.90 0.008 80)",
                }}
              />

              {/* Features */}
              <ul className="flex flex-col gap-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-4 h-4 flex-shrink-0 mt-0.5"
                      style={{
                        color: plan.highlight
                          ? "oklch(0.78 0.10 28)"
                          : "oklch(0.58 0.21 28)",
                      }}
                    />
                    <span
                      className="text-sm leading-relaxed"
                      style={{
                        color: plan.highlight ? "oklch(0.85 0.02 250)" : "oklch(0.35 0.04 250)",
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                      }}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-center text-sm mt-8"
          style={{ color: "oklch(0.52 0.03 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          All plans include a free trial. No credit card required to get started.
          Questions?{" "}
          <a
            href="#contact"
            className="underline font-medium"
            style={{ color: "oklch(0.58 0.21 28)" }}
          >
            Contact our team.
          </a>
        </motion.p>
      </div>
    </section>
  );
}
