"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const experiences = [
  {
    type: "Internship",
    title: "Full Stack Developer Intern",
    org: "Tech Startup (Remote)",
    period: "Jun 2024 – Aug 2024",
    desc: [
      "Built RESTful APIs with Node.js and Express, improving data throughput by 35%.",
      "Developed responsive React dashboards consumed by 500+ users.",
      "Implemented JWT authentication and role-based access control.",
    ],
    color: "#00f0ff",
    icon: "💼",
  },
  {
    type: "Workshop",
    title: "AI/ML Bootcamp",
    org: "NPTEL & IIT Madras",
    period: "Jan 2024 – Mar 2024",
    desc: [
      "Completed 12-week intensive on Machine Learning with TensorFlow.",
      "Built and deployed 4 end-to-end ML projects.",
      "Achieved 92% in final assessment.",
    ],
    color: "#8b5cf6",
    icon: "🤖",
  },
  {
    type: "Certification",
    title: "AWS Cloud Practitioner",
    org: "Amazon Web Services",
    period: "Oct 2023",
    desc: [
      "Certified in cloud fundamentals, S3, EC2, Lambda, and IAM.",
      "Deployed serverless applications using AWS Lambda and API Gateway.",
    ],
    color: "#f59e0b",
    icon: "☁️",
  },
  {
    type: "Workshop",
    title: "Hackathon – Smart India Hackathon",
    org: "Government of India Initiative",
    period: "Aug 2023",
    desc: [
      "Participated in the 36-hour national hackathon.",
      "Built a disaster management prototype using MERN stack.",
      "Reached state-level finals out of 2000+ teams.",
    ],
    color: "#ec4899",
    icon: "🏆",
  },
];

const typeColors: Record<string, string> = {
  Internship: "#00f0ff",
  Workshop: "#8b5cf6",
  Certification: "#f59e0b",
  Hackathon: "#ec4899",
};

export default function ExperienceSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      <div className="absolute left-0 top-1/2 w-96 h-96 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(139,92,246,0.05) 0%, transparent 70%)" }} />

      <div ref={ref} className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-20"
        >
          <span className="section-tag mb-4 inline-block">Experience</span>
          <h2 className="font-display font-bold text-5xl text-white mt-4">
            My Journey &{" "}
            <span className="text-gradient-primary">Growth</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Central line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px hidden md:block"
            style={{ background: "linear-gradient(to bottom, transparent, rgba(139,92,246,0.4), rgba(0,240,255,0.4), transparent)" }} />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className={`relative flex gap-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                {/* Card */}
                <div className="flex-1">
                  <div
                    className="glass border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all duration-300 group"
                    style={{
                      borderColor: `${exp.color}15`,
                      boxShadow: "0 4px 30px rgba(0,0,0,0.3)",
                    }}
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4 flex-wrap gap-3">
                      <div>
                        <span
                          className="inline-block px-3 py-1 text-xs font-mono rounded-full mb-2"
                          style={{ background: `${exp.color}15`, color: exp.color, border: `1px solid ${exp.color}30` }}
                        >
                          {exp.type}
                        </span>
                        <h3 className="text-lg font-bold text-white">{exp.title}</h3>
                        <p className="text-sm" style={{ color: exp.color }}>{exp.org}</p>
                      </div>
                      <div className="flex items-center gap-2 text-gray-500 text-sm font-mono">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {exp.period}
                      </div>
                    </div>

                    <ul className="space-y-2">
                      {exp.desc.map((d, j) => (
                        <li key={j} className="flex items-start gap-2 text-gray-400 text-sm">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: exp.color }} />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Center node */}
                <div className="hidden md:flex flex-col items-center justify-start pt-6 w-12 flex-shrink-0">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-lg z-10 glass border-2"
                    style={{ borderColor: exp.color, boxShadow: `0 0 20px ${exp.color}40` }}
                  >
                    {exp.icon}
                  </div>
                </div>

                {/* Spacer */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
