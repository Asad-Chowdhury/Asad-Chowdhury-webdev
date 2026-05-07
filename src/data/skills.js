import {
  Braces,
  Cloud,
  Code2,
  Database,
  GitBranch,
  LayoutDashboard,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import {
  SiCss,
  SiFirebase,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiVercel,
} from "react-icons/si";

export const techLogos = [
  { name: "HTML", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS", icon: SiCss, color: "#1572B6" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#F8FAFC" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
  { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "GitHub", icon: SiGithub, color: "#F8FAFC" },
  { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
  { name: "Vercel", icon: SiVercel, color: "#F8FAFC" },
];

export const skillGroups = [
  {
    title: "Frontend Engineering",
    icon: LayoutDashboard,
    summary:
      "Build responsive interfaces with reusable React components, clear state flow, and polished interaction details.",
    skills: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript", "React", "Next.js App Router"],
  },
  {
    title: "Full Stack Foundations",
    icon: Server,
    summary:
      "Create practical app workflows with REST APIs, authentication, CRUD logic, and MongoDB-backed data models.",
    skills: ["Node.js", "Express.js", "MongoDB", "REST APIs", "Auth", "CRUD"],
  },
  {
    title: "Delivery Workflow",
    icon: GitBranch,
    summary:
      "Use the tools hiring teams expect: Git branches, GitHub repos, Postman testing, Firebase, npm, and Vercel deploys.",
    skills: ["Git", "GitHub", "Vercel", "Firebase", "Postman", "npm"],
  },
];

export const hireSignals = [
  {
    title: "Matches the stack you are hiring for",
    icon: Sparkles,
    text: "React, Next.js, JavaScript, Tailwind CSS, Node.js, Express.js, MongoDB, REST APIs, Git, GitHub, Firebase, and Vercel.",
  },
  {
    title: "Can build product UI, not only landing pages",
    icon: Code2,
    text: "Comfortable with dashboards, forms, auth screens, filters, pricing sections, data cards, and responsive SaaS layouts.",
  },
  {
    title: "Understands full stack workflows",
    icon: Database,
    text: "Knows how frontend state connects with APIs, authentication, CRUD operations, database records, and deployed app behavior.",
  },
  {
    title: "Provides project evidence you can inspect",
    icon: Braces,
    text: "Projects are structured to show UI quality, component thinking, API integration, responsive behavior, and deployment readiness.",
  },
  {
    title: "Ready for team contribution",
    icon: ShieldCheck,
    text: "Focused on readable code, maintainable components, practical naming, basic accessibility, and learning quickly from reviews.",
  },
  {
    title: "Built for SaaS company expectations",
    icon: Terminal,
    text: "The portfolio emphasizes product screens, customer-facing flows, admin tools, performance, and repeatable engineering habits.",
  },
  {
    title: "Can take work from local to live",
    icon: Cloud,
    text: "Familiar with npm workflows, GitHub repositories, environment setup, Vercel deployment, and review-ready project demos.",
  },
];
