import { inProgressProjects } from "@/data/inProgressProjects";

const statusStyles = {
  amber: "bg-amber-400 ring-amber-400/30",
  blue: "bg-blue-400 ring-blue-400/30",
  slate: "bg-slate-400 ring-slate-400/30",
};

function ProjectIcon({ type }) {
  const commonProps = {
    width: 20,
    height: 20,
    viewBox: "0 0 20 20",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    className: "text-teal-400",
    "aria-hidden": "true",
  };

  if (type === "edit") {
    return (
      <svg {...commonProps}>
        <path
          d="M4 14.8L4.7 11.5L12.6 3.6C13.3 2.9 14.4 2.9 15.1 3.6L16.4 4.9C17.1 5.6 17.1 6.7 16.4 7.4L8.5 15.3L5.2 16L4 14.8Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11.5 4.8L15.2 8.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === "briefcase") {
    return (
      <svg {...commonProps}>
        <path
          d="M7 6V4.8C7 3.8 7.8 3 8.8 3H11.2C12.2 3 13 3.8 13 4.8V6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M4.5 6H15.5C16.3 6 17 6.7 17 7.5V14.5C17 15.3 16.3 16 15.5 16H4.5C3.7 16 3 15.3 3 14.5V7.5C3 6.7 3.7 6 4.5 6Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M3 9.5H17M8.5 10.5H11.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg {...commonProps}>
      <path
        d="M4 4H8V8H4V4ZM12 4H16V8H12V4ZM4 12H8V16H4V12ZM12 12H16V16H12V12Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StatusBadge({ status, color }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-slate-800 px-2 py-1 text-xs font-medium text-slate-300">
      <span className={`size-2 rounded-full ring-4 animate-pulse ${statusStyles[color]}`} />
      {status}
    </span>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="flex min-h-[380px] flex-col rounded-2xl border border-slate-700/40 bg-slate-900 p-5 transition hover:border-slate-600">
      <div className="flex items-start justify-between gap-4">
        <span className="grid size-10 place-items-center rounded-xl bg-slate-800">
          <ProjectIcon type={project.icon} />
        </span>
        <StatusBadge status={project.status} color={project.statusColor} />
      </div>

      <h3 className="mt-6 font-heading text-[17px] font-medium leading-6 text-white">
        {project.title}
      </h3>
      <p className="mt-4 text-sm leading-7 text-slate-400">{project.description}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-slate-700/50 px-3 py-1 text-xs font-medium text-slate-300"
          >
            {tech}
          </span>
        ))}
      </div>

      <p className="mt-auto border-t border-slate-700/40 pt-5 text-sm italic leading-6 text-slate-500">
        {project.proof}
      </p>
    </article>
  );
}

export default function InProgressProjects({ projects = inProgressProjects }) {
  return (
    <section className="bg-slate-950 px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">
            What I&apos;m building next
          </p>
          <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
            Builds that show where my product thinking is going.
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-400 sm:text-lg">
            Three projects in active development. Each one is a real tool I&apos;d
            actually use - not a tutorial clone.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-7 text-slate-500">
          These aren&apos;t for the portfolio. They&apos;re tools I&apos;m building
          because I needed them - and shipping them is how I learn fastest.
        </p>
      </div>
    </section>
  );
}
