"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Sparkles } from "lucide-react";
import Image from "next/image";
import { socialLinks } from "@/data/socialLinks";

const badges = ["React", "Next.js", "Node.js", "MongoDB", "REST APIs"];

function HeroVisual({ className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
      className={`relative ${className}`}
    >
      <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-r from-violet-500/20 via-blue-500/10 to-cyan-300/20 blur-2xl" />
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b1120]/80 p-3 shadow-2xl shadow-black/30 backdrop-blur">
        <Image
          src="/projects/hero-image.png"
          alt="Asad Chowdhury"
          width={2048}
          height={2048}
          priority
          sizes="(min-width: 1024px) 520px, calc(100vw - 40px)"
          className="aspect-square h-auto w-full rounded-2xl object-cover"
        />
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-5 py-20 sm:py-24 lg:py-28"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(139,92,246,0.18),transparent_32%),radial-gradient(circle_at_80%_10%,rgba(59,130,246,0.16),transparent_30%),linear-gradient(180deg,#050816,#08111f_54%,#050816)]" />
      <div className="absolute inset-0 -z-10 bg-grid opacity-35" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.03fr_0.97fr]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-4 py-2 text-sm font-medium text-emerald-200">
            <Sparkles size={16} />
            Available for Frontend Opportunities
          </div>

          <HeroVisual className="mb-8 lg:hidden" />

          <h1 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Building modern full stack web applications for SAAS/Product teams.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            React and Next.js developer. I specialize in clean UI, responsive
            dashboards, and API-driven full-stack apps — the kind of work hiring
            teams can clone, run, and judge for themselves.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-blue-500 px-6 text-sm font-semibold text-white shadow-[0_14px_40px_rgba(59,130,246,0.22)] transition hover:scale-[1.02]"
            >
              View Projects
              <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/12 bg-white/5 px-6 text-sm font-semibold text-slate-100 transition hover:border-cyan-300/45 hover:bg-white/10"
            >
              <Download size={18} />
              Download Resume
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {badges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-slate-300"
              >
                {badge}
              </span>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-3 text-slate-400">
            {socialLinks.map((link) => {
              const Icon = link.icon;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="grid size-11 place-items-center rounded-full border border-white/10 bg-white/[0.035] transition hover:border-cyan-300/40 hover:text-white"
                  aria-label={link.label}
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        </motion.div>

        <HeroVisual className="hidden lg:block" />
      </div>
    </section>
  );
}
