/* =============================================================
   BowNow Stats Band — "Warm Precision" design
   Full-width deep navy band with animated count-up stats
   ============================================================= */

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function useCountUp(target: number, duration = 1800, inView = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);
  return count;
}

const stats = [
  { value: 11000, suffix: "+", label: "Active Clients", sublabel: "Across Southeast Asia" },
  { value: 98, suffix: ".4%", label: "Retention Rate", sublabel: "Industry-leading loyalty" },
  { value: 3, suffix: " min", label: "Setup Time", sublabel: "Start generating leads today" },
  { value: 68, suffix: " pages", label: "Free B2B Handbook", sublabel: "Download at no cost" },
];

function StatItem({ stat, inView }: { stat: typeof stats[0]; inView: boolean }) {
  const count = useCountUp(stat.value, 1600, inView);
  return (
    <div className="flex flex-col items-center text-center gap-2">
      <div className="flex items-baseline gap-0.5">
        <span
          className="text-4xl lg:text-5xl font-extrabold font-display"
          style={{ color: "white" }}
        >
          {count.toLocaleString()}
        </span>
        <span
          className="text-2xl font-bold font-display"
          style={{ color: "oklch(0.78 0.10 28)" }}
        >
          {stat.suffix}
        </span>
      </div>
      <div>
        <div
          className="text-base font-semibold font-display"
          style={{ color: "white" }}
        >
          {stat.label}
        </div>
        <div
          className="text-sm mt-0.5"
          style={{ color: "oklch(0.72 0.03 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          {stat.sublabel}
        </div>
      </div>
    </div>
  );
}

export default function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-20 lg:py-24"
      style={{ backgroundColor: "oklch(0.22 0.06 250)" }}
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2
            className="text-2xl sm:text-3xl font-bold font-display"
            style={{ color: "white" }}
          >
            Trusted by over{" "}
            <span style={{ color: "oklch(0.78 0.10 28)" }}>11,000 businesses</span>
            {" "}across Southeast Asia
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <StatItem stat={stat} inView={inView} />
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 pt-12 border-t text-center"
          style={{ borderColor: "oklch(0.30 0.06 250)" }}
        >
          <p
            className="text-base mb-6"
            style={{ color: "oklch(0.72 0.03 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Ready to join thousands of growing businesses?
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#demo"
              className="btn-coral text-base px-8 py-3.5"
            >
              Start Free Trial — No Credit Card
            </a>
            <a
              href="#demo"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg font-semibold text-sm transition-all duration-200 border-2 font-display"
              style={{ borderColor: "oklch(0.72 0.03 250)", color: "white" }}
            >
              Request a Demo
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
