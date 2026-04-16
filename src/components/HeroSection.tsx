import { ArrowRight, Star } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";

const HeroSection = () => {
  return (
    <section className="section-dark relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/3 rounded-full blur-3xl" />

      <div className="section-container relative z-10 pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="max-w-3xl">
          <p className="text-primary font-medium mb-6 animate-fade-in-up text-sm tracking-wide uppercase">
            Flutter Developer & UI/UX Enthusiast
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight animate-fade-in-up [animation-delay:0.1s] opacity-0">
            <span className="text-white">Building </span>
            <span className="font-serif italic text-primary">beautiful</span>
            <span className="text-white"> apps you can count on</span>
          </h1>
          <p className="text-white/60 max-w-xl mb-8 text-lg leading-relaxed animate-fade-in-up [animation-delay:0.2s] opacity-0">
            Helping startups and businesses build performant, pixel-perfect
            cross-platform mobile applications with Flutter and clean architecture.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-12 animate-fade-in-up [animation-delay:0.3s] opacity-0">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/25"
            >
              View My Work
              <ArrowRight size={18} />
            </a>
            <a
              href="/cv.pdf"
              download
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/20 text-white font-medium hover:bg-white/10 transition-all duration-300"
            >
              Download CV
            </a>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center gap-8 animate-fade-in-up [animation-delay:0.4s] opacity-0">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-primary text-primary" />
                ))}
              </div>
              <span className="text-white/60 text-sm">5+ Projects Delivered</span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/ananna"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-primary transition-colors"
                aria-label="GitHub"
              >
                <GithubIcon size={20} />
              </a>
              <a
                href="https://linkedin.com/in/ananna"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom info bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-wrap gap-8 animate-fade-in-up [animation-delay:0.5s] opacity-0">
          <div>
            <p className="text-white font-semibold">Homiya Nowshin Ananna</p>
            <p className="text-white/50 text-sm">CS Graduate · Flutter Developer</p>
          </div>
          <div className="flex items-center gap-2 text-white/50 text-sm">
            <span className="w-2 h-2 rounded-full bg-primary" />
            Based in Bangladesh
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
