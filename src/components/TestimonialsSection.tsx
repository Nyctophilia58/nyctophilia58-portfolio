import { useInView } from "@/hooks/useInView";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Ananna transformed our app idea into reality. The Flutter implementation was flawless and the UI exceeded all expectations.",
    name: "Sarah Chen",
    role: "Startup Founder",
  },
  {
    quote:
      "Working with Ananna was a smooth experience. Clean code, great communication, and delivered ahead of schedule.",
    name: "Ahmed Rahman",
    role: "Product Manager",
  },
  {
    quote:
      "The attention to detail in both code quality and UI design really sets Ananna apart. Highly recommended for any Flutter project.",
    name: "Emily Park",
    role: "Tech Lead at DevCorp",
  },
];

const TestimonialsSection = () => {
  const { ref, isInView } = useInView();

  return (
    <section id="testimonials" className="py-24 bg-secondary/50">
      <div className="section-container" ref={ref}>
        <div className="text-center mb-14">
          <span className="text-primary text-sm font-medium">✦ Testimonials</span>
          <h2
            className={`text-3xl sm:text-4xl font-bold mt-3 transition-all duration-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Client <span className="font-serif italic text-primary">Testimonials</span>
          </h2>
          <p className="text-muted-foreground mt-3 max-w-md mx-auto">
            Kind words from clients I've had the pleasure of working with.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`bg-card rounded-2xl p-6 border border-border transition-all duration-500 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 100 + 100}ms` }}
            >
              <Quote size={28} className="text-primary/30 mb-4" />
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {t.quote}
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-foreground font-semibold text-sm">{t.name}</p>
                  <p className="text-muted-foreground text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
