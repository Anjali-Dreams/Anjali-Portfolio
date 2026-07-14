"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function ResumeSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const highlights = [
    { icon: "⚡", label: "Full Stack Development", val: "React · Node · Next.js" },
    { icon: "🤖", label: "AI / ML", val: "TensorFlow · Scikit-Learn" },
    { icon: "🗄️", label: "Databases", val: "MongoDB · PostgreSQL" },
    { icon: "☁️", label: "Cloud", val: "AWS Certified" },
  ];

  return (
    <section id="resume" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 100%, rgba(139,92,246,0.07) 0%, transparent 60%)" }} />

      <div ref={ref} className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="section-tag mb-4 inline-block">Resume</span>
          <h2 className="font-display font-bold text-5xl text-white mt-4">
            My{" "}
            <span className="text-gradient-primary">Resume</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto mt-4">
            A snapshot of my skills, education, and experience. Download or preview below.
          </p>
        </motion.div>

        {/* Resume preview card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="glass border border-white/10 rounded-3xl overflow-hidden mb-10"
          style={{ boxShadow: "0 30px 80px rgba(0,0,0,0.4)" }}
        >
          {/* Top bar */}
          <div className="px-8 py-4 flex items-center gap-3 border-b border-white/10"
            style={{ background: "rgba(15,23,42,0.8)" }}>
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <div className="w-3 h-3 rounded-full bg-green-500/70" />
            </div>
            <div className="flex-1 text-center">
              <span className="text-xs font-mono text-gray-500">Anjali_Kumari_Rauniyar_Resume.pdf</span>
            </div>
          </div>

          {/* Resume content mock */}
          <div className="p-8 md:p-12" style={{ background: "linear-gradient(135deg, rgba(15,23,42,0.9), rgba(10,15,30,0.9))" }}>
            <div className="max-w-3xl mx-auto">
              {/* Header */}
              <div className="text-center border-b border-white/10 pb-8 mb-8">
                <h3 className="font-display text-4xl font-bold text-gradient-primary mb-2">
                  Anjali Kumari Rauniyar
                </h3>
                <p className="text-gray-400 text-lg mb-4">Full Stack Developer · Data Analyst · AI/ML Enthusiast</p>
                <div className="flex flex-wrap justify-center gap-4 text-sm font-mono text-gray-500">
                  <span>📧 anjalirauniyar246@gmail.com</span>
                  <span>🔗 github.com/Anjali-Dreams</span>
                  <span>💼 linkedin.com/in/anjali-rauniyar</span>
                </div>
              </div>

              {/* Highlights grid */}
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                {highlights.map((h) => (
                  <div key={h.label}
                    className="flex items-center gap-3 p-4 rounded-xl"
                    style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                    <span className="text-2xl">{h.icon}</span>
                    <div>
                      <div className="text-white text-sm font-semibold">{h.label}</div>
                      <div className="text-gray-500 text-xs font-mono">{h.val}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Skeleton lines */}
              {[80, 90, 70, 85, 60, 75].map((w, i) => (
                <div key={i} className="h-2 rounded-full mb-3 last:mb-0"
                  style={{ width: `${w}%`, background: `linear-gradient(90deg, rgba(255,255,255,0.06), rgba(255,255,255,0.03))` }} />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Download button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="/resume.pdf"
            download
            className="btn-primary flex items-center justify-center gap-3 text-base"
            style={{ padding: "14px 40px" }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <span>Download Resume</span>
          </a>
          <a
            href="mailto:anjalirauniyar246@gmail.com"
            className="btn-outline flex items-center justify-center gap-3 text-base"
            style={{ padding: "14px 40px" }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Contact Me
          </a>
        </motion.div>
      </div>
    </section>
  );
}
