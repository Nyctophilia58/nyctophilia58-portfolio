import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";

const footerLinks = {
  About: [
    { label: "About Me", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
  ],
  Resources: [
    { label: "Blog (Coming Soon)", href: "#" },
    { label: "Case Studies", href: "#projects" },
    { label: "Testimonials", href: "#testimonials" },
  ],
  Connect: [
    { label: "Contact", href: "#contact" },
    { label: "GitHub", href: "https://github.com/ananna" },
    { label: "LinkedIn", href: "https://linkedin.com/in/ananna" },
  ],
};

const socials = [
  { icon: GithubIcon, href: "https://github.com/ananna", label: "GitHub" },
  { icon: LinkedinIcon, href: "https://linkedin.com/in/ananna", label: "LinkedIn" },
  { icon: () => <Mail size={18} />, href: "mailto:ananna@email.com", label: "Email" },
];

const Footer = () => {
  return (
    <footer className="section-dark border-t border-white/10">
      <div className="section-container py-16">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <p className="text-white font-bold text-lg mb-3">
              <span className="text-primary">⟨</span>Ananna<span className="text-primary"> /⟩</span>
            </p>
            <p className="text-white/50 text-sm leading-relaxed mb-5">
              Building beautiful, performant mobile apps for startups and businesses.
            </p>
            <div className="flex items-center gap-4">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-white/40 hover:text-primary transition-colors"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold text-sm mb-4">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white/50 text-sm hover:text-primary transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Homiya Nowshin Ananna. All rights reserved.
          </p>
          <p className="text-white/40 text-xs">
            Designed & Built with ♥
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
