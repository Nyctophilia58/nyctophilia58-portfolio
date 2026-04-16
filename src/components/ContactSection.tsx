import { ArrowRight } from "lucide-react";
import { useInView } from "@/hooks/useInView";

const ContactSection = () => {
  const { ref, isInView } = useInView();

  return (
    <section id="contact" className="py-24">
      <div className="section-container" ref={ref}>
        <div
          className={`section-dark rounded-3xl p-10 sm:p-16 text-center relative overflow-hidden transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Background glow */}
          <div className="absolute top-0 right-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-48 h-48 bg-primary/5 rounded-full blur-3xl" />

          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
              Ready to Build Your Next{" "}
              <span className="font-serif italic text-primary">App?</span>
            </h2>
            <p className="text-white/60 max-w-lg mx-auto mb-8 text-lg">
              Let's collaborate to create something amazing. Whether it's a new project
              or an existing app that needs a refresh, I'm here to help.
            </p>
            <a
              href="mailto:ananna@email.com"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/25"
            >
              Contact Me Now
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
