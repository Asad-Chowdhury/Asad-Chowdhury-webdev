"use client";

import { motion } from "framer-motion";
import { Code2, Database, LayoutGrid } from "lucide-react";

const capabilityAreas = [
  {
    title: "Interfaces worth handing to a designer for review",
    label: "Strongest area",
    icon: LayoutGrid,
    body:
      "Every component is structured for someone else to read, extend, or review - not just for it to work once. Responsive by default, not as an afterthought.",
    proof:
      '"Can you take this Figma and build it?" - yes, and the output will match.',
    tools: ["React", "Next.js", "Tailwind CSS", "JavaScript", "HTML5 / CSS3"],
    featured: true,
  },
  {
    title: "Backend wired to frontend - no fake data, no placeholders",
    label: "Actively deepening",
    icon: Database,
    body:
      "Auth, CRUD, REST APIs, and MongoDB connected to real UI. Both sides of the stack working together - not two halves duct-taped together.",
    proof: "Clone any project, run it, and the data is real.",
    tools: ["Node.js", "Express", "MongoDB", "REST APIs", "Auth"],
  },
  {
    title: "Shipped to a URL, not just running on my machine",
    label: "Ship-ready habits",
    icon: Code2,
    body:
      "Git branches, pull requests, Vercel deploys, Postman API testing. The workflow matches what engineering teams expect on day one.",
    proof: "Every project has a live link - not a localhost screenshot.",
    tools: ["Git / GitHub", "Vercel", "Firebase", "Postman", "npm"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="bg-[#0b1120] px-5 py-24 text-slate-100">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">
            What I actually build
          </p>
          <h2 className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
            Tools mean nothing without the work. Here&apos;s both.
          </h2>
          <p className="mt-5 text-base font-medium leading-8 text-slate-300 sm:text-lg">
            Three capability areas. Each one shows the skill, what it produces,
            and evidence you can inspect - not just a list of technologies I&apos;ve
            touched.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {capabilityAreas.map((area, index) => {
            const Icon = area.icon;

            return (
              <motion.article
                key={area.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.28 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className={`flex min-h-[428px] flex-col rounded-lg border bg-[#111827]/80 p-5 ${
                  area.featured
                    ? "border-blue-400 shadow-[0_0_0_1px_rgba(96,165,250,0.18),0_20px_60px_rgba(59,130,246,0.12)]"
                    : "border-white/12"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-11 place-items-center rounded-lg bg-white/[0.055] text-cyan-200">
                    <Icon size={20} />
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      area.featured
                        ? "bg-blue-400/20 text-blue-200"
                        : "bg-white/[0.065] text-slate-200"
                    }`}
                  >
                    {area.label}
                  </span>
                </div>

                <h3 className="mt-6 font-heading text-xl font-bold leading-6 text-white">
                  {area.title}
                </h3>
                <p className="mt-5 text-sm font-medium leading-7 text-slate-300">
                  {area.body}
                </p>

                <div className="mt-auto">
                  <blockquote className="border-l-2 border-white/20 pl-4 text-sm italic leading-5 text-slate-400">
                    {area.proof}
                  </blockquote>
                  <div className="mt-7 border-t border-white/10 pt-4">
                    <div className="flex flex-wrap gap-2">
                      {area.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full border border-white/12 bg-[#050816]/60 px-3 py-1 text-xs font-medium text-slate-200"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
