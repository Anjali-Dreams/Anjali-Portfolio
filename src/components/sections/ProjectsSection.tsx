"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const projects = [
  {
    title: "Noventra AI",
    desc: "A next-gen AI platform that harnesses large language models to deliver intelligent, context-aware conversations, document analysis, and automated insights.",
    image: "🤖",
    gradient: "from-cyan-500/20 via-purple-500/10 to-transparent",
    tags: ["React", "Python", "FastAPI", "OpenAI", "MongoDB"],
    github: "https://github.com/Anjali-Dreams",
    demo: "#",
    featured: true,
    status: "In Progress",
    statusColor: "#00f0ff",
  },
  {
    title: "AI Voice Recognition System",
    desc: "Real-time speech-to-text pipeline using deep learning acoustic models with noise cancellation, speaker diarization, and live transcription capabilities.",
    image: "🎙️",
    gradient: "from-purple-500/20 via-pink-500/10 to-transparent",
    tags: ["Python", "TensorFlow", "WebSockets", "React", "FastAPI"],
    github: "https://github.com/Anjali-Dreams",
    demo: "#",
    featured: true,
    status: "Completed",
    statusColor: "#10b981",
  },
  {
    title: "Password Generator System",
    desc: "A secure, cryptographically strong password generation tool with entropy scoring, breach checking, and a beautifully designed modern UI.",
    image: "🔐",
    gradient: "from-green-500/20 via-cyan-500/10 to-transparent",
    tags: ["React", "TypeScript", "Tailwind", "Crypto API"],
    github: "https://github.com/Anjali-Dreams",
    demo: "#",
    featured: false,
    status: "Completed",
    statusColor: "#10b981",
  },
  {
    title: "Disaster Relief Tracker",
    desc: "Real-time disaster management platform connecting volunteers, NGOs, and victims with live map tracking, resource allocation, and SOS alerts.",
    image: "🆘",
    gradient: "from-red-500/20 via-orange-500/10 to-transparent",
    tags: ["MERN Stack", "Google Maps API", "Socket.io", "JWT"],
    github: "https://github.com/Anjali-Dreams",
    demo: "#",
    featured: true,
    status: "Completed",
    statusColor: "#10b981",
  },
  {
    title: "Tourist Tracking Platform",
    desc: "Smart travel companion with AI-powered itinerary planning, live location tracking, local guide discovery, and integrated booking system.",
    image: "🗺️",
    gradient: "from-yellow-500/20 via-green-500/10 to-transparent",
    tags: ["React", "Node.js", "MongoDB", "Maps API", "AI"],
    github: "https://github.com/Anjali-Dreams",
    demo: "#",
    featured: false,
    status: "Completed",
    statusColor: "#10b981",
  },
  {
    title: "FreelanceHub Platform",
    desc: "Full-featured freelance marketplace with escrow payments, smart contract milestones, skill verification, and AI-powered job matching.",
    image: "💼",
    gradient: "from-indigo-500/20 via-purple-500/10 to-transparent",
    tags: ["Next.js", "PostgreSQL", "Stripe", "TypeScript"],
    github: "https://github.com/Anjali-Dreams",
    demo: "#",
    featured: false,
    status: "In Progress",
    statusColor: "#f59e0b",
  },
];

function ProjectCard({ project, index, inView }: { project: typeof projects[0]; index: number; inView: boolean }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative group rounded-2xl overflow-hidden glass border border-white/10 transition-all duration-500 ${
        project.featured ? "lg:col-span-1" : ""
      }`}
      style={{
        borderColor: hovered ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.08)",
        boxShadow: hovered ? "0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(139,92,246,0.1)" : "none",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
      }}
    >
      {/* Gradient top band */}
      <div className={`absolute top-0 left-0 right-0 h-40 bg-gradient-to-br ${project.gradient} opacity-60`} />

      {/* Featured badge */}
      {project.featured && (
        <div className="absolute top-4 right-4 z-10">
          <span className="px-2 py-1 text-xs font-mono bg-purple-500/20 border border-purple-500/30 rounded-full text-purple-400">
            ⭐ Featured
          </span>
        </div>
      )}

      <div className="relative p-6">
        {/* Icon */}
        <div className="text-5xl mb-4">{project.image}</div>

        {/* Status */}
        <div className="flex items-center gap-2 mb-3">
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: project.statusColor }} />
          <span className="text-xs font-mono" style={{ color: project.statusColor }}>{project.status}</span>
        </div>

        <h3 className="text-xl font-bold text-white mb-3 font-display">{project.title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-5">{project.desc}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span key={tag} className="px-2.5 py-1 text-xs font-mono rounded-lg bg-white/5 border border-white/10 text-gray-400">
              {tag}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium rounded-xl glass border border-white/10 text-gray-300 hover:text-white hover:border-white/20 transition-all duration-200"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
            </svg>
            Code
          </a>
          <a
            href={project.demo}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 text-white"
            style={{ background: "linear-gradient(135deg, rgba(0,240,255,0.2), rgba(139,92,246,0.2))", border: "1px solid rgba(0,240,255,0.2)" }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            Live Demo
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [showAll, setShowAll] = useState(false);

  const displayed = showAll ? projects : projects.slice(0, 4);

  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,240,255,0.04) 0%, transparent 70%)" }} />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-20"
        >
          <span className="section-tag mb-4 inline-block">Projects</span>
          <h2 className="font-display font-bold text-5xl text-white mt-4">
            Things I&apos;ve{" "}
            <span className="text-gradient-primary">Built</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto mt-4">
            A selection of projects showcasing real-world problem solving and technical depth.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayed.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} inView={inView} />
          ))}
        </div>

        {!showAll && projects.length > 4 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
            className="text-center mt-12"
          >
            <button
              onClick={() => setShowAll(true)}
              className="btn-outline"
            >
              View All Projects ({projects.length})
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
