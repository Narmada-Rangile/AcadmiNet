"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function VerifiedBadge({ className = "" }: { className?: string }) {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div
      className={`relative inline-flex items-center ${className}`}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <motion.div
        className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-gold/20 to-gold-light/20 border border-gold/30 cursor-help"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
      >
        <svg
          className="w-4 h-4 text-gold"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
            clipRule="evenodd"
          />
        </svg>
        <span className="text-xs font-semibold text-gold-light" style={{ color: '#b8922e' }}>
          Verified
        </span>
      </motion.div>

      {/* Tooltip */}
      {showTooltip && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.95 }}
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-64 p-4 rounded-xl bg-white shadow-xl border border-gray-100 z-50"
        >
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rotate-45 w-3 h-3 bg-white border-r border-b border-gray-100" />
          <h4 className="text-sm font-bold text-primary mb-2 flex items-center gap-1.5">
            <svg
              className="w-4 h-4 text-gold"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5C17.944 5.493 18 6.002 18 6.52c0 5.14-3.725 9.425-8.612 10.31A10.007 10.007 0 011.944 6.52c0-.518.056-1.027.166-1.52h.056z"
                clipRule="evenodd"
              />
            </svg>
            Institutional Verification
          </h4>
          <p className="text-xs text-gray-500 leading-relaxed">
            Verified via <strong>institutional email</strong> (.edu/.ac.in) or
            official <strong>student/faculty ID</strong> upload. Ensures every
            profile on AcademiNet belongs to a real academic individual.
          </p>
        </motion.div>
      )}
    </div>
  );
}
