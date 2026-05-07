import { featuredProjects } from "@/data/projects";

function ExternalIcon() {
  return (
    <svg className="size-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 17L17 7M17 7H9M17 7V15"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg className="size-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M8 9L4 12L8 15M16 9L20 12L16 15M14 5L10 19"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function EvaluateIcon() {
  return (
    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-cyan-400/15 text-cyan-300 ring-1 ring-cyan-300/30">
      <svg className="size-3" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path
          d="M3 6.2L5.1 8.2L9 3.8"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function BrowserMockup() {
  return (
    <div className="rounded-2xl border border-slate-700/50 bg-slate-950/70 p-4 shadow-2xl shadow-black/20">
      <div className="flex items-center gap-2 border-b border-slate-700/50 pb-3">
        <span className="size-2.5 rounded-full bg-red-400" />
        <span className="size-2.5 rounded-full bg-yellow-400" />
        <span className="size-2.5 rounded-full bg-emerald-400" />
        <div className="ml-3 h-6 flex-1 rounded-full bg-slate-800" />
      </div>
      <div className="grid gap-4 pt-4 sm:grid-cols-[0.34fr_0.66fr]">
        <div className="space-y-3 rounded-xl bg-slate-900 p-3">
          {[56, 72, 48, 64, 42].map((width, index) => (
            <div
              key={index}
              className="h-2 rounded-full bg-slate-700"
              style={{ width: `${width}%` }}
            />
          ))}
        </div>
        <div>
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((item) => (
              <div key={item} className="rounded-xl border border-slate-700/50 bg-slate-800/70 p-3">
                <div className="h-2 w-10 rounded-full bg-slate-600" />
                <div className="mt-3 h-5 w-14 rounded-full bg-cyan-400/30" />
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-xl border border-slate-700/50 bg-slate-800/70 p-4">
            <svg viewBox="0 0 260 96" className="h-28 w-full" aria-hidden="true">
              <defs>
                <linearGradient id="chartGlow" x1="0" y1="0" x2="1" y2="0">
                  <stop stopColor="#22d3ee" />
                  <stop offset="1" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
              <polyline
                points="8,76 48,58 88,66 128,34 168,45 208,18 252,28"
                fill="none"
                stroke="url(#chartGlow)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function AuthMockup() {
  return (
    <div className="grid min-h-80 place-items-center rounded-2xl border border-slate-700/50 bg-slate-950/70 p-5 shadow-2xl shadow-black/20">
      <div className="w-full max-w-xs rounded-2xl border border-slate-700/50 bg-slate-900 p-5">
        <div className="mx-auto h-4 w-32 rounded-full bg-slate-600" />
        <div className="mt-6 space-y-3">
          <div className="h-11 rounded-xl border border-slate-700/50 bg-slate-950" />
          <div className="h-11 rounded-xl border border-slate-700/50 bg-slate-950" />
          <div className="h-11 rounded-xl bg-blue-500" />
        </div>
        <div className="my-5 h-px bg-slate-700/50" />
        <div className="mx-auto h-3 w-44 rounded-full bg-slate-700" />
      </div>
    </div>
  );
}

const apiRows = [
  ["GET", "bg-emerald-400/15 text-emerald-300", "200"],
  ["POST", "bg-blue-400/15 text-blue-300", "201"],
  ["PUT", "bg-blue-400/15 text-blue-300", "200"],
  ["DEL", "bg-red-400/15 text-red-300", "204"],
];

function ApiMockup() {
  return (
    <div className="rounded-2xl border border-slate-700/50 bg-slate-950/70 p-5 shadow-2xl shadow-black/20">
      <div className="space-y-3">
        {apiRows.map(([method, color, status], index) => (
          <div
            key={method}
            className="grid grid-cols-[64px_1fr_48px] items-center gap-3 rounded-xl border border-slate-700/50 bg-slate-900 p-3"
          >
            <span className={`rounded-md px-2 py-1 text-center text-xs font-bold ${color}`}>
              {method}
            </span>
            <div
              className="h-3 rounded-full bg-slate-700"
              style={{ width: `${86 - index * 8}%` }}
            />
            <span className="text-right text-xs font-semibold text-slate-400">{status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectPreview({ type }) {
  return (
    <div className="bg-slate-900 p-5 lg:p-6">
      <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
        Preview
      </p>
      {type === "dashboard" ? <BrowserMockup /> : null}
      {type === "auth" ? <AuthMockup /> : null}
      {type === "api" ? <ApiMockup /> : null}
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="grid overflow-hidden rounded-2xl border border-slate-700/50 bg-slate-800/50 lg:grid-cols-2">
      <ProjectPreview type={project.mockup} />

      <div className="flex flex-col justify-center p-5 sm:p-7">
        <p className="text-sm font-medium text-slate-500">{project.number}</p>
        <h3 className="mt-3 font-heading text-[17px] font-medium leading-6 text-white">
          {project.title}
        </h3>
        <p className="mt-4 text-sm leading-7 text-slate-400">{project.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-slate-700/50 px-3 py-1 text-xs font-medium text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="my-6 h-px bg-slate-700/50" />

        <div className="space-y-3">
          {project.evaluate.map((item) => (
            <div key={item} className="flex gap-3 text-sm leading-6 text-slate-400">
              <EvaluateIcon />
              <p>
                <span className="font-semibold text-slate-200">Evaluate:</span> {item}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-blue-500 px-5 text-sm font-semibold text-white transition hover:bg-blue-400"
          >
            <ExternalIcon />
            Live demo
          </a>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-slate-700/70 px-5 text-sm font-semibold text-slate-200 transition hover:border-cyan-300/45 hover:text-white"
          >
            <CodeIcon />
            GitHub repo
          </a>
        </div>
      </div>
    </article>
  );
}

export default function FeaturedProjects({ projects = featuredProjects }) {
  return (
    <section id="projects" className="bg-slate-950 px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">
            Featured projects
          </p>
          <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
            Work you can clone, run, and judge yourself.
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-400 sm:text-lg">
            Each project targets a specific capability. Live demo and GitHub repo
            on every card - no screenshots-only work.
          </p>
        </div>

        <div className="mt-10 grid gap-5">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
