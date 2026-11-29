"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin, Award, CheckCircle2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function EducationSection() {
  const educationItems = portfolioData.education;
  const certifications = portfolioData.certifications;

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mb-10 text-center max-w-2xl mx-auto"
      >
        <div className="inline-flex items-center gap-2 mb-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
            <GraduationCap className="h-3.5 w-3.5" />
          </div>
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-400">
            Academic &amp; Certified Credentials
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
          Education &amp; Certifications
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-2">
          Academic computing degree coursework paired with specialized skill certifications.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Education Timeline Cards */}
        <div className="lg:col-span-7 space-y-5">
          <h3 className="text-xs font-mono uppercase tracking-wider text-violet-400 flex items-center gap-2">
            <GraduationCap className="h-4 w-4" />
            <span>Formal Education</span>
          </h3>

          {educationItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative rounded-3xl border border-white/10 bg-[var(--bg-secondary)] p-6 backdrop-blur-xl shadow-xl hover:border-violet-500/40 transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                <div>
                  <h4 className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                    {item.degree}
                  </h4>
                  <p className="text-sm font-medium text-violet-300/90 font-mono mt-0.5">
                    {item.institution}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-mono text-violet-400 shrink-0 self-start">
                  <Calendar className="h-3 w-3" />
                  <span>{item.period}</span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-mono text-[var(--text-secondary)] mb-4">
                <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                <span>{item.location}</span>
              </div>

              <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5">
                {item.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="rounded-lg border border-white/5 bg-white/5 px-2.5 py-0.5 text-[11px] font-mono text-zinc-300"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications & Training Column */}
        <div className="lg:col-span-5 space-y-5">
          <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400 flex items-center gap-2">
            <Award className="h-4 w-4" />
            <span>Certifications &amp; Training</span>
          </h3>

          <div className="space-y-4">
            {certifications.map((cert, cIdx) => (
              <motion.div
                key={cIdx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: cIdx * 0.1 }}
                className="rounded-3xl border border-white/10 bg-[var(--bg-secondary)] p-6 backdrop-blur-xl shadow-lg hover:border-cyan-500/40 transition-all duration-300"
              >
                <div className="flex items-start gap-3.5 mb-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 shrink-0 mt-0.5">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-[var(--text-primary)]">
                      {cert.title}
                    </h4>
                    <p className="text-xs font-mono text-cyan-300/80 mt-0.5">
                      {cert.issuer}
                    </p>
                  </div>
                </div>

                {cert.note && (
                  <p className="text-xs text-[var(--text-secondary)] pl-12 leading-relaxed">
                    {cert.note}
                  </p>
                )}
              </motion.div>
            ))}

            {/* Quick Availability Badge Card */}
            <div className="rounded-3xl border border-emerald-500/20 bg-emerald-500/5 p-6 backdrop-blur-xl">
              <div className="flex items-center gap-2.5 mb-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">
                  Work Availability
                </span>
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Available for full-time junior developer roles and remote opportunities.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
