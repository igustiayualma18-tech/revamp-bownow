/* =============================================================
   BowNow Resources + Blog — "Warm Precision" design
   Free eBook cards + latest blog article cards
   ============================================================= */

import { motion } from "framer-motion";
import { Download, ArrowRight, BookOpen } from "lucide-react";

const ebooks = [
  {
    title: "BowNow Guide",
    description:
      "The essential introduction to BowNow — concepts, features, and pricing plans explained in plain language.",
    tag: "Getting Started",
    color: "oklch(0.58 0.21 28)",
    bg: "oklch(0.98 0.01 28)",
  },
  {
    title: "MA Introduction Checklist",
    description:
      "A practical checklist to assess your company's readiness before implementing marketing automation.",
    tag: "Planning",
    color: "oklch(0.48 0.09 250)",
    bg: "oklch(0.97 0.01 250)",
  },
  {
    title: "B2B Marketing Handbook",
    description:
      "68 pages of essential B2B digital marketing knowledge — strategy, tactics, and real-world examples for Southeast Asian markets.",
    tag: "Strategy",
    color: "oklch(0.55 0.15 180)",
    bg: "oklch(0.97 0.01 180)",
  },
  {
    title: "Digital Marketing Guide",
    description:
      "Why digital marketing matters now, common evaluation mistakes, and how to avoid the pitfalls of marketing automation.",
    tag: "Education",
    color: "oklch(0.58 0.21 28)",
    bg: "oklch(0.98 0.01 28)",
  },
];

const articles = [
  {
    title: "How to Choose the Right Marketing Automation Tool for Your SME",
    excerpt:
      "Ready for Marketing Automation but overwhelmed by the options? Here is a simple 4-point checklist for SMEs in Southeast Asia.",
    tag: "Guide",
    readTime: "5 min read",
  },
  {
    title: "Lead Scoring 101: How to Focus Your Sales Team on the Hottest Leads",
    excerpt:
      "Not all leads are created equal. Learn how Lead Scoring automatically finds the needles of gold in your haystack of leads.",
    tag: "Sales",
    readTime: "4 min read",
  },
  {
    title: "Uncover Hidden Leads: Identify Potential Customers Visiting Your Website",
    excerpt:
      "Your best future customers are visiting your website right now, and you don't even know it. Here's how to unmask them.",
    tag: "Analytics",
    readTime: "6 min read",
  },
];

export default function ResourcesSection() {
  return (
    <>
      {/* Resources / eBooks */}
      <section
        id="resources"
        className="py-24 lg:py-32"
        style={{ backgroundColor: "oklch(0.99 0.002 80)" }}
      >
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="section-label mb-4">Free Resources</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display mt-4"
              style={{ color: "oklch(0.22 0.06 250)" }}
            >
              Learn B2B marketing
              <br />
              <span style={{ color: "oklch(0.58 0.21 28)" }}>at your own pace</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mt-4 text-lg leading-relaxed"
              style={{ color: "oklch(0.45 0.04 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Download our free guides and handbooks — no email required for most resources.
            </motion.p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ebooks.map((book, i) => (
              <motion.div
                key={book.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="card-hover bg-white rounded-2xl p-6 flex flex-col gap-4 border"
                style={{ borderColor: "oklch(0.90 0.008 80)" }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: book.bg }}
                >
                  <BookOpen className="w-6 h-6" style={{ color: book.color }} />
                </div>
                <div>
                  <span
                    className="text-xs font-semibold uppercase tracking-wider font-display"
                    style={{ color: book.color }}
                  >
                    {book.tag}
                  </span>
                  <h3
                    className="text-base font-bold mt-1 mb-2 font-display"
                    style={{ color: "oklch(0.22 0.06 250)" }}
                  >
                    {book.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "oklch(0.52 0.03 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {book.description}
                  </p>
                </div>
                <a
                  href="#resources"
                  className="mt-auto flex items-center gap-2 text-sm font-semibold font-display transition-colors"
                  style={{ color: book.color }}
                >
                  <Download className="w-4 h-4" />
                  Download Free
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog */}
      <section
        id="blog"
        className="py-24 lg:py-32"
        style={{ backgroundColor: "oklch(0.96 0.004 80)" }}
      >
        <div className="container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <span className="section-label mb-4">Blog</span>
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="text-3xl sm:text-4xl font-extrabold font-display mt-4"
                style={{ color: "oklch(0.22 0.06 250)" }}
              >
                Sales & Marketing Tips
                <br />
                <span style={{ color: "oklch(0.58 0.21 28)" }}>for Southeast Asian SMEs</span>
              </motion.h2>
            </div>
            <motion.a
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              href="#blog"
              className="flex items-center gap-2 text-sm font-semibold font-display whitespace-nowrap"
              style={{ color: "oklch(0.58 0.21 28)" }}
            >
              View all articles
              <ArrowRight className="w-4 h-4" />
            </motion.a>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {articles.map((article, i) => (
              <motion.article
                key={article.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="card-hover bg-white rounded-2xl p-6 flex flex-col gap-4 border"
                style={{ borderColor: "oklch(0.90 0.008 80)" }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full font-display"
                    style={{
                      backgroundColor: "oklch(0.96 0.02 28)",
                      color: "oklch(0.58 0.21 28)",
                    }}
                  >
                    {article.tag}
                  </span>
                  <span
                    className="text-xs"
                    style={{ color: "oklch(0.52 0.03 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {article.readTime}
                  </span>
                </div>
                <h3
                  className="text-base font-bold leading-snug font-display"
                  style={{ color: "oklch(0.22 0.06 250)" }}
                >
                  {article.title}
                </h3>
                <p
                  className="text-sm leading-relaxed flex-1"
                  style={{ color: "oklch(0.52 0.03 250)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {article.excerpt}
                </p>
                <a
                  href="#blog"
                  className="flex items-center gap-2 text-sm font-semibold font-display transition-colors"
                  style={{ color: "oklch(0.58 0.21 28)" }}
                >
                  Read article
                  <ArrowRight className="w-4 h-4" />
                </a>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
