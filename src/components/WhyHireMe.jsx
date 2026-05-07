"use client";

import { motion } from "framer-motion";
import { CheckCircle2, CircleDot } from "lucide-react";
import { useState } from "react";
import SectionHeading from "./SectionHeading";

const roleProfiles = [
  {
    role: "React Developer",
    headline: "React components that product teams can actually ship with.",
    fit: "I translate Figma into structured, reviewable React - reusable components, responsive screens, and code that doesn't need to be rewritten after the first review.",
    hiringSignal:
      "Look at component structure, how I name things, and whether the UI holds up at every breakpoint. That's where the real signal is.",
    bullets: [
      "Stack matches what product teams are actually using",
      "Projects you can clone, run, and review in minutes",
      "Components named and structured for team handoff",
      "Code review doesn't scare me - it's how I get better fastest",
    ],
    skills: ["React components", "Props and state", "Responsive UI", "Reusable sections"],
    projectTypes: ["Dashboards", "Landing pages", "Forms", "Filtering interfaces"],
    stack: ["React", "JavaScript", "Tailwind CSS", "Framer Motion", "GitHub"],
  },
  {
    role: "Next.js Developer",
    headline: "Full-page Next.js apps - routing, data fetching, and deployment handled.",
    fit: "I build Next.js projects that go beyond single components - structured routing, server-side data, and apps that are deployed and inspectable, not just running locally.",
    hiringSignal:
      "Check how I structure pages and routes, how I handle data fetching patterns, and whether the app behaves consistently across environments.",
    bullets: [
      "Understands the difference between SSR, SSG, and when each matters",
      "Projects are deployed - not just on localhost",
      "Routing and layout decisions are deliberate, not accidental",
      "Comfortable with the App Router and file-based conventions",
    ],
    skills: ["App Router", "SSR and SSG", "Dynamic routing", "API routes"],
    projectTypes: ["Multi-page apps", "Auth flows", "Data-driven pages", "Deployed projects"],
    stack: ["Next.js", "React", "Tailwind CSS", "Vercel", "MongoDB"],
  },
  {
    role: "Frontend Developer",
    headline: "Interfaces that work at every screen size and hold up under real use.",
    fit: "I focus on the details that separate a built UI from a good one - spacing consistency, responsive behavior, accessible markup, and components that don't break when the content changes.",
    hiringSignal:
      "Resize the browser, tab through the UI, and look at the markup. That's where I put the most care - and where it shows.",
    bullets: [
      "UI decisions are intentional, not just default styles",
      "Responsive behavior tested across breakpoints, not assumed",
      "Markup is clean enough for a team to pick up and extend",
      "Design-to-code gap is small - I read Figma files, not just descriptions",
    ],
    skills: ["Responsive layouts", "Accessible markup", "CSS precision", "Component thinking"],
    projectTypes: ["SaaS screens", "Auth pages", "Settings UIs", "Data display components"],
    stack: ["React", "Tailwind CSS", "CSS Modules", "Figma", "GitHub"],
  },
  {
    role: "Full Stack Developer",
    headline: "Frontend and backend connected - not two separate halves duct-taped together.",
    fit: "I build the UI and wire it to real data - auth, CRUD, REST APIs, and MongoDB. Every project I ship shows both sides of the stack working together, not just one half with a placeholder.",
    hiringSignal:
      "Look at how the frontend talks to the API, how auth state is managed, and whether the database structure makes sense for the use case. That's the full-stack judgment call.",
    bullets: [
      "Auth, CRUD, and API integration are production patterns, not tutorials",
      "Frontend state reflects backend reality - no fake data in demos",
      "Database schema decisions are explained, not accidental",
      "Deployed and inspectable end-to-end",
    ],
    skills: ["REST APIs", "Auth flows", "CRUD operations", "State-to-API sync"],
    projectTypes: ["Full-stack apps", "Admin dashboards", "User auth systems", "Data-driven UIs"],
    stack: ["React", "Next.js", "Node.js", "Express", "MongoDB", "Vercel"],
  },
  {
    role: "SaaS Product UI Developer",
    headline: "Product screens built for real users - not just for the portfolio screenshot.",
    fit: "I understand SaaS UI patterns - dashboards, settings, pricing, filters, data tables, empty states. I build the screens users actually interact with, not just the homepage.",
    hiringSignal:
      "Look at how I handle edge cases - empty states, loading states, error handling. That's the difference between a demo and a product.",
    bullets: [
      "Familiar with the full surface area of a SaaS product, not just the landing page",
      "Builds for users with real data, not perfect placeholder content",
      "UI patterns are borrowed from products that work, then made my own",
      "Understands that admin tools and customer-facing screens need different thinking",
    ],
    skills: ["Dashboard layouts", "Data tables", "Filters and search", "Empty and error states"],
    projectTypes: ["Admin panels", "Pricing sections", "Settings screens", "Customer-facing flows"],
    stack: ["React", "Next.js", "Tailwind CSS", "MongoDB", "Framer Motion"],
  },
];

