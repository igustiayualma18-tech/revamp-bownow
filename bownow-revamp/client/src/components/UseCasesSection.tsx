/* =============================================================
   BowNow Use Cases — "Warm Precision" design
   Tabbed use cases for Sales and Marketing teams
   ============================================================= */

import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight, Phone, Users, TrendingUp, Megaphone } from "lucide-react";

const cases = [
  {
    tab: "Sales",
    icon: Phone,
    title: "Follow up with potential clients more effectively",
    department: "Sales",
    objective: "Streamline the follow-up process",
    body: "One of the biggest challenges for salespeople is knowing when and how to follow up. BowNow's hot lead scoring automatically surfaces prospects who have recently visited your website or opened your emails — so your team always knows who to call next, and why.",
    outcomes: [
      "Reduce time spent on cold outreach by 40%",
      "Increase appointment rates with behavioral triggers",
      "Never miss a follow-up with automated task reminders",
    ],
  },
  {
    tab: "Inside Sales",
    icon: Users,
    title: "Set up a high-performing inside sales team",
    department: "Sales",
    objective: "Streamline division of labor for meeting creation",
    body: "As companies grow, the division between marketing and inside sales becomes critical. BowNow bridges the gap — marketing generates and nurtures leads, while inside sales receives a prioritized hot list every morning, ready to convert.",
    outcomes: [
      "Clear handoff between marketing and sales",
      "Daily hot lead list delivered automatically",
      "Track each rep's pipeline and conversion rate",
    ],
  },
  {
    tab: "Appointments",
    icon: TrendingUp,
    title: "Increase appointment rates via telephone",
    department: "Sales",
    objective: "Streamline business meeting creation",
    body: "Cold calling is less effective than ever. BowNow transforms cold calls into warm calls by giving your team context before they dial — which pages the prospect visited, which emails they opened, and what their lead score is.",
    outcomes: [
      "2x higher appointment rates vs. cold calling",
      "Call prep in seconds with full lead context",
      "Prioritize calls by lead score and recent activity",
    ],
  },
  {
    tab: "Exhibitions",
    icon: Megaphone,
    title: "Maximize business meetings from trade shows",
    department: "Marketing",
    objective: "Maximize the effectiveness of exhibitions",
    body: "Trade shows generate a flood of business cards — and most of them go cold. BowNow lets you import all exhibition contacts, send a targeted follow-up email sequence within 24 hours, and track which leads engage so sales can prioritize their outreach.",
    outcomes: [
      "Import exhibition contacts in bulk",
      "Automated post-show email sequences",
      "Track engagement to identify hot leads from the event",
    ],
  },
];

export default function UseCasesSection() {
  const [activeTab, setActiveTab] = useState(0);
  const active = cases[activeTab];
  const Icon = active.icon;

  return (
    <section
      id="case-studies"
      className="py-24 lg:py-32"
      style={{ backgroundColor: "oklch(0.96 0.004 80)" }}
    >
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-label mb-4">Business Cases</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display mt-4"
            style={{ color: "oklch(0.22 0.06 250)" }}
          >
            How teams use BowNow
            <br />
            <span style={{ color: "oklch(0.58 0.21 28)" }}>to hit their targets</span>
          </motion.h2>
        </div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-wrap gap-2 justify-center mb-10"
        >
          {cases.map((c, i) => (
            <button
              key={c.tab}
              onClick={() => setActiveTab(i)}
              className="px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 font-display"
              style={
                activeTab === i
                  ? {
                      backgroundColor: "oklch(0.22 0.06 250)",
                      color: "white",
                    }
                  : {
                      backgroundColor: "white",
                      color: "oklch(0.45 0.04 250)",
                      border: "1.5px solid oklch(0.90 0.008 80)",
                    }
              }
            >
              {c.tab}
            </button>
          ))}
        </motion.div>

        {/* Active case */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-2xl p-8 lg:p-12 border"
          style={{ borderColor: "oklch(0.90 0.008 80)" }}
        >
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            {/* Left */}
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: "oklch(0.96 0.02 28)" }}
                >
                  <Icon className="w-5 h-5" style={{ color: "oklch(0.58 0.21 28)" }} />
                </div>
                <div>
                  <span
                    className="text-xs font-semibold uppercase tracking-wider font-display"
                    style={{ color: "oklch(0.58 0.21 28)" }}
                  >
                    {active.department}
                  </span>
                  <div
                    className="text-xs"
                    style={{ color: "oklch(0.52 0.03 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    Objective: {active.objective}
                  </div>
                </div>
              </div>

              <h3
                className="text-xl sm:text-2xl font-bold font-display"
                style={{ color: "oklch(0.22 0.06 250)" }}
              >
                {active.title}
              </h3>

              <p
                className="text-base leading-relaxed"
                style={{ color: "oklch(0.45 0.04 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {active.body}
              </p>

              <a
                href="#demo"
                className="btn-coral self-start mt-2"
              >
                See How It Works
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Right: Outcomes */}
            <div
              className="rounded-xl p-6 flex flex-col gap-4"
              style={{ backgroundColor: "oklch(0.97 0.005 80)" }}
            >
              <h4
                className="text-sm font-bold uppercase tracking-wider font-display"
                style={{ color: "oklch(0.52 0.03 250)" }}
              >
                Key Outcomes
              </h4>
              {active.outcomes.map((outcome, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5 font-display"
                    style={{
                      backgroundColor: "oklch(0.22 0.06 250)",
                      color: "white",
                    }}
                  >
                    {i + 1}
                  </div>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "oklch(0.35 0.04 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {outcome}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
