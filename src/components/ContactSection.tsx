"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  MapPin,
  Phone,
  Send,
  Copy,
  Check,
  AlertCircle,
  MessageSquare,
  ArrowUpRight,
  Loader2,
  ExternalLink,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { portfolioData } from "@/data/portfolio";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmissionStatus =
  | "idle"
  | "sending"
  | "sent"
  | "activation_required"
  | "error";

export function ContactSection() {
  const { personal } = portfolioData;

  const [formData, setFormData] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [submissionFeedback, setSubmissionFeedback] = useState<{
    status: SubmissionStatus;
    text?: string;
  }>({ status: "idle" });

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = "Please enter your full name (minimum 2 characters).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please provide a valid email address.";
    }

    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      newErrors.subject = "Subject must be at least 3 characters.";
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters long.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const getFallbackMailLinks = () => {
    const subjectEncoded = encodeURIComponent(
      `[Portfolio Inquiry] ${formData.subject.trim()}`
    );
    const bodyEncoded = encodeURIComponent(
      `Hi Unish,\n\n${formData.message.trim()}\n\n---\nFrom: ${formData.name.trim()}\nEmail: ${formData.email.trim()}`
    );
    return {
      gmailUrl: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personal.email)}&su=${subjectEncoded}&body=${bodyEncoded}`,
      mailtoUrl: `mailto:${personal.email}?subject=${subjectEncoded}&body=${bodyEncoded}`,
    };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setSubmissionFeedback({ status: "sending" });

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(personal.email)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            _replyto: formData.email.trim(),
            _subject: `[Portfolio Inquiry] ${formData.subject.trim()}`,
            subject: formData.subject.trim(),
            message: formData.message.trim(),
            _template: "table",
            _captcha: "false",
          }),
        }
      );

      const data = (await response.json().catch(() => null)) as {
        success?: boolean | string;
        message?: string;
      } | null;

      const isSuccess =
        response.ok && (data?.success === true || data?.success === "true");

      if (isSuccess) {
        setSubmissionFeedback({
          status: "sent",
          text: `Message sent successfully! Delivered to ${personal.email}.`,
        });
        setFormData({ name: "", email: "", subject: "", message: "" });
        return;
      }

      const rawMessage = data?.message || "";
      if (rawMessage.toLowerCase().includes("activat")) {
        setSubmissionFeedback({
          status: "activation_required",
          text: `One-time activation needed: FormSubmit sent an activation link to ${personal.email}. Click "Activate Form" in that email once, then submit again — or send directly via Gmail below.`,
        });
        return;
      }

      setSubmissionFeedback({
        status: "error",
        text:
          rawMessage ||
          "Could not deliver via the web form right now. Please send directly using Gmail or your email app below.",
      });
    } catch {
      setSubmissionFeedback({
        status: "error",
        text: "Network error while sending message. Please use Gmail or your email app below.",
      });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(personal.phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2500);
    } catch {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2500);
    }
  };

  const { gmailUrl, mailtoUrl } = getFallbackMailLinks();

  return (
    <section
      id="contact"
      className="py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="rounded-3xl border border-white/10 bg-[var(--bg-secondary)] p-8 sm:p-12 lg:p-16 backdrop-blur-2xl shadow-2xl relative overflow-hidden"
      >
        {/* Decorative background glow */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-cyan-600/10 blur-3xl" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Info & Channels */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-violet-500/10 border border-violet-500/20 text-violet-400">
                <MessageSquare className="h-3.5 w-3.5" />
              </div>
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-violet-400">
                Get in Touch
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)] mb-4">
              Have a Project in Mind? Let&apos;s Talk.
            </h2>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed mb-8">
              I&apos;m seeking an entry-level Junior Developer role and open to
              collaborations. Feel free to contact me directly.
            </p>

            {/* Direct Details Cards */}
            <div className="space-y-3.5 mb-8">
              {/* Email with copy */}
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs font-mono">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[11px] text-[var(--text-secondary)] uppercase">
                      Email
                    </div>
                    <div className="font-semibold text-[var(--text-primary)] select-all">
                      {personal.email}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex h-8 px-2.5 items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-violet-500/40 hover:bg-violet-500/10 transition-all cursor-pointer"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-[11px] text-emerald-400">
                        Copied!
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span className="text-[11px]">Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone with call and copy */}
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs font-mono">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[11px] text-[var(--text-secondary)] uppercase">
                      Phone
                    </div>
                    <a
                      href={personal.socials.phoneUrl}
                      className="font-semibold text-[var(--text-primary)] hover:text-amber-400 transition-colors"
                    >
                      {personal.phone}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="flex h-8 px-2.5 items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-amber-500/40 hover:bg-amber-500/10 transition-all cursor-pointer"
                  title="Copy phone to clipboard"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-[11px] text-emerald-400">
                        Copied!
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span className="text-[11px]">Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs font-mono">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-[11px] text-[var(--text-secondary)] uppercase">
                    Location
                  </div>
                  <div className="font-semibold text-[var(--text-primary)]">
                    {personal.location}
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
                Profiles
              </span>
              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href={personal.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-violet-500/40 hover:bg-violet-500/10 transition-all"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>

                <a
                  href={personal.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-violet-500/40 hover:bg-violet-500/10 transition-all"
                >
                  <LinkedinIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Working Contact Form */}
          <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[var(--bg-primary)]/70 p-6 sm:p-8 shadow-inner">
            <h3 className="text-lg font-bold text-[var(--text-primary)] mb-1">
              Send a Direct Message
            </h3>
            <p className="text-xs text-[var(--text-secondary)] mb-6">
              Complete the form below to send a message directly to{" "}
              <span className="font-mono text-violet-400">{personal.email}</span>.
            </p>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label className="block text-xs font-mono text-zinc-700 dark:text-zinc-300 mb-1.5">
                    Your Name <span className="text-violet-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="e.g. Alex Sharma"
                    className={`w-full rounded-xl border bg-slate-100/80 dark:bg-white/[0.04] px-4 py-3 text-xs sm:text-sm text-[var(--text-primary)] placeholder-zinc-500 focus:outline-none focus:ring-1 transition-all ${
                      errors.name
                        ? "border-red-500 focus:ring-red-500"
                        : "border-slate-300 dark:border-white/10 focus:border-violet-500 focus:ring-violet-500"
                    }`}
                  />
                  {errors.name && (
                    <p className="flex items-center gap-1 text-[11px] text-red-400 mt-1">
                      <AlertCircle className="h-3 w-3" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-mono text-zinc-700 dark:text-zinc-300 mb-1.5">
                    Your Email <span className="text-violet-400">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email)
                        setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="e.g. alex@example.com"
                    className={`w-full rounded-xl border bg-slate-100/80 dark:bg-white/[0.04] px-4 py-3 text-xs sm:text-sm text-[var(--text-primary)] placeholder-zinc-500 focus:outline-none focus:ring-1 transition-all ${
                      errors.email
                        ? "border-red-500 focus:ring-red-500"
                        : "border-slate-300 dark:border-white/10 focus:border-violet-500 focus:ring-violet-500"
                    }`}
                  />
                  {errors.email && (
                    <p className="flex items-center gap-1 text-[11px] text-red-400 mt-1">
                      <AlertCircle className="h-3 w-3" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="block text-xs font-mono text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Subject <span className="text-violet-400">*</span>
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={(e) => {
                    setFormData({ ...formData, subject: e.target.value });
                    if (errors.subject)
                      setErrors({ ...errors, subject: undefined });
                  }}
                  placeholder="e.g. Junior Developer Role Opportunity"
                  className={`w-full rounded-xl border bg-slate-100/80 dark:bg-white/[0.04] px-4 py-3 text-xs sm:text-sm text-[var(--text-primary)] placeholder-zinc-500 focus:outline-none focus:ring-1 transition-all ${
                    errors.subject
                      ? "border-red-500 focus:ring-red-500"
                      : "border-slate-300 dark:border-white/10 focus:border-violet-500 focus:ring-violet-500"
                  }`}
                />
                {errors.subject && (
                  <p className="flex items-center gap-1 text-[11px] text-red-400 mt-1">
                    <AlertCircle className="h-3 w-3" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-mono text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Message <span className="text-violet-400">*</span>
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => {
                    setFormData({ ...formData, message: e.target.value });
                    if (errors.message)
                      setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Write your message here..."
                  className={`w-full rounded-xl border bg-slate-100/80 dark:bg-white/[0.04] px-4 py-3 text-xs sm:text-sm text-[var(--text-primary)] placeholder-zinc-500 focus:outline-none focus:ring-1 transition-all ${
                    errors.message
                      ? "border-red-500 focus:ring-red-500"
                      : "border-slate-300 dark:border-white/10 focus:border-violet-500 focus:ring-violet-500"
                  }`}
                />
                {errors.message && (
                  <p className="flex items-center gap-1 text-[11px] text-red-400 mt-1">
                    <AlertCircle className="h-3 w-3" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submissionFeedback.status === "sending"}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 hover:bg-violet-500 disabled:opacity-60 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                {submissionFeedback.status === "sending" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>

            {/* Honest Feedback Status */}
            <AnimatePresence>
              {submissionFeedback.status === "sent" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-700 dark:text-emerald-300 font-mono"
                >
                  <div className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-emerald-500 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{submissionFeedback.text}</span>
                  </div>
                </motion.div>
              )}

              {(submissionFeedback.status === "activation_required" ||
                submissionFeedback.status === "error") && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`mt-4 rounded-xl border p-4 text-xs font-mono space-y-3 ${
                    submissionFeedback.status === "activation_required"
                      ? "border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-200"
                      : "border-red-500/30 bg-red-500/10 text-red-800 dark:text-red-200"
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>{submissionFeedback.text}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <a
                      href={gmailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900/10 dark:bg-white/10 hover:bg-slate-900/20 dark:hover:bg-white/20 px-3 py-1.5 text-[11px] font-semibold text-[var(--text-primary)] transition-colors"
                    >
                      <span>Open in Gmail Web</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-white/15 bg-slate-900/5 dark:bg-white/5 hover:bg-slate-900/15 dark:hover:bg-white/15 px-3 py-1.5 text-[11px] font-semibold text-[var(--text-primary)] transition-colors"
                    >
                      <span>Open Default Mail App</span>
                      <Mail className="h-3 w-3" />
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
