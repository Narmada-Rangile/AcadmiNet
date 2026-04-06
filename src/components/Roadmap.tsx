"use client";

import { motion } from "framer-motion";

const milestones = [
  {
    year: "Year 1",
    period: "2025 – 2026",
    title: "Seed Colleges",
    description: "Launch at 5 seed colleges including IIT (ISM) Dhanbad. Onboard 10K verified users. Validate core features: profiles, feeds, and CV export.",
    items: [
      "5 seed institutions onboarded",
      "10,000+ verified student & faculty profiles",
      "Core platform: profiles, feed, discovery",
      "Mobile app beta launch",
    ],
    color: "from-accent to-accent-light",
    dotColor: "bg-accent",
    active: true,
  },
  {
    year: "Year 2",
    period: "2026 – 2027",
    title: "50+ Colleges",
    description: "Expand to 50+ colleges across India. Introduce Opportunity Board, Collaboration Requests, and institutional partnerships.",
    items: [
      "50+ institutions across 10+ cities",
      "100,000+ active users",
      "Opportunity Board & job matching",
      "API for institutional integration",
    ],
    color: "from-primary to-primary-light",
    dotColor: "bg-primary",
    active: false,
  },
  {
    year: "Year 3",
    period: "2027 – 2028",
    title: "National Launch",
    description: "Full national coverage. Monetize via premium features, institutional subscriptions, and recruitment partnerships.",
    items: [
      "500+ institutions nationwide",
      "1M+ active users",
      "Revenue via institutional SaaS & premium",
      "International expansion begins",
    ],
    color: "from-gold to-gold-light",
    dotColor: "bg-gold",
    active: false,
  },
];

export default function Roadmap() {
  return (
    <section id="roadmap" className="py-32 lg:py-40 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center justify-center text-center max-w-3xl mx-auto mb-24"
        >
          <span className="inline-block px-4 py-1.5 text-xs font-bold tracking-widest uppercase text-primary bg-primary/10 rounded-full mb-4">
            Roadmap
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary leading-tight">
            Our Path to{" "}
            <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              Scale
            </span>
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            A phased approach to becoming India&apos;s academic social infrastructure.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent via-primary to-gold lg:-translate-x-0.5" />

          {milestones.map((milestone, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className={`relative flex flex-col lg:flex-row items-start mb-16 last:mb-0 ${
                i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-6 lg:left-1/2 -translate-x-1/2 z-10">
                <div
                  className={`w-12 h-12 rounded-full ${milestone.dotColor} flex items-center justify-center shadow-lg ${
                    milestone.active ? "ring-4 ring-accent/20 animate-pulse" : ""
                  }`}
                >
                  <span className="text-white text-sm font-bold">
                    {milestone.year.replace("Year ", "")}
                  </span>
                </div>
              </div>

              {/* Content card */}
              <div
                className={`ml-20 lg:ml-0 lg:w-[calc(50%-3rem)] ${
                  i % 2 === 0 ? "lg:mr-auto lg:pr-12" : "lg:ml-auto lg:pl-12"
                }`}
              >
                <div className="p-8 rounded-2xl bg-white border border-gray-100 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-center gap-3 mb-3">
                    <span
                      className={`px-3 py-1 text-xs font-bold rounded-full bg-gradient-to-r ${milestone.color} text-white`}
                    >
                      {milestone.year}
                    </span>
                    <span className="text-xs text-gray-400">
                      {milestone.period}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-sm text-gray-500 mb-4 leading-relaxed">
                    {milestone.description}
                  </p>
                  <ul className="space-y-2">
                    {milestone.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm">
                        <svg
                          className="w-4 h-4 text-accent mt-0.5 flex-shrink-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-gray-600">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
