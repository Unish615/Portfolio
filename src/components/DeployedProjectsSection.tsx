"use client";

import React from "react";
import { motion } from "framer-motion";
import { FolderGit2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { ProjectCard } from "@/components/ProjectCard";

export function DeployedProjectsSection() {
  const projects = portfolioData.projects;

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto scroll-mt-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <div className="flex items-center gap-2 mb-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-violet-500/10 border border-violet-500/20 text-violet-400">
            <FolderGit2 className="h-3.5 w-3.5" />
          </div>
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-violet-400">
            Work &amp; Case Studies
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
          Featured Projects
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-2 max-w-xl">
          Real-world applications and projects showcasing frontend architecture, user experience design, and software problem solving.
        </p>
      </motion.div>

      {/* Grid of Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {projects.map((project, idx) => (
          <ProjectCard key={project.id} project={project} index={idx} />
        ))}
      </div>
    </section>
  );
}
