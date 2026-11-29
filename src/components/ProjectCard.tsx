"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Globe, ArrowUpRight, Check, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { Project } from "@/data/portfolio";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [spotlightPos, setSpotlightPos] = useState({ x: 0, y: 0 });

  // 3D Tilt calculation
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-150, 150], [4, -4]), {
    damping: 20,
    stiffness: 200,
  });
  const rotateY = useSpring(useTransform(mouseX, [-150, 150], [-4, 4]), {
    damping: 20,
    stiffness: 200,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const posX = e.clientX - rect.left;
    const posY = e.clientY - rect.top;
    setSpotlightPos({ x: posX, y: posY });
    mouseX.set(posX - rect.width / 2);
    mouseY.set(posY - rect.height / 2);
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: isHovered ? rotateX : 0,
          rotateY: isHovered ? rotateY : 0,
          transformStyle: "preserve-3d",
        }}
        className="group relative flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-[var(--bg-secondary)] p-6 sm:p-8 backdrop-blur-xl transition-all duration-300 hover:border-violet-500/40 hover:shadow-2xl hover:shadow-violet-500/10"
      >
        {/* Dynamic Interactive Spotlight Glow */}
        <div
          className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: isHovered
              ? `radial-gradient(400px circle at ${spotlightPos.x}px ${spotlightPos.y}px, rgba(139, 92, 246, 0.15), transparent 80%)`
              : "none",
          }}
        />

        <div>
          {/* Card Top: Badge & Status */}
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-mono font-medium text-violet-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-500" />
              </span>
              <span>{project.badge}</span>
            </div>

            <span className="text-[11px] font-mono text-[var(--text-secondary)]">
              #{String(index + 1).padStart(2, "0")}
            </span>
          </div>

          {/* Project Title & Tagline */}
          <div className="mb-3">
            <h3 className="text-2xl font-bold text-[var(--text-primary)] group-hover:text-violet-400 transition-colors">
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm font-medium text-violet-300/80 mt-1 font-mono">
              {project.tagline}
            </p>
          </div>

          {/* Interactive Visual Preview / Mockup Frame */}
          <div className="my-5 rounded-2xl border border-white/10 bg-[var(--bg-primary)] p-4 font-mono text-xs shadow-inner">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/5 text-zinc-500">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-red-500/80 inline-block" />
                <span className="h-2 w-2 rounded-full bg-amber-500/80 inline-block" />
                <span className="h-2 w-2 rounded-full bg-emerald-500/80 inline-block" />
                <span className="ml-2 text-[11px] text-zinc-400 truncate max-w-[200px]">
                  {project.liveUrl || project.githubUrl}
                </span>
              </div>
              <ExternalLink className="h-3 w-3 text-zinc-500 group-hover:text-violet-400 transition-colors" />
            </div>

            {/* Visual representation card */}
            <div className="h-28 rounded-xl bg-gradient-to-br from-white/[0.03] to-white/[0.01] border border-white/5 p-3 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[11px] text-zinc-400">
                <span className="text-violet-300 font-semibold">{project.title}</span>
                <span className="text-[10px] text-zinc-500">Web App</span>
              </div>
              <p className="text-[11px] text-zinc-400 line-clamp-2 leading-relaxed">
                {project.description}
              </p>
              <div className="flex gap-1.5 overflow-hidden">
                {project.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] text-zinc-500 bg-white/5 px-2 py-0.5 rounded"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5">
            {project.description}
          </p>

          {/* Highlights checklist */}
          <div className="space-y-2 mb-6">
            {project.highlights.map((item, hIdx) => (
              <div key={hIdx} className="flex items-start gap-2 text-xs text-zinc-300">
                <Check className="h-3.5 w-3.5 text-violet-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          {/* Tech Stack Tags */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.tech.map((t, idx) => (
              <span
                key={idx}
                className="rounded-lg border border-white/5 bg-white/5 px-2.5 py-1 text-xs font-mono text-zinc-300 group-hover:border-violet-500/20 transition-colors"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Buttons: Strictly according to project requirements */}
        <div className="pt-4 border-t border-white/10 flex items-center gap-3">
          {project.liveUrl && (
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-violet-500/20 hover:bg-violet-500 transition-all cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>
          )}

          {project.githubUrl && (
            <motion.a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-violet-500/40 hover:bg-violet-500/10 transition-all cursor-pointer"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>GitHub Repository</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </motion.a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
