import { useInView } from "@/hooks/useInView";
import { Smartphone, Layers, Server, Wrench, Palette, Code2 } from "lucide-react";

const skillCategories = [
  {
    icon: Smartphone,
    title: "Mobile Development",
    description: "Native-quality cross-platform apps with Flutter and Dart for iOS and Android.",
    skills: ["Flutter", "Dart", "Android SDK", "iOS"],
  },
  {
    icon: Layers,
    title: "State Management",
    description: "Scalable and maintainable state solutions for complex app architectures.",
    skills: ["Provider", "Riverpod", "GetX", "BLoC"],
  },
  {
    icon: Server,
    title: "Backend & APIs",
    description: "Seamless integration with cloud services, databases, and third-party APIs.",
    skills: ["Firebase", "REST APIs", "GraphQL", "Node.js"],
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Pixel-perfect interfaces with smooth animations and intuitive user experiences.",
    skills: ["Figma", "Material Design", "Custom Widgets", "Animations"],
  },
  {
    icon: Code2,
    title: "Clean Architecture",
    description: "Well-structured, testable codebases following best practices and design patterns.",
    skills: ["MVVM", "Clean Arch", "SOLID", "Testing"],
  },
  {
    icon: Wrench,
    title: "DevOps & Tools",
    description: "Efficient development workflows with modern tooling and CI/CD pipelines.",
    skills: ["Git", "CI/CD", "VS Code", "App Store"],
  },
];

const SkillsSection = () => {
  const { ref, isInView } = useInView();

  return (
    <section id="skills" className="py-24 bg-secondary/50">
      <div className="section-container" ref={ref}>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-primary text-sm font-medium">✦ Services</span>
        </div>
        <h2
          className={`text-3xl sm:text-4xl font-bold mb-3 transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          Skills <span className="font-serif italic text-primary">Offered</span>
        </h2>
        <p className="text-muted-foreground mb-12 max-w-xl">
          Comprehensive development skills tailored to build your perfect mobile application.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <div
              key={cat.title}
              className={`group bg-card rounded-2xl p-6 border border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-500 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 80 + 100}ms` }}
            >
              <div className="w-12 h-12 rounded-2xl bg-primary/10 group-hover:bg-primary flex items-center justify-center mb-5 transition-colors duration-300">
                <cat.icon size={22} className="text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="text-foreground font-semibold text-lg mb-2">
                {cat.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                {cat.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-full bg-secondary text-muted-foreground text-xs font-medium"
                  >
                    {skill}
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

export default SkillsSection;
