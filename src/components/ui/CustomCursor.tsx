"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState({ x: 0, y: 0 });
  const [clicked, setClicked] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    const handleDown = () => setClicked(true);
    const handleUp = () => setClicked(false);

    const addHoverListeners = () => {
      const els = document.querySelectorAll("a, button, [data-cursor-hover]");
      els.forEach(el => {
        el.addEventListener("mouseenter", () => setHovered(true));
        el.addEventListener("mouseleave", () => setHovered(false));
      });
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);
    setTimeout(addHoverListeners, 1000);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
    };
  }, []);

  // Smooth trailing effect
  useEffect(() => {
    let raf: number;
    const animate = () => {
      setTrail(prev => ({
        x: prev.x + (pos.x - prev.x) * 0.12,
        y: prev.y + (pos.y - prev.y) * 0.12,
      }));
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [pos]);

  return (
    <>
      {/* Trailing ring */}
      <div
        className="custom-cursor fixed pointer-events-none z-[9998] rounded-full border border-cyan-400/40 transition-all duration-100"
        style={{
          left: trail.x - (hovered ? 24 : 16),
          top: trail.y - (hovered ? 24 : 16),
          width: hovered ? 48 : 32,
          height: hovered ? 48 : 32,
          opacity: 0.6,
          backdropFilter: "blur(2px)",
          transition: "width 0.3s, height 0.3s",
        }}
      />
      {/* Dot */}
      <div
        className="custom-cursor fixed pointer-events-none z-[9999] rounded-full bg-cyan-400"
        style={{
          left: pos.x - (clicked ? 6 : 4),
          top: pos.y - (clicked ? 6 : 4),
          width: clicked ? 12 : 8,
          height: clicked ? 12 : 8,
          boxShadow: "0 0 12px rgba(0, 240, 255, 0.8), 0 0 24px rgba(0, 240, 255, 0.4)",
          transition: "width 0.1s, height 0.1s",
        }}
      />
    </>
  );
}
