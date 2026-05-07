export const featuredProjects = [
  {
    number: "Project 01",
    title: "SaaS Analytics Dashboard",
    mockup: "dashboard",
    description:
      "Built to demonstrate a complete SaaS product flow - login through dashboard through data display - using the stack most product teams are hiring for. Deployed on Vercel.",
    techStack: ["Next.js", "React", "Tailwind CSS", "MongoDB", "Auth", "Charts"],
    evaluate: [
      "Component structure and how state flows to the UI",
      "Responsive behavior at every breakpoint",
      "Auth state handling and protected routes",
    ],
    liveUrl: "https://example.com/saas-analytics-dashboard",
    repoUrl: "https://github.com/asadchowdhury/saas-analytics-dashboard",
  },
  {
    number: "Project 02",
    title: "Full Stack Auth + CRUD App",
    mockup: "auth",
    description:
      "End-to-end user auth with registration, login, protected routes, and a full CRUD interface backed by MongoDB. Frontend and backend connected - no placeholder data.",
    techStack: ["Next.js", "Node.js", "Express", "MongoDB", "REST API", "JWT Auth"],
    evaluate: [
      "How auth state persists across page refreshes",
      "API structure and how routes are organized",
      "MongoDB schema decisions and data structure",
    ],
    liveUrl: "https://example.com/full-stack-auth-crud",
    repoUrl: "https://github.com/asadchowdhury/full-stack-auth-crud",
  },
  {
    number: "Project 03",
    title: "REST API + React Consumer",
    mockup: "api",
    description:
      "A purpose-built REST API with full CRUD endpoints, tested in Postman, consumed by a React frontend. Shows both sides: how the API is structured and how the UI handles real responses.",
    techStack: ["React", "Node.js", "Express", "Postman", "MongoDB", "Vercel"],
    evaluate: [
      "Endpoint naming, response shape, and error handling",
      "How loading and error states are shown in the UI",
      "Postman collection - all routes documented and tested",
    ],
    liveUrl: "https://example.com/rest-api-react-consumer",
    repoUrl: "https://github.com/asadchowdhury/rest-api-react-consumer",
  },
];
