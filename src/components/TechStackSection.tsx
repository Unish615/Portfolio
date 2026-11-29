"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Code,
  Palette,
  Sparkles,
  Layers,
  Server,
  Cpu,
  Database,
  GitBranch,
  Terminal,
  Globe,
  Wrench,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const iconMap: Record<string, React.ReactNode> = {
  Code: <Code className="h-4 w-4 text-orange-400" />,
  Palette: <Palette className="h-4 w-4 text-pink-400" />,
  Sparkles: <Sparkles className="h-4 w-4 text-amber-400" />,
  Layers: <Layers className="h-4 w-4 text-cyan-400" />,
  Server: <Server className="h-4 w-4 text-emerald-400" />,
  Cpu: <Cpu className="h-4 w-4 text-violet-400" />,
  Database: <Database className="h-4 w-4 text-blue-400" />,
  GitBranch: <GitBranch className="h-4 w-4 text-orange-400" />,
  Terminal: <Terminal className="h-4 w-4 text-cyan-400" />,
  Globe: <Globe className="h-4 w-4 text-teal-400" />,
};

export function TechStackSection() {
  const skillCategories = portfolioData.skills;

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto scroll-mt-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mb-12 text-center max-w-2xl mx-auto"
      >
        <div className="inline-flex items-center gap-2 mb-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-violet-500/10 border border-violet-500/20 text-violet-400">
            <Wrench className="h-3.5 w-3.5" />
          </div>
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-violet-400">
            Technical Stack
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
          Technical Skills
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-2">
          Technologies and tools I actively use in my development workflow and academic coursework.
        </p>
      </motion.div>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {skillCategories.map((cat, idx) => (
          <motion.div
            key={cat.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="flex flex-col rounded-3xl border border-white/10 bg-[var(--bg-secondary)] p-6 backdrop-blur-xl hover:border-violet-500/40 transition-all duration-300"
          >
            <div className="mb-4">
              <h3 className="text-lg font-bold text-[var(--text-primary)]">
                {cat.category}
              </h3>
              <p className="text-xs text-[var(--text-secondary)] mt-1">
                {cat.description}
              </p>
            </div>

            <div className="space-y-2.5 pt-2 mt-auto">
              {cat.skills.map((skill, sIdx) => (
                <div
                  key={sIdx}
                  className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-3 text-xs font-mono text-[var(--text-primary)] hover:border-violet-500/30 hover:bg-violet-500/10 transition-colors"
                >
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/5 border border-white/5">
                    {iconMap[skill.iconName] || <Code className="h-4 w-4 text-violet-400" />}
                  </div>
                  <span className="font-semibold">{skill.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
