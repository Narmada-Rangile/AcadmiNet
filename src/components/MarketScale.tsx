"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

function AnimatedCounter({ end, duration = 2, suffix = "" }: { end: number; duration?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const increment = end / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [isInView, end, duration]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

const stats = [
  {
    value: 40,
    suffix: "M+",
    label: "Students in India",
    description: "Enrolled in higher education institutions",
    color: "from-accent to-accent-light",
    bgColor: "bg-accent/10",
  },
  {
    value: 220,
    suffix: "M+",
    label: "Students Globally",
    description: "A massive, untapped global market",
    color: "from-primary to-primary-light",
    bgColor: "bg-primary/10",
  },
  {
    value: 50,
    suffix: "K+",
    label: "Institutions in India",
    description: "Universities, colleges, and research labs",
    color: "from-gold to-gold-light",
    bgColor: "bg-gold/10",
  },
  {
    value: 1.5,
    suffix: "M+",
    label: "Faculty Members",
    description: "Professors & researchers across India",
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-100",
  },
];

export default function MarketScale() {
  return (
    <section id="market" className="py-32 lg:py-40 bg-gradient-to-b from-primary-dark via-primary to-primary-dark relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-accent/5 rounded-full blur-3xl rotate-12" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center justify-center text-center max-w-3xl mx-auto mb-24"
        >
          <span className="inline-block px-4 py-1.5 text-xs font-bold tracking-widest uppercase text-accent bg-accent/10 rounded-full mb-4">
            Market Opportunity
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
            A{" "}
            <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
              Massive
            </span>{" "}
            Untapped Market
          </h2>
          <p className="mt-4 text-lg text-blue-200/70 max-w-2xl mx-auto">
            The academic social networking space has no dominant player — and the numbers speak for themselves.
          </p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="group relative"
            >
              <div className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 hover:border-white/20 transition-all duration-300 text-center">
                {/* Animated number */}
                <div className={`text-5xl lg:text-6xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-3`}>
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <h3 className="text-lg font-bold text-white mb-1">
                  {stat.label}
                </h3>
                <p className="text-sm text-blue-200/50">
                  {stat.description}
                </p>

                {/* Bar chart decoration */}
                <div className="mt-6 flex items-end justify-center gap-1.5 h-12">
                  {[0.4, 0.6, 0.8, 1, 0.7, 0.9, 0.5].map((h, j) => (
                    <motion.div
                      key={j}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${h * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15 + j * 0.05, duration: 0.4 }}
                      className={`w-2 rounded-full bg-gradient-to-t ${stat.color} opacity-40 group-hover:opacity-70 transition-opacity`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-xl sm:text-2xl font-bold text-white/80">
            &ldquo;Every student visible. Every professor accessible.{" "}
            <span className="text-accent">Every institution alive.</span>&rdquo;
          </p>
          <p className="mt-2 text-sm text-blue-200/40">— Regardless of geography</p>
        </motion.div>
      </div>
    </section>
  );
}
