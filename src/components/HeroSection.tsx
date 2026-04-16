import { Mail, ChevronDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import profileImg from "@/assets/profile.jpg";

const socials = [
  { icon: GithubIcon, href: "https://github.com/ananna", label: "GitHub" },
  { icon: LinkedinIcon, href: "https://linkedin.com/in/ananna", label: "LinkedIn" },
  { icon: () => <Mail size={22} />, href: "mailto:ananna@email.com", label: "Email" },
];

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden">
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="section-container relative z-10">
        <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16">
          <div className="max-w-2xl flex-1">
          <p className="text-primary font-medium mb-4 animate-fade-in-up">
            Hi, my name is
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-3 animate-fade-in-up [animation-delay:0.1s] opacity-0">
            Homiya Nowshin Ananna
          </h1>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-muted-foreground mb-6 animate-fade-in-up [animation-delay:0.2s] opacity-0">
            Flutter Developer & UI/UX Enthusiast
          </h2>
          <p className="text-muted-foreground max-w-lg mb-8 leading-relaxed animate-fade-in-up [animation-delay:0.3s] opacity-0">
            I build beautiful, performant cross-platform mobile applications with Flutter.
            Passionate about clean code, pixel-perfect UI, and delivering exceptional user experiences.
          </p>

          <div className="flex items-center gap-6 animate-fade-in-up [animation-delay:0.4s] opacity-0">
            <a
              href="#projects"
              className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5"
            >
              View My Work
            </a>
            <div className="flex items-center gap-4">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-muted-foreground hover:text-primary hover:-translate-y-1 transition-all duration-200"
                >
                  <Icon size={22} />
                </a>
              ))}
          </div>

          {/* Profile Photo */}
          <div className="flex-shrink-0 animate-fade-in [animation-delay:0.3s] opacity-0">
            <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-2 border-primary/30 glow-box">
              <img
                src={profileImg}
                alt="Homiya Nowshin Ananna"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown size={28} />
      </a>
    </section>
  );
};

export default HeroSection;
