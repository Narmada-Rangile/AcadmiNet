"use client";

import { motion } from "framer-motion";
import WaitlistForm from "./WaitlistForm";
import VerifiedBadge from "./VerifiedBadge";
import { useView } from "@/context/ViewContext";

export default function Hero() {
  const { view } = useView();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-blue-50/50" />

      {/* Animated blobs */}
      <div className="absolute top-20 -left-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 -right-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-accent/5 to-primary/5 rounded-full blur-3xl" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#1B3A5C 1px, transparent 1px), linear-gradient(90deg, #1B3A5C 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left column — text */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 mb-6">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span className="text-xs font-semibold text-primary tracking-wide uppercase">
                  {view === "student" ? "For Students & Researchers" : "For Professors & Faculty"}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-primary leading-[1.1] tracking-tight">
                The Academic{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
                    Social Graph
                  </span>
                  <motion.span
                    className="absolute bottom-2 left-0 w-full h-3 bg-accent/15 rounded-full -z-0"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                    style={{ originX: 0 }}
                  />
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-lg sm:text-xl text-gray-600 max-w-xl leading-relaxed"
            >
              {view === "student"
                ? "Your academic identity — verified, portable, and permanent. Discover opportunities, collaborate across institutions, and build your scholarly presence."
                : "Your research identity — verified and globally discoverable. Connect with collaborators, mentor students, and amplify your academic influence."}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex items-center gap-4 flex-wrap"
            >
              <VerifiedBadge />
              <span className="text-sm text-gray-400">
                Institutional email verified profiles
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              <WaitlistForm />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="flex items-center gap-6 text-sm text-gray-400"
            >
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Free forever
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                No spam, ever
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Early access
              </span>
            </motion.div>
          </div>

          {/* Right column — profile mockup */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 1, type: "spring" }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Glow */}
              <div className="absolute -inset-4 bg-gradient-to-r from-accent/20 to-primary/20 rounded-3xl blur-2xl" />

              {/* Card */}
              <div className="relative bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
                {/* Header */}
                <div className="h-28 bg-gradient-to-r from-primary via-primary-light to-accent relative">
                  <div className="absolute inset-0 opacity-30"
                    style={{
                      backgroundImage: "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.2) 0%, transparent 50%)"
                    }}
                  />
                </div>

                {/* Avatar */}
                <div className="px-6 -mt-12 relative z-10">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-accent to-primary border-4 border-white shadow-lg flex items-center justify-center">
                    <span className="text-white text-3xl font-bold">
                      {view === "student" ? "AS" : "DR"}
                    </span>
                  </div>
                </div>

                {/* Profile info */}
                <div className="px-6 pt-3 pb-6 space-y-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-bold text-primary">
                        {view === "student" ? "Arjun Sharma" : "Dr. Priya Nair"}
                      </h3>
                      <VerifiedBadge />
                    </div>
                    <p className="text-sm text-gray-500">
                      {view === "student"
                        ? "B.Tech CSE · IIT (ISM) Dhanbad · 2024"
                        : "Assoc. Professor, CS · IIT Bombay"}
                    </p>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-3">
                    {(view === "student"
                      ? [
                          { label: "Papers", value: "3" },
                          { label: "Projects", value: "12" },
                          { label: "Collabs", value: "8" },
                        ]
                      : [
                          { label: "Citations", value: "2.4K" },
                          { label: "Papers", value: "47" },
                          { label: "Mentees", value: "32" },
                        ]
                    ).map((stat) => (
                      <div
                        key={stat.label}
                        className="text-center p-2 rounded-xl bg-gray-50"
                      >
                        <p className="text-lg font-bold text-primary">
                          {stat.value}
                        </p>
                        <p className="text-xs text-gray-400">{stat.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {(view === "student"
                      ? ["Machine Learning", "NLP", "Python", "Research"]
                      : ["Deep Learning", "Computer Vision", "PhD Supervisor", "IEEE Fellow"]
                    ).map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-medium rounded-full bg-accent/10 text-accent-dark"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action */}
                  <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-primary to-primary-light text-white text-sm font-semibold hover:shadow-lg transition-all">
                    {view === "student" ? "Connect" : "Request Collaboration"}
                  </button>
                </div>
              </div>

              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-4 px-4 py-2 rounded-xl bg-white shadow-lg border border-gray-100"
              >
                <span className="text-xs font-semibold text-accent">🔍 Discovered by MIT Lab</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-4 -left-4 px-4 py-2 rounded-xl bg-white shadow-lg border border-gray-100"
              >
                <span className="text-xs font-semibold text-primary">📄 CV exported in 1-click</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
