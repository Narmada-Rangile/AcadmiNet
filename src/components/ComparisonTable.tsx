"use client";

import { motion } from "framer-motion";

const features = [
  "Verified Academic Identity",
  "Context-Aware Feed (Academic-only)",
  "Cross-Institution Discovery",
  "Opportunity Board (Research, Internships)",
  "Built-in Collaboration Requests",
  "One-Click Academic CV/Resume",
  "Institutional Verification",
  "Student + Professor Focused",
  "Mobile-First Design",
];

type Platform = "AcademiNet" | "LinkedIn" | "ResearchGate" | "WhatsApp";

const comparison: Record<string, Record<Platform, string>> = {
  "Verified Academic Identity":     { AcademiNet: "✅", LinkedIn: "❌", ResearchGate: "⚠️", WhatsApp: "❌" },
  "Context-Aware Feed (Academic-only)": { AcademiNet: "✅", LinkedIn: "❌", ResearchGate: "⚠️", WhatsApp: "❌" },
  "Cross-Institution Discovery":    { AcademiNet: "✅", LinkedIn: "⚠️", ResearchGate: "⚠️", WhatsApp: "❌" },
  "Opportunity Board (Research, Internships)": { AcademiNet: "✅", LinkedIn: "⚠️", ResearchGate: "❌", WhatsApp: "❌" },
  "Built-in Collaboration Requests": { AcademiNet: "✅", LinkedIn: "❌", ResearchGate: "❌", WhatsApp: "⚠️" },
  "One-Click Academic CV/Resume":   { AcademiNet: "✅", LinkedIn: "⚠️", ResearchGate: "❌", WhatsApp: "❌" },
  "Institutional Verification":     { AcademiNet: "✅", LinkedIn: "❌", ResearchGate: "❌", WhatsApp: "❌" },
  "Student + Professor Focused":    { AcademiNet: "✅", LinkedIn: "❌", ResearchGate: "⚠️", WhatsApp: "❌" },
  "Mobile-First Design":            { AcademiNet: "✅", LinkedIn: "⚠️", ResearchGate: "❌", WhatsApp: "✅" },
};

const platforms: { name: Platform; color: string }[] = [
  { name: "AcademiNet", color: "text-accent" },
  { name: "LinkedIn", color: "text-blue-600" },
  { name: "ResearchGate", color: "text-teal-600" },
  { name: "WhatsApp", color: "text-green-600" },
];

export default function ComparisonTable() {
  return (
    <section id="advantage" className="py-32 lg:py-40 bg-white relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center justify-center text-center max-w-3xl mx-auto mb-20"
        >
          <span className="inline-block px-4 py-1.5 text-xs font-bold tracking-widest uppercase text-primary bg-primary/10 rounded-full mb-4">
            Competitive Advantage
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary leading-tight">
            The{" "}
            <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
              White Space
            </span>{" "}
            We Own
          </h2>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            No existing platform serves the complete academic social networking need. AcademiNet fills every gap.
          </p>
        </motion.div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="overflow-x-auto rounded-2xl border border-gray-200 shadow-lg"
        >
          <table className="w-full min-w-[640px]">
            <thead>
              <tr className="bg-gradient-to-r from-gray-50 to-gray-100">
                <th className="text-left py-5 px-6 text-sm font-bold text-gray-700 w-1/3">
                  Feature
                </th>
                {platforms.map((p) => (
                  <th
                    key={p.name}
                    className={`py-5 px-4 text-sm font-bold text-center ${
                      p.name === "AcademiNet"
                        ? "bg-accent/10 text-accent"
                        : "text-gray-600"
                    }`}
                  >
                    {p.name === "AcademiNet" ? (
                      <div className="flex flex-col items-center gap-1">
                        <span className="text-base">🏆</span>
                        <span>{p.name}</span>
                      </div>
                    ) : (
                      p.name
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {features.map((feature, i) => (
                <tr
                  key={feature}
                  className={`border-t border-gray-100 ${
                    i % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                  } hover:bg-accent/5 transition-colors`}
                >
                  <td className="py-4 px-6 text-sm font-medium text-gray-700">
                    {feature}
                  </td>
                  {platforms.map((p) => (
                    <td
                      key={p.name}
                      className={`py-4 px-4 text-center text-lg ${
                        p.name === "AcademiNet" ? "bg-accent/5" : ""
                      }`}
                    >
                      {comparison[feature][p.name]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Legend */}
        <div className="mt-6 flex items-center justify-center gap-6 text-xs text-gray-400">
          <span className="flex items-center gap-1.5">✅ Full support</span>
          <span className="flex items-center gap-1.5">⚠️ Partial / Not focused</span>
          <span className="flex items-center gap-1.5">❌ Not available</span>
        </div>
      </div>
    </section>
  );
}
