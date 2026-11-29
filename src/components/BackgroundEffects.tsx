"use client";

import React, { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function BackgroundEffects() {
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  const springX = useSpring(mouseX, { damping: 30, stiffness: 200 });
  const springY = useSpring(mouseY, { damping: 30, stiffness: 200 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY + window.scrollY);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[var(--bg-primary)] transition-colors duration-200">
      {/* Dot Pattern Background */}
      <div className="absolute inset-0 bg-dot-pattern opacity-60" />

      {/* Atmospheric ambient glows matching #0B0D12 & violet #8B5CF6 theme */}
      <div className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-violet-600/10 blur-[130px] filter" />
      <div className="absolute top-[35%] -right-40 h-[580px] w-[580px] rounded-full bg-indigo-500/10 blur-[140px] filter" />
      <div className="absolute top-[70%] left-[-100px] h-[520px] w-[520px] rounded-full bg-purple-600/10 blur-[130px] filter" />

      {/* Interactive cursor spotlight */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="hidden md:block absolute h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.07)_0%,rgba(99,102,241,0.03)_40%,transparent_70%)] blur-2xl"
        style={{
          left: springX,
          top: springY,
        }}
      />
    </div>
  );
}
