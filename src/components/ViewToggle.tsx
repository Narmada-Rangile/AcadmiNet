"use client";

import { useView } from "@/context/ViewContext";
import { motion } from "framer-motion";

export default function ViewToggle() {
  const { view, setView } = useView();

  return (
    <div className="flex items-center gap-2">
      <span
        className={`text-sm font-medium transition-colors duration-200 ${
          view === "student" ? "text-primary" : "text-gray-400"
        }`}
      >
        Student
      </span>
      <button
        onClick={() => setView(view === "student" ? "professor" : "student")}
        className="relative w-14 h-7 rounded-full bg-gray-200 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-accent/50"
        style={{
          backgroundColor: view === "professor" ? "#1B3A5C" : "#e2e8f0",
        }}
        aria-label={`Switch to ${view === "student" ? "professor" : "student"} view`}
      >
        <motion.div
          className="absolute top-0.5 w-6 h-6 rounded-full bg-white shadow-md"
          animate={{ left: view === "student" ? "2px" : "30px" }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      </button>
      <span
        className={`text-sm font-medium transition-colors duration-200 ${
          view === "professor" ? "text-primary" : "text-gray-400"
        }`}
      >
        Professor
      </span>
    </div>
  );
}
