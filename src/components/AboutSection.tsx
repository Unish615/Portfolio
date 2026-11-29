"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Building2,
  MapPin,
  Target,
  Phone,
  User,
  ArrowRight,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function AboutSection() {
  const { about } = portfolioData.personal;

  const detailItems = [
    {
      label: "Education",
      value: about.details.education,
      icon: <GraduationCap className="h-4 w-4 text-violet-400" />,
    },
    {
      label: "College",
      value: about.details.college,
      icon: <Building2 className="h-4 w-4 text-cyan-400" />,
    },
    {
      label: "Academic Year",
      value: about.details.year,
      icon: <Target className="h-4 w-4 text-emerald-400" />,
    },
    {
      label: "Phone",
      value: about.details.phone,
      icon: <Phone className="h-4 w-4 text-amber-400" />,
    },
    {
      label: "Location",
      value: about.details.location,
      icon: <MapPin className="h-4 w-4 text-pink-400" />,
    },
    {
      label: "Role Goal",
      value: about.details.careerGoal,
      icon: <Target className="h-4 w-4 text-indigo-400" />,
    },
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto scroll-mt-20">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <div className="flex items-center gap-2 mb-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-violet-500/10 border border-violet-500/20 text-violet-400">
            <User className="h-3.5 w-3.5" />
          </div>
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-violet-400">
            Background &amp; Ambition
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
          About Me
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Biography Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-7 space-y-4 rounded-3xl border border-white/10 bg-[var(--bg-secondary)] p-6 sm:p-8 backdrop-blur-xl"
        >
          {about.paragraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed"
            >
              {paragraph}
            </p>
          ))}

          <div className="pt-4 flex flex-wrap items-center gap-3 border-t border-white/5">
            <a
              href="#skills"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-violet-400 hover:text-violet-300 transition-colors"
            >
              <span>Explore Technical Skills</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>

        {/* Right: Key Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5"
        >
          {detailItems.map((item, idx) => (
            <div
              key={idx}
              className="group rounded-2xl border border-white/10 bg-[var(--bg-secondary)] p-4 backdrop-blur-xl transition-all duration-300 hover:border-violet-500/40 hover:shadow-lg hover:shadow-violet-500/5"
            >
              <div className="flex items-center gap-3 mb-1">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/5 border border-white/5 group-hover:border-violet-500/30 group-hover:bg-violet-500/10 transition-colors">
                  {item.icon}
                </div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-secondary)]">
                  {item.label}
                </span>
              </div>
              <p className="text-sm font-semibold text-[var(--text-primary)] pl-10">
                {item.value}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
