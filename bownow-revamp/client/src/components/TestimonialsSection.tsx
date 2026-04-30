/* =============================================================
   BowNow Testimonials — "Warm Precision" design
   Horizontal scroll of testimonial cards with star ratings
   ============================================================= */

import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "BowNow transformed how we follow up with leads. Our appointment rate increased by 35% in the first month. The hot lead scoring is a game-changer for our inside sales team.",
    name: "Sarah Tan",
    title: "Head of Sales",
    company: "TechNova Solutions",
    country: "Singapore",
    initials: "ST",
    color: "oklch(0.58 0.21 28)",
  },
  {
    quote:
      "We tried three other MA tools before BowNow. This is the only one our marketing team actually uses every day. Setup was genuinely 3 minutes — I timed it.",
    name: "Ahmad Razif",
    title: "Marketing Manager",
    company: "Brightpath Consulting",
    country: "Malaysia",
    initials: "AR",
    color: "oklch(0.48 0.09 250)",
  },
  {
    quote:
      "The web analytics feature alone is worth it. We can now see which companies are visiting our site and prioritize our outreach accordingly. Our pipeline has doubled.",
    name: "Nguyen Minh Duc",
    title: "CEO",
    company: "GrowthEdge Vietnam",
    country: "Vietnam",
    initials: "ND",
    color: "oklch(0.55 0.15 180)",
  },
  {
    quote:
      "As a non-technical marketer, I was nervous about MA tools. BowNow's interface is so clean and intuitive that I was running campaigns on day one. Excellent support team too.",
    name: "Priya Krishnan",
    title: "Digital Marketing Lead",
    company: "Summit Alliance",
    country: "Indonesia",
    initials: "PK",
    color: "oklch(0.58 0.21 28)",
  },
];

function StarRating() {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="w-4 h-4" viewBox="0 0 20 20" fill="oklch(0.78 0.15 80)">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section
      className="py-24 lg:py-32 overflow-hidden"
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
            <span className="section-label mb-4">Customer Stories</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display mt-4"
            style={{ color: "oklch(0.22 0.06 250)" }}
          >
            Loved by marketing teams
            <br />
            <span style={{ color: "oklch(0.58 0.21 28)" }}>across Southeast Asia</span>
          </motion.h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="card-hover bg-white rounded-2xl p-6 flex flex-col gap-4 border"
              style={{ borderColor: "oklch(0.90 0.008 80)" }}
            >
              <StarRating />
              <p
                className="text-sm leading-relaxed flex-1 italic"
                style={{ color: "oklch(0.35 0.04 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3 pt-2 border-t" style={{ borderColor: "oklch(0.93 0.006 80)" }}>
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold font-display flex-shrink-0"
                  style={{ backgroundColor: t.color }}
                >
                  {t.initials}
                </div>
                <div>
                  <div
                    className="text-sm font-semibold font-display"
                    style={{ color: "oklch(0.22 0.06 250)" }}
                  >
                    {t.name}
                  </div>
                  <div
                    className="text-xs"
                    style={{ color: "oklch(0.52 0.03 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {t.title}, {t.company}
                  </div>
                  <div
                    className="text-xs"
                    style={{ color: "oklch(0.65 0.02 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {t.country}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
