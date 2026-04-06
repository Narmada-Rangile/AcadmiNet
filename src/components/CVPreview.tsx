"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useView } from "@/context/ViewContext";
import VerifiedBadge from "./VerifiedBadge";

export default function CVPreview() {
  const { view } = useView();
  const [showCV, setShowCV] = useState(false);

  const studentProfile = {
    name: "Arjun Sharma",
    title: "B.Tech Computer Science & Engineering",
    institution: "IIT (ISM) Dhanbad",
    year: "2024",
    email: "arjun.sharma@iitism.ac.in",
    skills: ["Python", "Machine Learning", "NLP", "TensorFlow", "Research"],
    papers: [
      { title: "Attention-based NLP for Code Summarization", venue: "ICSE 2024", year: "2024" },
      { title: "Federated Learning in Academic Settings", venue: "NeurIPS Workshop", year: "2023" },
    ],
    projects: [
      "AcademiNet — Academic Social Network Platform",
      "AutoGrade — ML-powered assignment grading system",
    ],
    gpa: "9.1 / 10",
  };

  const profProfile = {
    name: "Dr. Priya Nair",
    title: "Associate Professor, Computer Science",
    institution: "IIT Bombay",
    year: "",
    email: "priya.nair@iitb.ac.in",
    skills: ["Deep Learning", "Computer Vision", "PhD Supervision", "Grant Review"],
    papers: [
      { title: "Vision Transformers for Medical Imaging", venue: "CVPR 2024", year: "2024" },
      { title: "Self-Supervised Learning at Scale", venue: "NeurIPS 2023", year: "2023" },
    ],
    projects: [
      "PI — SERB Grant on Explainable AI (₹45L)",
      "Co-PI — DST Project on Healthcare ML (₹1.2Cr)",
    ],
    gpa: "",
  };

  const profile = view === "student" ? studentProfile : profProfile;

  return (
    <section className="py-32 lg:py-40 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center justify-center text-center max-w-3xl mx-auto mb-20"
        >
          <span className="inline-block px-4 py-1.5 text-xs font-bold tracking-widest uppercase text-gold bg-gold/10 rounded-full mb-4">
            Live Preview
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary leading-tight">
            Profile to{" "}
            <span className="bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent">
              PDF
            </span>{" "}
            in One Click
          </h2>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            Your AcademiNet profile instantly becomes a professional academic CV — always up to date, beautifully formatted.
          </p>
        </motion.div>

        {/* Toggle */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1 rounded-xl bg-gray-100 border border-gray-200">
            <button
              onClick={() => setShowCV(false)}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 ${
                !showCV
                  ? "bg-white text-primary shadow-md"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              📱 Profile View
            </button>
            <button
              onClick={() => setShowCV(true)}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 ${
                showCV
                  ? "bg-white text-primary shadow-md"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              📄 CV / PDF View
            </button>
          </div>
        </div>

        {/* Preview area */}
        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            {!showCV ? (
              <motion.div
                key="profile"
                initial={{ opacity: 0, rotateY: 90 }}
                animate={{ opacity: 1, rotateY: 0 }}
                exit={{ opacity: 0, rotateY: -90 }}
                transition={{ duration: 0.5 }}
                className="rounded-2xl bg-white border border-gray-200 shadow-2xl overflow-hidden"
              >
                {/* Profile header */}
                <div className="h-32 bg-gradient-to-r from-primary via-primary-light to-accent relative">
                  <div className="absolute inset-0 opacity-20"
                    style={{ backgroundImage: "radial-gradient(circle at 30% 50%, white 0%, transparent 50%)" }}
                  />
                </div>
                <div className="px-8 -mt-14">
                  <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-accent to-primary border-4 border-white shadow-xl flex items-center justify-center">
                    <span className="text-white text-4xl font-bold">
                      {profile.name.split(" ").map((n) => n[0]).join("")}
                    </span>
                  </div>
                </div>
                <div className="px-8 pt-4 pb-8 space-y-6">
                  <div>
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="text-2xl font-bold text-primary">{profile.name}</h3>
                      <VerifiedBadge />
                    </div>
                    <p className="text-gray-500 mt-1">{profile.title}</p>
                    <p className="text-sm text-gray-400">{profile.institution} {profile.year && `· ${profile.year}`}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {profile.skills.map((s) => (
                      <span key={s} className="px-3 py-1 text-xs font-medium rounded-full bg-accent/10 text-accent-dark">{s}</span>
                    ))}
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-gray-700 mb-2">Recent Publications</h4>
                    {profile.papers.map((p, i) => (
                      <div key={i} className="flex items-start gap-2 mb-2">
                        <span className="text-accent mt-0.5">📝</span>
                        <div>
                          <p className="text-sm font-medium text-gray-700">{p.title}</p>
                          <p className="text-xs text-gray-400">{p.venue} · {p.year}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => setShowCV(true)}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-primary to-primary-light text-white font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Export as CV
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="cv"
                initial={{ opacity: 0, rotateY: 90 }}
                animate={{ opacity: 1, rotateY: 0 }}
                exit={{ opacity: 0, rotateY: -90 }}
                transition={{ duration: 0.5 }}
                className="rounded-2xl bg-white border border-gray-200 shadow-2xl overflow-hidden"
              >
                {/* CV/PDF styled view */}
                <div className="p-10 font-serif" style={{ fontFamily: "'Times New Roman', serif" }}>
                  {/* CV Header */}
                  <div className="text-center border-b-2 border-primary pb-4 mb-6">
                    <h1 className="text-2xl font-bold text-primary tracking-wide">{profile.name}</h1>
                    <p className="text-sm text-gray-600 mt-1">{profile.title}</p>
                    <p className="text-xs text-gray-400 mt-1">{profile.email} · {profile.institution}</p>
                  </div>

                  {/* Education / Position */}
                  <div className="mb-6">
                    <h2 className="text-sm font-bold text-primary uppercase tracking-wider border-b border-gray-200 pb-1 mb-3">
                      {view === "student" ? "Education" : "Position"}
                    </h2>
                    <div className="flex justify-between text-sm">
                      <div>
                        <p className="font-semibold text-gray-800">{profile.institution}</p>
                        <p className="text-gray-500">{profile.title}</p>
                      </div>
                      {profile.gpa && <p className="text-gray-500">GPA: {profile.gpa}</p>}
                    </div>
                  </div>

                  {/* Publications */}
                  <div className="mb-6">
                    <h2 className="text-sm font-bold text-primary uppercase tracking-wider border-b border-gray-200 pb-1 mb-3">
                      Publications
                    </h2>
                    {profile.papers.map((p, i) => (
                      <p key={i} className="text-sm text-gray-700 mb-2">
                        [{i + 1}] <strong>{p.title}</strong>. <em>{p.venue}</em>, {p.year}.
                      </p>
                    ))}
                  </div>

                  {/* Projects / Grants */}
                  <div className="mb-6">
                    <h2 className="text-sm font-bold text-primary uppercase tracking-wider border-b border-gray-200 pb-1 mb-3">
                      {view === "student" ? "Projects" : "Grants & Projects"}
                    </h2>
                    {profile.projects.map((p, i) => (
                      <p key={i} className="text-sm text-gray-700 mb-1">• {p}</p>
                    ))}
                  </div>

                  {/* Skills */}
                  <div>
                    <h2 className="text-sm font-bold text-primary uppercase tracking-wider border-b border-gray-200 pb-1 mb-3">
                      Skills & Expertise
                    </h2>
                    <p className="text-sm text-gray-700">{profile.skills.join(" · ")}</p>
                  </div>

                  {/* Watermark */}
                  <div className="mt-8 pt-4 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-xs text-gray-300">Generated by AcademiNet</span>
                    <span className="text-xs text-gray-300">academinet.in</span>
                  </div>
                </div>

                <div className="px-8 pb-6">
                  <button
                    onClick={() => setShowCV(false)}
                    className="w-full py-3 rounded-xl bg-gray-100 text-gray-700 font-semibold hover:bg-gray-200 transition-all flex items-center justify-center gap-2"
                  >
                    ← Back to Profile View
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
