import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "./icons";
import { useInView } from "@/hooks/useInView";

interface Project {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
}

const projects: Project[] = [
  {
    title: "TaskForge – Full Stack Task Management Platform",
    description:
      "A full-stack task management system with Flutter frontend, FastAPI backend, and PostgreSQL database. Features role-based access (Buyer, Developer, Admin), secure JWT authentication, real-time updates using Riverpod, file handling, and an admin analytics dashboard with data visualization.",
    tech: ["Flutter", "FastAPI", "PostgreSQL", "Riverpod", "JWT"],
    github: "https://github.com/Nyctophilia58/TaskForge",
    featured: true,
  },
  {
    title: "Bangla Unit & Currency Converter",
    description:
      "A bilingual (Bangla/English) mobile app published on Google Play featuring real-time currency conversion via REST APIs, offline caching, and AdMob monetization with a modular architecture.",
    tech: ["Flutter", "REST API", "Caching", "AdMob"],
    github: "https://github.com/Nyctophilia58/bangla_unit_currency_converter",
    featured: true,
  },
  {
    title: "Snadders – Multiplayer Game",
    description:
      "A polished snakes and ladders game with local and online multiplayer modes, custom animations, and a responsive game board with smooth UX and integrated analytics.",
    tech: ["Flutter", "Animations", "Game Logic", "UI/UX"],
    github: "https://github.com/Nyctophilia58/snadders",
  },
  {
    title: "Chat Application",
    description:
      "Real-time messaging app with image sharing, typing indicators, read receipts, and push notifications using Firebase backend services.",
    tech: ["Flutter", "Firebase", "FCM", "Real-time"],
    github: "https://github.com/Nyctophilia58/chat_app",
  },
  {
    title: "E-Commerce App",
    description:
      "Modern shopping application with product browsing, cart system, and clean UI focused on responsive design and smooth user experience.",
    tech: ["Flutter", "State Management", "UI/UX"],
    github: "https://github.com/Nyctophilia58/Ecommerce_App",
  },
  {
    title: "Expense Tracker",
    description:
      "Personal finance app for tracking expenses, visualizing spending patterns, and managing budgets with a clean and intuitive interface.",
    tech: ["Flutter", "Charts", "Local Storage"],
    github: "https://github.com/Nyctophilia58/expense_tracker",
  },
];

const allTechs = Array.from(new Set(projects.flatMap((p) => p.tech))).sort();

const ProjectsSection = () => {
  const [filter, setFilter] = useState<string>("All");
  const { ref, isInView } = useInView();

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((p) => p.tech.includes(filter));

  return (
    <section id="projects" className="py-24">
      <div className="section-container" ref={ref}>
        <h2
          className={`text-3xl font-bold mb-2 transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-primary">Projects</span>
        </h2>
        <div className="w-16 h-0.5 bg-primary/40 mb-8" />

        <div className="flex flex-wrap gap-2 mb-10">
          {["All", ...allTechs].map((tech) => (
            <button
              key={tech}
              onClick={() => setFilter(tech)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                filter === tech
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-primary/20"
              }`}
            >
              {tech}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <div
              key={project.title}
              className={`glass rounded-2xl p-6 group hover:glow-box hover:-translate-y-1 transition-all duration-500 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 100 + 200}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-foreground font-semibold text-lg group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <div className="flex gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label={`${project.title} GitHub`}
                    >
                      <GithubIcon size={18} />
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label={`${project.title} live demo`}
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
              </div>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs text-primary/80 font-mono"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
