import { useInView } from "@/hooks/useInView";
import { GraduationCap, MapPin, Briefcase } from "lucide-react";

const AboutSection = () => {
  const { ref, isInView } = useInView();

  return (
    <section id="about" className="py-24">
      <div className="section-container" ref={ref}>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-primary text-sm font-medium">✦ About Me</span>
        </div>
        <h2
          className={`text-3xl sm:text-4xl font-bold mb-4 transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          Homiya Nowshin <span className="font-serif italic text-primary">Ananna</span>
        </h2>

        <div
          className={`grid md:grid-cols-5 gap-10 mt-10 transition-all duration-700 delay-200 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="md:col-span-3 space-y-4 text-muted-foreground leading-relaxed">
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
            <a
              href="#contact"
              className="inline-flex items-center gap-2 mt-4 px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-all"
            >
              Get in Touch
            </a>
          </div>

          <div className="md:col-span-2 space-y-4">
            {[
              { icon: GraduationCap, label: "Education", value: "CS Graduate" },
              { icon: MapPin, label: "Location", value: "Bangladesh" },
              { icon: Briefcase, label: "Focus", value: "Flutter & Mobile" },
            ].map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-center gap-4 p-4 rounded-2xl bg-secondary border border-border"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Icon size={20} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{label}</p>
                  <p className="text-foreground font-semibold text-sm">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
