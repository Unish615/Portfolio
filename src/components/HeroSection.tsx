"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowDown,
  Download,
  Mail,
  MapPin,
  Phone,
  Code2,
  Cpu,
  Layers,
  Database,
  Sparkles,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

export function HeroSection() {
  const p = portfolioData.personal;

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex flex-col justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto scroll-mt-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Side: Information & CTAs */}
        <div className="lg:col-span-7">
          {/* Availability Pill */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-wrap items-center gap-3 mb-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1.5 text-xs font-mono font-medium text-violet-400 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-500" />
              </span>
              <span>{p.availability}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-secondary)]">
              <MapPin className="h-3 w-3 text-violet-400" />
              <span>{p.location}</span>
            </div>
          </motion.div>

          {/* Headings */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-6 space-y-2"
          >
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.12]">
              {p.heroHeading}
            </h1>
            <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold tracking-tight gradient-text-accent leading-[1.2]">
              {p.title}
            </h2>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-xl mb-8"
          >
            {p.heroDescription}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center gap-3.5 mb-10"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 hover:bg-violet-500 transition-all cursor-pointer"
            >
              <span>View My Projects</span>
              <ArrowDown className="h-4 w-4" />
            </a>

            <a
              href={p.resumeUrl}
              download="Unish_Gautam_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[var(--bg-secondary)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-violet-500/40 hover:bg-violet-500/10 transition-all cursor-pointer"
            >
              <Download className="h-4 w-4 text-violet-400" />
              <span>Download CV</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/10 transition-all cursor-pointer"
            >
              <Mail className="h-4 w-4" />
              <span>Contact Me</span>
            </a>
          </motion.div>

          {/* Social Icons & Phone */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4 text-xs font-mono text-[var(--text-secondary)]"
          >
            <span className="text-[11px] uppercase tracking-wider">Connect:</span>
            <div className="flex items-center gap-2.5">
              <a
                href={p.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-violet-500/40 hover:text-white hover:bg-violet-500/10 transition-all"
                aria-label="GitHub profile"
              >
                <GithubIcon className="h-4 w-4" />
              </a>

              <a
                href={p.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-violet-500/40 hover:text-white hover:bg-violet-500/10 transition-all"
                aria-label="LinkedIn profile"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>

              <a
                href={p.socials.email}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-violet-500/40 hover:text-white hover:bg-violet-500/10 transition-all"
                aria-label="Send Email"
              >
                <Mail className="h-4 w-4" />
              </a>

              <a
                href={p.socials.phoneUrl}
                className="flex h-9 px-3 items-center gap-1.5 rounded-xl border border-white/10 bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-violet-500/40 hover:text-white hover:bg-violet-500/10 transition-all"
                aria-label="Call Unish Gautam"
              >
                <Phone className="h-3.5 w-3.5 text-violet-400" />
                <span className="text-[11px]">{p.phone}</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Modern Developer Profile Visual with Real Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="lg:col-span-5 relative"
        >
          {/* Subtle animated ambient gradient glow */}
          <div className="pointer-events-none absolute -inset-4 bg-gradient-to-r from-violet-600/15 via-purple-600/15 to-indigo-600/15 blur-2xl rounded-3xl" />

          <div className="relative rounded-3xl border border-white/10 bg-[var(--bg-secondary)] p-6 shadow-2xl backdrop-blur-xl">
            {/* Developer Identity Card with Real Photo from CV */}
            <div className="flex items-center gap-4 pb-5 border-b border-white/10">
              <div className="relative h-18 w-18 shrink-0 overflow-hidden rounded-2xl border-2 border-violet-500/40 shadow-lg shadow-violet-500/20 bg-zinc-800">
                <Image
                  src="/profile.png"
                  alt="Unish Gautam"
                  width={72}
                  height={84}
                  priority
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full bg-emerald-500 border-2 border-[var(--bg-secondary)]" />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">Unish Gautam</h3>
                  <span className="text-[10px] font-mono text-violet-600 dark:text-violet-400 bg-violet-500/15 px-2 py-0.5 rounded-full border border-violet-500/20">
                    2nd Year
                  </span>
                </div>
                <p className="text-xs text-[var(--text-secondary)] font-mono mt-0.5">
                  BSc Computing • Softwarica College
                </p>
                <p className="text-[11px] text-emerald-400 font-mono mt-0.5">
                  ● Seeking Junior Developer Role
                </p>
              </div>
            </div>

            {/* Floating Realistic Code Editor Card */}
            <div className="mt-5 rounded-2xl border border-white/10 dark:border-white/10 bg-[#0B0D12] p-4 font-mono text-xs shadow-inner">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/5 text-zinc-500">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500/80 inline-block" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80 inline-block" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80 inline-block" />
                  <span className="ml-2 text-zinc-400 text-[11px]">DeveloperProfile.ts</span>
                </div>
                <span className="text-[10px] text-violet-400">TypeScript</span>
              </div>

              <div className="space-y-1 text-zinc-300 leading-relaxed text-[11px] sm:text-xs">
                <div>
                  <span className="text-violet-400">const</span>{" "}
                  <span className="text-cyan-300">developer</span> = &#123;
                </div>
                <div className="pl-4">
                  <span className="text-zinc-400">name:</span>{" "}
                  <span className="text-emerald-300">&quot;Unish Gautam&quot;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-zinc-400">role:</span>{" "}
                  <span className="text-emerald-300">&quot;Entry-Level Junior Developer&quot;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-zinc-400">education:</span>{" "}
                  <span className="text-emerald-300">&quot;BSc (Hons) Computing (2nd Year)&quot;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-zinc-400">languages:</span> [
                  <span className="text-amber-300">&quot;JavaScript&quot;</span>,{" "}
                  <span className="text-amber-300">&quot;Python&quot;</span>,{" "}
                  <span className="text-amber-300">&quot;Java&quot;</span>
                  ],
                </div>
                <div className="pl-4">
                  <span className="text-zinc-400">stack:</span> [
                  <span className="text-cyan-300">&quot;React.js&quot;</span>,{" "}
                  <span className="text-cyan-300">&quot;Node.js&quot;</span>,{" "}
                  <span className="text-cyan-300">&quot;MySQL&quot;</span>
                  ],
                </div>
                <div className="pl-4">
                  <span className="text-zinc-400">availability:</span>{" "}
                  <span className="text-emerald-300">&quot;Full-time / Remote&quot;</span>
                </div>
                <div>&#125;;</div>
              </div>
            </div>

            {/* Technology Badges Row */}
            <div className="mt-5 flex flex-wrap gap-2">
              {[
                { name: "React.js", icon: <Layers className="h-3 w-3 text-cyan-400" /> },
                { name: "Node.js", icon: <Cpu className="h-3 w-3 text-emerald-400" /> },
                { name: "Python", icon: <Code2 className="h-3 w-3 text-amber-400" /> },
                { name: "Java", icon: <Sparkles className="h-3 w-3 text-red-400" /> },
                { name: "MySQL", icon: <Database className="h-3 w-3 text-blue-400" /> },
              ].map((badge, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-1.5 rounded-lg border border-white/5 bg-white/5 px-2.5 py-1 text-[11px] font-mono text-zinc-300"
                >
                  {badge.icon}
                  <span>{badge.name}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
