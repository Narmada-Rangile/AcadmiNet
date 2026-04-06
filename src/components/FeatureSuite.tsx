"use client";

import { motion } from "framer-motion";
import { useView } from "@/context/ViewContext";

const features = {
  student: [
    {
      icon: "🛡️",
      title: "Verified Identity",
      description: "One verified academic profile that proves who you are — authenticated via your institutional email or student ID.",
      gradient: "from-gold/20 to-amber-100",
    },
    {
      icon: "📡",
      title: "Context-Aware Feed",
      description: "Not cat videos — a feed of papers, projects, opportunities, and campus events relevant to YOUR field and interests.",
      gradient: "from-accent/20 to-teal-100",
    },
    {
      icon: "🌐",
      title: "Cross-Institution Discovery",
      description: "Find collaborators, mentors, and peers at any of India's 50,000+ institutions — not just your own campus.",
      gradient: "from-primary/20 to-blue-100",
    },
    {
      icon: "💼",
      title: "Opportunity Board",
      description: "Research positions, internships, conferences, and grants — all in one place, matched to your academic profile.",
      gradient: "from-purple-200 to-pink-100",
    },
    {
      icon: "🤝",
      title: "Collaboration Requests",
      description: "Send structured collaboration requests with context — no more cold emails that get ignored.",
      gradient: "from-green-200 to-emerald-100",
    },
    {
      icon: "📄",
      title: "Academic CV Export",
      description: "Your profile instantly becomes a professional academic CV / resume — one click to PDF, always up to date.",
      gradient: "from-orange-200 to-amber-100",
    },
  ],
  professor: [
    {
      icon: "🛡️",
      title: "Verified Faculty Profile",
      description: "A distinguished, verified profile that showcases your publications, grants, and teaching — discoverable worldwide.",
      gradient: "from-gold/20 to-amber-100",
    },
    {
      icon: "📡",
      title: "Research-First Feed",
      description: "A curated feed of papers in your domain, potential collaborators, and funding announcements — filtered by relevance.",
      gradient: "from-accent/20 to-teal-100",
    },
    {
      icon: "🔎",
      title: "Talent Discovery",
      description: "Search and filter students across all institutions by skills, publications, and projects — find your next research assistant.",
      gradient: "from-primary/20 to-blue-100",
    },
    {
      icon: "📋",
      title: "Lab Applications Portal",
      description: "Structured, filterable applications from students — complete with verified profiles so you see quality upfront.",
      gradient: "from-purple-200 to-pink-100",
    },
    {
      icon: "🤝",
      title: "Co-Author Matching",
      description: "Discover potential co-authors in complementary domains across institutions, with shared interests highlighted.",
      gradient: "from-green-200 to-emerald-100",
    },
    {
      icon: "📄",
      title: "Auto-Generated CV",
      description: "A continuously updated academic CV generated from your profile — ready for grant applications and tenure review.",
      gradient: "from-orange-200 to-amber-100",
    },
  ],
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function FeatureSuite() {
  const { view } = useView();
  const featureList = features[view];

  return (
    <section id="features" className="py-32 lg:py-40 bg-gradient-to-b from-white via-gray-50/50 to-white relative">
      {/* Decorative */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center justify-center text-center max-w-3xl mx-auto mb-20"
        >
          <span className="inline-block px-4 py-1.5 text-xs font-bold tracking-widest uppercase text-accent bg-accent/10 rounded-full mb-4">
            The Solution
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary leading-tight">
            Everything You Need,{" "}
            <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
              One Platform
            </span>
          </h2>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            {view === "student"
              ? "AcademiNet brings your entire academic life together — your identity, your work, and your opportunities."
              : "AcademiNet streamlines your academic workflow — from talent discovery to collaboration management."}
          </p>
        </motion.div>

        {/* Feature cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto"
        >
          {featureList.map((feature, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -6, scale: 1.02, transition: { duration: 0.3 } }}
              className={`group relative p-8 rounded-2xl bg-gradient-to-br ${feature.gradient} border border-white/60 backdrop-blur-sm hover:shadow-2xl hover:shadow-accent/10 transition-all duration-300 cursor-default text-center`}
            >
              {/* Icon */}
              <div className="text-4xl mb-5 flex justify-center">{feature.icon}</div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {feature.description}
              </p>

              {/* Arrow */}
              <div className="mt-5 flex items-center justify-center gap-2 text-accent text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span>Learn more</span>
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
