"use client";

import React from "react";
import { motion } from "framer-motion";
import { Layout, Code2, Server, Check, Wrench } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const iconMap: Record<string, React.ReactNode> = {
  Layout: <Layout className="h-5 w-5 text-violet-400" />,
  Code2: <Code2 className="h-5 w-5 text-cyan-400" />,
  Server: <Server className="h-5 w-5 text-emerald-400" />,
};

export function CapabilitiesSection() {
  const capabilities = portfolioData.capabilities;

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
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
            Developer Capabilities
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
          What I Can Do
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-2">
          Practical skills and development areas I focus on when designing and building web solutions.
        </p>
      </motion.div>

      {/* 3 Service / Capability Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {capabilities.map((cap, idx) => (
          <motion.div
            key={cap.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[var(--bg-secondary)] p-6 sm:p-7 backdrop-blur-xl transition-all duration-300 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-500/5 group"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 border border-white/10 mb-6 group-hover:scale-110 group-hover:border-violet-500/30 group-hover:bg-violet-500/10 transition-all duration-300">
                {iconMap[cap.iconName] || <Code2 className="h-5 w-5 text-violet-400" />}
              </div>

              <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">
                {cap.title}
              </h3>

              <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
                {cap.description}
              </p>

              <div className="space-y-2.5 pt-4 border-t border-white/5">
                {cap.points.map((point, pIdx) => (
                  <div key={pIdx} className="flex items-start gap-2 text-xs text-zinc-300">
                    <Check className="h-3.5 w-3.5 text-violet-400 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
