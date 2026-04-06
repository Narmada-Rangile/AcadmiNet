"use client";

import { motion } from "framer-motion";
import { useView } from "@/context/ViewContext";

const painPoints = {
  student: [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      title: "No Academic Presence",
      description: "Your projects, papers, and achievements live in silos — buried in local drives and forgotten folders.",
      color: "from-red-500/10 to-orange-500/10",
      borderColor: "border-red-200",
      iconColor: "text-red-500",
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
      title: "No Discovery",
      description: "Brilliant students at tier-2/3 colleges remain invisible — no way for labs or companies to find them.",
      color: "from-amber-500/10 to-yellow-500/10",
      borderColor: "border-amber-200",
      iconColor: "text-amber-500",
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Luck-Based Opportunities",
      description: "Research positions, internships, and collaborations depend on who you know — not what you know.",
      color: "from-purple-500/10 to-pink-500/10",
      borderColor: "border-purple-200",
      iconColor: "text-purple-500",
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
        </svg>
      ),
      title: "Fragmented Tools",
      description: "LinkedIn for profiles, WhatsApp for groups, email for professors, Google Drive for CVs — nothing connects.",
      color: "from-blue-500/10 to-cyan-500/10",
      borderColor: "border-blue-200",
      iconColor: "text-blue-500",
    },
  ],
  professor: [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      title: "Talent Is Invisible",
      description: "Finding genuine research talent across India's 50,000+ institutions is nearly impossible.",
      color: "from-red-500/10 to-orange-500/10",
      borderColor: "border-red-200",
      iconColor: "text-red-500",
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: "Collaboration Friction",
      description: "No structured way to discover co-authors, reviewers, or interdisciplinary partners at other institutions.",
      color: "from-amber-500/10 to-yellow-500/10",
      borderColor: "border-amber-200",
      iconColor: "text-amber-500",
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
      title: "Admin Overhead",
      description: "Manually tracking mentee progress, writing recommendations, and managing lab applications wastes hours weekly.",
      color: "from-purple-500/10 to-pink-500/10",
      borderColor: "border-purple-200",
      iconColor: "text-purple-500",
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: "Inbox Overload",
      description: "Hundreds of unfiltered emails from students — no way to assess quality or fit before responding.",
      color: "from-blue-500/10 to-cyan-500/10",
      borderColor: "border-blue-200",
      iconColor: "text-blue-500",
    },
  ],
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function PainGrid() {
  const { view } = useView();
  const points = painPoints[view];

  return (
    <section id="problem" className="py-32 lg:py-40 bg-white relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center justify-center text-center max-w-3xl mx-auto mb-20"
        >
          <span className="inline-block px-4 py-1.5 text-xs font-bold tracking-widest uppercase text-red-500 bg-red-50 rounded-full mb-4">
            The Problem
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary leading-tight">
            Academia Is{" "}
            <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
              Broken
            </span>
          </h2>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            {view === "student"
              ? "Millions of talented students are trapped in silos — invisible to the academic world beyond their campus."
              : "Professors waste countless hours on administrative friction instead of focusing on what matters — research and mentorship."}
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto"
        >
          {points.map((point, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className={`group relative p-6 rounded-2xl bg-gradient-to-br ${point.color} border ${point.borderColor} hover:shadow-xl transition-shadow duration-300 text-center`}
            >
              <div className={`mb-4 ${point.iconColor} flex justify-center`}>{point.icon}</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">
                {point.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {point.description}
              </p>
              {/* Corner number */}
              <span className="absolute top-4 right-4 text-4xl font-black text-gray-900/5">
                {String(i + 1).padStart(2, "0")}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
