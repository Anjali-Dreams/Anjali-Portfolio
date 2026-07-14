"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const timeline = [
  {
    year: "2022 – Present",
    title: "B.Tech – Computer Science & Engineering (AIML)",
    place: "Sri Eshwar College of Engineering",
    desc: "Specializing in Artificial Intelligence and Machine Learning. CGPA: 7.8/10",
    color: "#8b5cf6",
    icon: "🎓",
  },
  {
    year: "2021 – 2022",
    title: "Higher Secondary (XII) – PCM",
    place: "St. Joseph's HSS, Coimbatore",
    desc: "Physics, Chemistry & Mathematics with Computer Science elective.",
    color: "#00f0ff",
    icon: "📚",
  },
  {
    year: "2019 – 2020",
    title: "Secondary (X) – CBSE",
    place: "St. Joseph's School",
    desc: "Completed with distinction, scoring 88% aggregate.",
    color: "#ec4899",
    icon: "🏫",
  },
];

const stats = [
  { val: "3+", label: "Projects Built", color: "#00f0ff" },
  { val: "1+", label: "Years Coding", color: "#8b5cf6" },
  { val: "5+", label: "Certifications", color: "#ec4899" },
  { val: "100%", label: "Dedication", color: "#10b981" },
];

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(139,92,246,0.05) 0%, transparent 70%)" }} />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="section-tag mb-4 inline-block">About Me</span>
          <h2 className="font-display font-bold text-5xl text-white mt-4">
            Passionate About{" "}
            <span className="text-gradient-primary">Creating Impact</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left – Bio */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="glass border border-white/10 rounded-2xl p-8 mb-8">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400">✦</span>
                Professional Summary
              </h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                I am a detail-oriented <span className="text-cyan-400">Data Analyst & Full Stack Developer</span> with
                a strong foundation in computer science and a passion for building intelligent systems.
              </p>
              <p className="text-gray-400 leading-relaxed mb-4">
                My expertise spans web development, AI/ML model building, and data visualization — combining
                creativity with technical precision to deliver impactful solutions.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Currently pursuing <span className="text-purple-400">B.Tech CSE (AIML)</span>, I am actively
                seeking opportunities to apply my skills in real-world environments and grow as a developer.
              </p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="glass border border-white/10 rounded-xl p-5 text-center hover:scale-105 transition-transform"
                  style={{ borderColor: `${stat.color}20` }}
                >
                  <div className="text-3xl font-bold font-display mb-1" style={{ color: stat.color }}>
                    {stat.val}
                  </div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right – Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h3 className="text-xl font-semibold text-white mb-8 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-400">🎓</span>
              Education Timeline
            </h3>

            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-purple-500/50 to-pink-500/50" />

              <div className="space-y-8">
                {timeline.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.15 }}
                    className="relative pl-16"
                  >
                    {/* Icon node */}
                    <div
                      className="absolute left-0 w-10 h-10 rounded-full flex items-center justify-center text-lg border-2 glass"
                      style={{ borderColor: `${item.color}50`, background: `${item.color}10` }}
                    >
                      {item.icon}
                    </div>

                    <div className="glass border border-white/10 rounded-xl p-5 hover:border-white/20 transition-colors">
                      <span className="text-xs font-mono px-2 py-1 rounded-full mb-2 inline-block"
                        style={{ color: item.color, background: `${item.color}15` }}>
                        {item.year}
                      </span>
                      <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                      <p className="text-sm mb-2" style={{ color: item.color }}>{item.place}</p>
                      <p className="text-gray-500 text-sm">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
