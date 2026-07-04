// Simulated data source (e.g. stand-in for a CMS or database call).
export const projects = [
  {
    id: "shift-scheduler",
    title: "Shift Scheduler",
    description:
      "A full-stack scheduling app that lets managers build weekly shift rosters and lets staff swap shifts with approval workflows.",
    longDescription:
      "Built to replace a spreadsheet-based rota. Managers create shift templates, staff request swaps, and approvals are tracked with a full audit log. The backend is a Node/Express API backed by PostgreSQL, and the frontend is a React SPA with optimistic UI updates.",
    image: "/images/project-scheduler.svg",
    tags: ["Next.js", "PostgreSQL", "Node.js"],
    role: "Full-stack developer",
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/example/shift-scheduler",
  },
  {
    id: "notification-hub",
    title: "Notification Hub",
    description:
      "A centralized service for sending email, SMS, and push notifications across multiple products from one dashboard.",
    longDescription:
      "Notification Hub exposes a single API that fans out to email, SMS, and push providers, with retry logic and delivery tracking. It includes a dashboard for viewing delivery status and managing templates.",
    image: "/images/project-notifications.svg",
    tags: ["React", "Express", "Redis"],
    role: "Backend developer",
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/example/notification-hub",
  },
  {
    id: "portfolio-cms",
    title: "Portfolio CMS",
    description:
      "A lightweight headless CMS for freelancers to manage their portfolio content without touching code.",
    longDescription:
      "A minimal headless CMS purpose-built for portfolio sites: projects, skills, and testimonials are all editable through a simple admin UI and served via a JSON API consumed by a Next.js frontend.",
    image: "/images/project-cms.svg",
    tags: ["Next.js", "MongoDB", "Tailwind"],
    role: "Solo developer",
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/example/portfolio-cms",
  },
];

export function getAllProjects() {
  return projects;
}

export function getProjectById(id) {
  return projects.find((project) => project.id === id);
}
