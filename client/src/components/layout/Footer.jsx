import { Link, useLocation } from "wouter";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { personalInfo, getAssetPath } from "@/lib/data";
import { BrandMark } from "@/components/layout/Navbar";

const FOOTER_LINKS = [
  { href: "#about", label: "About", path: "/about" },
  { href: "#architecture", label: "Architecture", path: "/#architecture" },
  { href: "#skills", label: "Skills", path: "/skills" },
  { href: "#experience", label: "Experience", path: "/experience" },
  { href: "#projects", label: "Projects", path: "/projects" },
  { href: "#education", label: "Education", path: "/about#education" },
  { href: "#contact", label: "Contact", path: "/contact" },
];

export default function Footer() {
  const [location, setLocation] = useLocation();
  const year = new Date().getFullYear();
  const resumeUrl = getAssetPath("Hemanth_Madu_Resume.pdf");

  const handleLogoClick = (e) => {
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    if (location === "/" || location === "") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleLinkClick = (e, item) => {
    e.preventDefault();
    const targetId = item.href.replace("#", "");
    if (location === "/" || location === "") {
      const el = document.getElementById(targetId);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top, behavior: "smooth" });
        return;
      }
    }
    if (item.path.includes("#")) {
      const [route, hash] = item.path.split("#");
      setLocation(route || "/");
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 72;
          window.scrollTo({ top, behavior: "smooth" });
        }
      }, 180);
      return;
    }
    setLocation(item.path);
  };

  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="page-container py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10">
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              onClick={handleLogoClick}
              aria-label="Hemanth Madu — Back to top"
              className="inline-flex items-center gap-2.5"
            >
              <BrandMark />
              <span className="font-heading font-medium text-base text-foreground">
                Hemanth Madu
              </span>
            </Link>
            <p className="text-sm text-foreground-secondary leading-relaxed max-w-sm">
              Embedded Systems Engineer building bare-metal STM32 firmware, FreeRTOS applications, and Linux kernel device drivers.
            </p>
            <p className="font-mono text-xs text-muted-foreground">
              {personalInfo.location}
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-sm font-medium text-foreground mb-4">Sections</p>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item)}
                    className="text-sm text-foreground-secondary hover:text-primary transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-sm font-medium text-foreground mb-4">Links</p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-foreground-secondary hover:text-foreground transition-colors"
                >
                  <Github className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-foreground-secondary hover:text-foreground transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex items-center gap-2 text-foreground-secondary hover:text-foreground transition-colors"
                >
                  <Mail className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                  <span>Email</span>
                </a>
              </li>
            </ul>
            <div className="pt-2">
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-primary hover:underline"
              >
                Download resume (PDF)
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>&copy; {year} Hemanth Madu</span>
          <span className="font-mono">Embedded Systems · Linux · Firmware</span>
        </div>
      </div>
    </footer>
  );
}
