import { Mail, Heart } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";

const socials = [
  { icon: GithubIcon, href: "https://github.com/Nyctophilia58", label: "GitHub" },
  { icon: LinkedinIcon, href: "https://www.linkedin.com/in/homiya-nowshin-b29440398/", label: "LinkedIn" },
  { icon: () => <Mail size={20} />, href: "mailto:nowtechdev@gmail.com", label: "Email" },
];

const Footer = () => {
  return (
    <footer className="py-10 border-t border-border">
      <div className="section-container flex flex-col items-center gap-4">
        <div className="flex items-center gap-6">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-muted-foreground hover:text-primary hover:-translate-y-1 transition-all duration-200"
            >
              <Icon size={20} />
            </a>
          ))}
        </div>
        <p className="text-muted-foreground text-sm flex items-center gap-1">
          Built with <Heart size={14} className="text-primary" /> by Homiya Nowshin Ananna
        </p>
      </div>
    </footer>
  );
};

export default Footer;
