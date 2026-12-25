import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download, Sun, Moon } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { getAssetPath } from "@/lib/data";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "#about", label: "About", path: "/about" },
  { href: "#architecture", label: "Architecture", path: "/#architecture" },
  { href: "#skills", label: "Skills", path: "/skills" },
  { href: "#experience", label: "Experience", path: "/experience" },
  { href: "#projects", label: "Projects", path: "/projects" },
  { href: "#education", label: "Education", path: "/about#education" },
  { href: "#contact", label: "Contact", path: "/contact" },
];

export function BrandMark() {
  return (
    <span className="w-8 h-8 rounded-lg bg-[#151413] dark:bg-[#1c1b19] border border-primary/40 flex items-center justify-center shrink-0">
      <svg viewBox="0 0 64 64" className="w-5 h-5" fill="none" aria-hidden="true">
        <path d="M18 47V17h6.5v11.8h15V17H46v30h-6.5V34.6h-15V47H18z" fill="#efeae0" />
        <rect x="24.5" y="28.8" width="15" height="5.8" fill="#e08e45" />
      </svg>
    </span>
  );
}

export default function Navbar() {
  const [location, setLocation] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);

      if (location === "/" || location === "") {
        const sections = [
          "contact",
          "education",
          "projects",
          "experience",
          "skills",
          "architecture",
          "about",
          "hero",
        ];
        for (const id of sections) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= 140) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");
  const resumeUrl = getAssetPath("Hemanth_Madu_Resume.pdf");

  const handleLogoClick = (e) => {
    setMobileOpen(false);
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    if (location === "/" || location === "") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleNavClick = (item) => {
    setMobileOpen(false);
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
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 border-b",
          "transition-[background-color,border-color] duration-150 ease-smooth",
          scrolled
            ? "bg-background/95 backdrop-blur-md border-border"
            : "bg-background/85 backdrop-blur-sm border-border/60"
        )}
      >
        <div className="page-container">
          <div className="flex h-16 items-center justify-between gap-4">
            <Link
              href="/"
              aria-label="Hemanth Madu — Scroll to top"
              onClick={handleLogoClick}
              className="flex items-center gap-2.5 shrink-0 group"
            >
              <BrandMark />
              <span className="font-heading font-medium text-foreground text-base tracking-[-0.01em] whitespace-nowrap">
                Hemanth Madu
              </span>
            </Link>

            <nav
              className="hidden lg:flex items-center gap-1"
              aria-label="Main navigation"
            >
              {NAV_ITEMS.map((item) => {
                const targetId = item.href.replace("#", "");
                const isActive =
                  location === "/" || location === ""
                    ? activeSection === targetId
                    : item.path === location;

                return (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => handleNavClick(item)}
                    className={cn(
                      "relative px-3 py-1.5 text-sm whitespace-nowrap cursor-pointer rounded-md",
                      "transition-colors duration-150 ease-smooth",
                      isActive
                        ? "text-foreground font-medium"
                        : "text-foreground-secondary hover:text-foreground"
                    )}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-x-3 -bottom-px h-[2px] bg-primary rounded-sm"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={toggleTheme}
                className="btn-icon"
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4" strokeWidth={1.5} />
                ) : (
                  <Moon className="w-4 h-4" strokeWidth={1.5} />
                )}
              </button>

              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary h-9 px-3.5 text-xs"
              >
                <Download className="w-3.5 h-3.5" strokeWidth={1.5} />
                Resume
              </a>
            </div>

            <div className="flex lg:hidden items-center gap-1">
              <button
                type="button"
                onClick={toggleTheme}
                className="btn-icon"
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4" strokeWidth={1.5} />
                ) : (
                  <Moon className="w-4 h-4" strokeWidth={1.5} />
                )}
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                className="btn-icon"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? (
                  <X className="w-5 h-5" strokeWidth={1.5} />
                ) : (
                  <Menu className="w-5 h-5" strokeWidth={1.5} />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 h-full w-72 max-w-[85vw] z-50 lg:hidden bg-card border-l border-border p-6 flex flex-col justify-between"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-border mb-4">
                  <Link
                    href="/"
                    onClick={handleLogoClick}
                    className="flex items-center gap-2.5"
                  >
                    <BrandMark />
                    <span className="font-heading font-medium text-sm text-foreground">
                      Hemanth Madu
                    </span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    className="btn-icon"
                    aria-label="Close menu"
                  >
                    <X className="w-5 h-5" strokeWidth={1.5} />
                  </button>
                </div>

                <nav className="flex flex-col gap-1">
                  {NAV_ITEMS.map((item) => (
                    <button
                      key={item.href}
                      type="button"
                      onClick={() => handleNavClick(item)}
                      className="flex items-center justify-between h-10 px-3 rounded-lg text-sm text-left text-foreground-secondary hover:text-foreground hover:bg-surface transition-colors cursor-pointer"
                    >
                      <span>{item.label}</span>
                    </button>
                  ))}
                </nav>
              </div>

              <div className="pt-4 border-t border-border flex flex-col gap-2">
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full"
                >
                  <Download className="w-4 h-4" strokeWidth={1.5} />
                  Download resume
                </a>
                <button
                  type="button"
                  onClick={() => handleNavClick({ href: "#contact", path: "/contact" })}
                  className="btn-primary w-full"
                >
                  Get in touch
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="h-16" aria-hidden="true" />
    </>
  );
}
