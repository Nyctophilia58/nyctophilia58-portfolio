import { useState } from "react";
import { ExternalLink, ArrowRight } from "lucide-react";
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
    title: "E-Commerce App",
    description:
      "A full-featured shopping app with product browsing, cart management, secure checkout, and order tracking built with Flutter and Firebase.",
    tech: ["Flutter", "Firebase", "Provider", "Stripe"],
    github: "https://github.com/ananna",
  },
  {
    title: "Weather Dashboard",
    description:
      "Real-time weather application with beautiful animations, location-based forecasts, and a 7-day forecast view using OpenWeather API.",
    tech: ["Flutter", "Dart", "REST API", "GetX"],
    github: "https://github.com/ananna",
  },
  {
    title: "Task Manager",
    description:
      "Productivity app with task categorization, reminders, progress tracking, and cloud sync powered by Firebase Firestore.",
    tech: ["Flutter", "Firebase", "BLoC", "Hive"],
    github: "https://github.com/ananna",
  },
  {
    title: "Chat Application",
    description:
      "Real-time messaging app with image sharing, typing indicators, read receipts, and push notifications.",
    tech: ["Flutter", "Firebase", "Riverpod", "FCM"],
    github: "https://github.com/ananna",
  },
  {
    title: "Fitness Tracker",
    description:
      "Health and fitness app with workout logging, step counting, calorie tracking, and visual progress charts.",
    tech: ["Flutter", "Dart", "SQLite", "Charts"],
    github: "https://github.com/ananna",
  },
  {
    title: "Recipe Finder",
    description:
      "Recipe discovery app with search, filtering by ingredients, bookmarks, and step-by-step cooking instructions.",
    tech: ["Flutter", "REST API", "Provider", "Figma"],
    github: "https://github.com/ananna",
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
        <div className="flex items-center gap-2 mb-3">
          <span className="text-primary text-sm font-medium">✦ Portfolio</span>
        </div>
        <h2
          className={`text-3xl sm:text-4xl font-bold mb-3 transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          Featured <span className="font-serif italic text-primary">Projects</span>
        </h2>
        <p className="text-muted-foreground mb-8 max-w-xl">
          A selection of projects showcasing my expertise in Flutter development and mobile architecture.
        </p>

        <div className="flex flex-wrap gap-2 mb-10">
          {["All", ...allTechs].map((tech) => (
            <button
              key={tech}
              onClick={() => setFilter(tech)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                filter === tech
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground border border-border"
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
              className={`group bg-card rounded-2xl p-6 border border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-500 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 80 + 100}ms` }}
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
              <p className="text-muted-foreground text-sm mb-5 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full bg-secondary text-muted-foreground text-xs font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-primary text-sm font-medium hover:gap-2 transition-all"
              >
                View Project <ArrowRight size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
