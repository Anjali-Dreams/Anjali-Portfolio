"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

function Counter({ end, duration = 2 }: { end: number; duration?: number }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const start = Date.now();
    const raf = requestAnimationFrame(function tick() {
      const elapsed = (Date.now() - start) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(tick);
      else setVal(end);
    });
    return () => cancelAnimationFrame(raf);
  }, [inView, end, duration]);

  return <span ref={ref}>{val}</span>;
}

const stats = [
  { label: "Projects Completed", value: 6, suffix: "+", color: "#00f0ff", icon: "🚀" },
  { label: "GitHub Repositories", value: 12, suffix: "+", color: "#8b5cf6", icon: "📦" },
  { label: "Certifications", value: 5, suffix: "", color: "#ec4899", icon: "🎖️" },
  { label: "Hackathons Attended", value: 3, suffix: "", color: "#10b981", icon: "🏆" },
  { label: "Months of Experience", value: 14, suffix: "+", color: "#f59e0b", icon: "⏱️" },
  { label: "Tech Talks Attended", value: 8, suffix: "+", color: "#06b6d4", icon: "🎤" },
];

const achievements = [
  {
    title: "Smart India Hackathon 2023 – State Finalist",
    desc: "Reached state finals among 2000+ teams with a disaster management platform built in 36 hours.",
    icon: "🏆",
    color: "#f59e0b",
    year: "2023",
  },
  {
    title: "NPTEL Elite Certificate – Machine Learning",
    desc: "Achieved Elite category (92%) in the 12-week NPTEL course by IIT Madras.",
    icon: "🎓",
    color: "#8b5cf6",
    year: "2024",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    desc: "Officially certified by Amazon Web Services in cloud fundamentals and core services.",
    icon: "☁️",
    color: "#f59e0b",
    year: "2023",
  },
  {
    title: "Best Project Award – College Tech Fest",
    desc: "Received best project award for AI Voice Recognition System at annual college technology fest.",
    icon: "⭐",
    color: "#ec4899",
    year: "2024",
  },
  {
    title: "Top 5% – LeetCode Coding Challenges",
    desc: "Solved 200+ problems across Data Structures and Algorithms, ranking in top 5% nationally.",
    icon: "💻",
    color: "#00f0ff",
    year: "2024",
  },
  {
    title: "Open Source Contributor",
    desc: "Active contributor to open-source projects with 15+ pull requests merged in popular repositories.",
    icon: "🌟",
    color: "#10b981",
    year: "2024",
  },
];

export default function AchievementsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="achievements" className="py-32 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(139,92,246,0.4), transparent)" }} />
      <div className="absolute top-1/3 right-0 w-96 h-96 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(236,72,153,0.04) 0%, transparent 70%)" }} />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-20"
        >
          <span className="section-tag mb-4 inline-block">Achievements</span>
          <h2 className="font-display font-bold text-5xl text-white mt-4">
            Milestones &{" "}
            <span className="text-gradient-primary">Recognition</span>
          </h2>
        </motion.div>

        {/* Stats counters */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-24">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08 }}
              className="glass border border-white/10 rounded-2xl p-5 text-center hover:scale-105 transition-all duration-300"
              style={{ borderColor: `${stat.color}15` }}
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-3xl font-bold font-display mb-1" style={{ color: stat.color }}>
                <Counter end={stat.value} />
                {stat.suffix}
              </div>
              <p className="text-gray-500 text-xs">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Achievement cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((ach, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="glass border border-white/10 rounded-2xl p-6 hover:scale-[1.02] hover:border-white/20 transition-all duration-300 group"
              style={{ borderColor: `${ach.color}15` }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{ background: `${ach.color}15`, border: `1px solid ${ach.color}30` }}
                >
                  {ach.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono px-2 py-0.5 rounded-full"
                      style={{ color: ach.color, background: `${ach.color}15` }}>
                      {ach.year}
                    </span>
                  </div>
                  <h3 className="text-white font-semibold text-sm mb-2 leading-snug">{ach.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{ach.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
