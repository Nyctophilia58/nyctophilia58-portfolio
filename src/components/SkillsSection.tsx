import { useInView } from "@/hooks/useInView";

const skillCategories = [
  {
    title: "Mobile Development",
    skills: ["Flutter", "Dart", "Android SDK", "iOS Development"],
  },
  {
    title: "State Management",
    skills: ["Provider", "Riverpod", "GetX", "BLoC"],
  },
  {
    title: "Backend & APIs",
    skills: ["Firebase", "REST APIs", "GraphQL", "Node.js"],
  },
  {
    title: "Tools & Others",
    skills: ["Git", "Figma", "VS Code", "CI/CD"],
  },
];

const SkillsSection = () => {
  const { ref, isInView } = useInView();

  return (
    <section id="skills" className="py-24">
      <div className="section-container" ref={ref}>
        <h2
          className={`text-3xl font-bold mb-2 transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-primary">02.</span> Skills & Technologies
        </h2>
        <div className="w-16 h-0.5 bg-primary/40 mb-10" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((cat, i) => (
            <div
              key={cat.title}
              className={`glass rounded-2xl p-6 hover:glow-box hover:-translate-y-1 transition-all duration-500 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 100 + 200}ms` }}
            >
              <h3 className="text-foreground font-semibold mb-4 text-sm uppercase tracking-wider">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg bg-secondary text-secondary-foreground text-xs font-medium hover:bg-primary hover:text-primary-foreground transition-colors duration-200 cursor-default"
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
