"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  const currentYear = 2026;
  const { personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/10 bg-[var(--bg-primary)] py-12 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Brand & Designer credit */}
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <a
            href="#home"
            className="font-bold tracking-tight text-lg text-[var(--text-primary)] hover:opacity-80 transition-opacity"
          >
            <span className="font-mono text-violet-400">#</span>
            <span>{personal.logoName}</span>
          </a>

          <span className="hidden sm:inline text-zinc-600">•</span>

          <p className="text-xs text-[var(--text-secondary)] font-mono">
            Designed and developed by {personal.name}.
          </p>
        </div>

        {/* Center: Social Links */}
        <div className="flex items-center gap-3">
          <a
            href={personal.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[var(--text-secondary)] hover:text-white hover:border-violet-500/40 hover:bg-violet-500/10 transition-all"
            aria-label="GitHub"
          >
            <GithubIcon className="h-3.5 w-3.5" />
          </a>

          <a
            href={personal.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[var(--text-secondary)] hover:text-white hover:border-violet-500/40 hover:bg-violet-500/10 transition-all"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="h-3.5 w-3.5" />
          </a>

          <a
            href={personal.socials.email}
            className="text-xs font-mono text-[var(--text-secondary)] hover:text-violet-400 transition-colors ml-2"
          >
            {personal.email}
          </a>
        </div>

        {/* Right: Copyright & Back to Top */}
        <div className="flex items-center gap-4 text-xs font-mono text-[var(--text-secondary)]">
          <span>&copy; {currentYear} All rights reserved.</span>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-zinc-400 hover:text-white hover:border-white/20 transition-all cursor-pointer"
            aria-label="Back to top"
          >
            <span>Top</span>
            <ArrowUp className="h-3 w-3" />
          </button>
        </div>
      </div>
    </footer>
  );
}
