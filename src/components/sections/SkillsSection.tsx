"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const skillCategories = [
  {
    label: "Programming",
    icon: "⚡",
    color: "#00f0ff",
    skills: [
      { name: "Python", level: 85 },
      { name: "JavaScript", level: 82 },
      { name: "TypeScript", level: 75 },
      { name: "C / C++", level: 70 },
      { name: "Java", level: 65 },
    ],
  },
  {
    label: "Web Development",
    icon: "🌐",
    color: "#8b5cf6",
    skills: [
      { name: "React.js", level: 85 },
      { name: "Next.js", level: 80 },
      { name: "Node.js & Express", level: 78 },
      { name: "HTML5 / CSS3", level: 92 },
      { name: "Tailwind CSS", level: 88 },
    ],
  },
  {
    label: "AI / Machine Learning",
    icon: "🤖",
    color: "#ec4899",
    skills: [
      { name: "TensorFlow / Keras", level: 72 },
      { name: "Scikit-Learn", level: 78 },
      { name: "NLP", level: 68 },
      { name: "Computer Vision", level: 65 },
      { name: "Data Analysis", level: 82 },
    ],
  },
  {
    label: "Databases",
    icon: "🗄️",
    color: "#10b981",
    skills: [
      { name: "MongoDB", level: 80 },
      { name: "PostgreSQL", level: 72 },
      { name: "MySQL", level: 75 },
      { name: "Firebase", level: 70 },
    ],
  },
  {
    label: "Tools & Platforms",
    icon: "🛠️",
    color: "#f59e0b",
    skills: [
      { name: "Git / GitHub", level: 88 },
      { name: "VS Code", level: 95 },
      { name: "Docker", level: 60 },
      { name: "Figma", level: 72 },
      { name: "Postman", level: 80 },
    ],
  },
];

function SkillBar({ name, level, color, inView }: { name: string; level: number; color: string; inView: boolean }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm text-gray-300 font-medium">{name}</span>
        <span className="text-xs font-mono" style={{ color }}>{level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className="h-full rounded-full relative"
          style={{ background: `linear-gradient(90deg, ${color}aa, ${color})` }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
        >
          <div className="absolute right-0 top-0 bottom-0 w-6 rounded-full"
            style={{ background: `radial-gradient(circle, ${color}, transparent)`, filter: "blur(2px)" }} />
        </motion.div>
      </div>
    </div>
  );
}

export default function SkillsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState(0);

  const cat = skillCategories[active];

  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(236,72,153,0.05) 0%, transparent 70%)" }} />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-20"
        >
          <span className="section-tag mb-4 inline-block">Skills & Expertise</span>
          <h2 className="font-display font-bold text-5xl text-white mt-4">
            My Technical{" "}
            <span className="text-gradient-primary">Arsenal</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto mt-4">
            A curated set of technologies I use to build exceptional digital products.
          </p>
        </motion.div>

        {/* Category selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-14"
        >
          {skillCategories.map((cat, i) => (
            <button
              key={cat.label}
              onClick={() => setActive(i)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                active === i
                  ? "text-white scale-105"
                  : "glass border border-white/10 text-gray-400 hover:text-white hover:border-white/20"
              }`}
              style={active === i ? {
                background: `linear-gradient(135deg, ${cat.color}30, ${cat.color}10)`,
                border: `1px solid ${cat.color}50`,
                boxShadow: `0 0 20px ${cat.color}20`,
              } : {}}
            >
              <span>{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Skills display */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Skill bars */}
          <motion.div
            key={active}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="glass border border-white/10 rounded-2xl p-8"
            style={{ borderColor: `${cat.color}20` }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                style={{ background: `${cat.color}15`, border: `1px solid ${cat.color}30` }}>
                {cat.icon}
              </div>
              <h3 className="text-xl font-semibold text-white">{cat.label}</h3>
            </div>
            {cat.skills.map((skill) => (
              <SkillBar key={skill.name} {...skill} color={cat.color} inView={inView} />
            ))}
          </motion.div>

          {/* Radial/visual */}
          <motion.div
            key={`visual-${active}`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-2 gap-4"
          >
            {cat.skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="glass border border-white/10 rounded-xl p-4 text-center hover:scale-105 transition-all duration-300 cursor-default"
                style={{ borderColor: `${cat.color}15` }}
              >
                <div className="relative w-16 h-16 mx-auto mb-3">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="2" />
                    <motion.circle
                      cx="18" cy="18" r="15" fill="none"
                      stroke={cat.color} strokeWidth="2"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 15}`}
                      initial={{ strokeDashoffset: 2 * Math.PI * 15 }}
                      animate={inView ? { strokeDashoffset: 2 * Math.PI * 15 * (1 - skill.level / 100) } : {}}
                      transition={{ duration: 1.3, ease: "easeOut", delay: 0.3 + i * 0.08 }}
                      style={{ filter: `drop-shadow(0 0 4px ${cat.color})` }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xs font-mono font-bold" style={{ color: cat.color }}>{skill.level}%</span>
                  </div>
                </div>
                <p className="text-sm text-gray-300 font-medium">{skill.name}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
