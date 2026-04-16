import { useInView } from "@/hooks/useInView";

const AboutSection = () => {
  const { ref, isInView } = useInView();

  return (
    <section id="about" className="py-24">
      <div className="section-container" ref={ref}>
        <h2
          className={`text-3xl font-bold mb-2 transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-primary">About Me </span>
        </h2>
        <div className="w-16 h-0.5 bg-primary/40 mb-10" />

        <div
          className={`grid md:grid-cols-3 gap-10 transition-all duration-700 delay-200 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="md:col-span-2 space-y-4 text-muted-foreground leading-relaxed">
            <p>
              I'm a passionate Flutter developer with a strong foundation in mobile app development
              and a keen eye for UI/UX design. I specialize in building cross-platform applications
              that are not only functional but also visually stunning.
            </p>
            <p>
              My journey in software development started with a curiosity for how apps work, and
              it has grown into a deep expertise in the Flutter ecosystem, including Dart, state
              management solutions, and REST API integration.
            </p>
            <p>
              When I'm not coding, I enjoy exploring new design trends, contributing to open-source
              projects, and continuously learning new technologies to stay at the forefront of
              mobile development.
            </p>
          </div>

          <div className="glass rounded-2xl p-6 glow-box">
            <h3 className="text-foreground font-semibold mb-4">Quick Facts</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {[
                "🎓 CS Graduate",
                "📱 Flutter & Dart Expert",
                "🎨 UI/UX Enthusiast",
                "🔥 Firebase & REST APIs",
                "🌍 Open Source Contributor",
                "📍 Based in Dhaka, Bangladesh",
              ].map((fact) => (
                <li key={fact} className="flex items-center gap-2">
                  {fact}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