function DetailList({ title, items }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan-200">
        {title}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/10 bg-[#050816]/70 px-3 py-1.5 text-sm text-slate-300"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function WhyHireMe() {
  const [activeRole, setActiveRole] = useState(roleProfiles[0]);

  return (
    <section id="why-hire-me" className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Hiring manager fit -> your role, my work"
          title="See exactly how I fit your open role."
          description="Every role shows a different lens - same candidate, right context for your team."
          align="center"
        />

        <div
          className="mt-10 flex flex-wrap justify-center gap-3"
          role="tablist"
          aria-label="Target roles"
        >
          {roleProfiles.map((profile) => {
            const isActive = profile.role === activeRole.role;

            return (
              <button
                key={profile.role}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveRole(profile)}
                className={`min-h-13 rounded-full border px-5 text-sm font-semibold transition sm:text-base ${
                  isActive
                    ? "border-cyan-300/50 bg-gradient-to-r from-violet-500 to-blue-500 text-white shadow-[0_14px_40px_rgba(59,130,246,0.22)]"
                    : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-cyan-300/35 hover:text-white"
                }`}
              >
                {profile.role}
              </button>
            );
          })}
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.88fr_1.12fr]">
          <motion.div
            key={`${activeRole.role}-summary`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="rounded-3xl border border-white/10 bg-[#0b1120]/80 p-6 shadow-2xl shadow-black/20"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <p className="text-sm uppercase tracking-[0.18em] text-slate-500">
                  Active hiring context
                </p>
                <h3 className="mt-2 font-heading text-2xl font-bold text-white">
                  {activeRole.role}
                </h3>
              </div>
              <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1.5 text-xs font-semibold text-emerald-200">
                Role match
              </span>
            </div>

            <h4 className="mt-6 font-heading text-xl font-semibold text-white">
              {activeRole.headline}
            </h4>
            <p className="mt-4 text-base leading-8 text-slate-400">{activeRole.fit}</p>

            <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-emerald-300" size={20} />
                <p className="text-sm font-semibold text-white">What to evaluate</p>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-400">
                {activeRole.hiringSignal}
              </p>
            </div>

            <div className="mt-6 grid gap-3">
              {activeRole.bullets.map((item) => (
                <div key={item} className="flex gap-3 text-sm leading-6 text-slate-300">
                  <CircleDot className="mt-1 shrink-0 text-cyan-300" size={16} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            key={`${activeRole.role}-details`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05, ease: "easeOut" }}
            className="rounded-3xl border border-white/10 bg-white/[0.045] p-5 sm:p-6"
          >
            <div className="mb-5">
              <p className="text-sm uppercase tracking-[0.18em] text-slate-500">
                Relevant for this role
              </p>
              <h3 className="mt-2 font-heading text-2xl font-bold text-white">
                What I bring, what I&apos;ve built, and what I use
              </h3>
            </div>

            <div className="grid gap-4">
              <DetailList title="What I bring" items={activeRole.skills} />
              <DetailList title="What I've built" items={activeRole.projectTypes} />
              <DetailList title="What I use" items={activeRole.stack} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
