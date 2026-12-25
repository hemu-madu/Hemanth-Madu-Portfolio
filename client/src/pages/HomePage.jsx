import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import {
  certifications,
  education,
  experience,
  getAssetPath,
  leadership,
  personalInfo,
  projects,
  skillCategories,
} from "@/lib/data";
import ArchitectureExplorer from "@/components/embedded/ArchitectureExplorer";
import ProjectCard from "@/components/embedded/ProjectCard";
import ContactForm from "@/components/ContactForm";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Linux kernel", "RTOS firmware", "Bare-metal"];

export default function HomePage() {
  const { toast } = useToast();
  const resumeUrl = getAssetPath("Hemanth_Madu_Resume.pdf");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [copiedField, setCopiedField] = useState(null);

  const visibleProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const handleCopy = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      toast({ title: `${label} copied`, description: value });
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      toast({ title: label, description: value });
    }
  };

  return (
    <div className="bg-background">
      {/* ── HERO ──────────────────────────────────────────── */}
      <section id="hero" className="border-b border-border">
        <div className="page-container py-16 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Left column */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="md:col-span-7 space-y-6"
            >
              <div className="space-y-3">
                <p className="font-mono text-xs text-primary">
                  Open to Embedded Linux &amp; Firmware roles
                </p>
                <h1 className="font-heading text-4xl sm:text-5xl lg:text-[60px] font-medium text-foreground tracking-[-0.03em] leading-[1.05]">
                  Hemanth Madu
                </h1>
                <p className="text-lg sm:text-xl text-foreground-secondary font-normal">
                  {personalInfo.roleLine}
                </p>
              </div>

              <p className="text-base text-foreground-secondary leading-relaxed max-w-xl">
                {personalInfo.intro}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a href="#projects" className="btn-primary">
                  View projects
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </a>
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <Download className="w-4 h-4" strokeWidth={1.5} />
                  Download resume
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-4 border-t border-border text-sm text-foreground-secondary">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
                >
                  <Github className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                  <span>GitHub</span>
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
                >
                  <Mail className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                  <span>Contact</span>
                </a>
                <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                  <MapPin className="w-4 h-4" strokeWidth={1.5} />
                  <span>{personalInfo.location}</span>
                </span>
              </div>
            </motion.div>

            {/* Right column — quiet framed portrait */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="md:col-span-5 flex justify-center md:justify-end"
            >
              <figure className="w-full max-w-[300px] lg:max-w-[340px] surface-panel p-2">
                <div className="aspect-[4/4.4] w-full overflow-hidden rounded-lg bg-surface">
                  <img
                    src={getAssetPath("hemanth-profile.jpg")}
                    alt="Portrait of Hemanth Madu"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="px-2 py-3 flex items-center justify-between gap-2 text-xs font-mono text-muted-foreground">
                  <span>STM32 · LPC2148 · ESP32</span>
                  <span className="text-primary">Linux 6.x</span>
                </figcaption>
              </figure>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ─────────────────────────────────────────── */}
      <section id="about" className="section-padding border-b border-border">
        <div className="page-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-2">
                <span className="section-index">01</span>
                <h2 className="section-title">About</h2>
              </div>

              <div className="space-y-4 text-base text-foreground-secondary leading-relaxed">
                {personalInfo.aboutParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="surface-panel p-6">
                <h3 className="text-sm font-medium text-foreground pb-3 border-b border-border">
                  Summary
                </h3>
                <dl className="divide-y divide-border">
                  {personalInfo.quickFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3 text-sm"
                    >
                      <dt className="sm:col-span-4 text-muted-foreground">
                        {fact.label}
                      </dt>
                      <dd className="sm:col-span-8 text-foreground sm:text-right tabular-nums">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ARCHITECTURE ──────────────────────────────────── */}
      <section id="architecture" className="section-padding border-b border-border bg-surface/35">
        <div className="page-container space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="section-index">02</span>
              <h2 className="section-title">System architecture</h2>
            </div>
            <p className="section-desc md:text-right">
              Layer-by-layer diagrams from the Linux driver, FreeRTOS surveillance, and bare-metal STM32 projects.
            </p>
          </div>

          <ArchitectureExplorer />
        </div>
      </section>

      {/* ── SKILLS (Structured ledger) ────────────────────── */}
      <section id="skills" className="section-padding border-b border-border">
        <div className="page-container space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="section-index">03</span>
              <h2 className="section-title">Technical skills</h2>
            </div>
            <p className="section-desc md:text-right">
              Grouped by domain from my resume and project work.
            </p>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {skillCategories.map((category) => (
              <div
                key={category.id}
                className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start"
              >
                <div className="md:col-span-4 flex items-baseline justify-between md:justify-start gap-3">
                  <h3 className="text-sm font-medium text-foreground">
                    {category.label}
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {category.skills.length}
                  </span>
                </div>

                <div className="md:col-span-8 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span key={skill.name} className="meta-chip">
                      {skill.icon && (
                        <i
                          className={`${skill.icon} text-xs text-muted-foreground`}
                          aria-hidden="true"
                        />
                      )}
                      <span>{skill.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ────────────────────────────────────── */}
      <section id="experience" className="section-padding border-b border-border bg-surface/35">
        <div className="page-container space-y-10">
          <div className="space-y-2">
            <span className="section-index">04</span>
            <h2 className="section-title">Experience</h2>
          </div>

          <div className="divide-y divide-border">
            {experience.map((exp) => (
              <div
                key={exp.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-4 space-y-4">
                  {exp.logo && (
                    <div className="w-16 h-16 rounded-xl border border-border bg-card overflow-hidden">
                      <img
                        src={exp.logo}
                        alt={exp.logoAlt || exp.company}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    </div>
                  )}
                  <div className="space-y-1">
                    <h3 className="text-xl font-medium text-foreground">
                      {exp.company}
                    </h3>
                    <p className="text-sm text-primary font-medium">{exp.role}</p>
                    <p className="font-mono text-xs text-muted-foreground tabular-nums pt-1">
                      {exp.period}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {exp.location} · {exp.employmentType}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-8 space-y-5">
                  <p className="text-base text-foreground-secondary leading-relaxed">
                    {exp.summary}
                  </p>

                  <ul className="space-y-2.5">
                    {exp.responsibilities.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm text-foreground-secondary leading-relaxed"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {exp.tech.map((item) => (
                      <span key={item} className="meta-chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ──────────────────────────────────────── */}
      <section id="projects" className="section-padding border-b border-border">
        <div className="page-container space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="section-index">05</span>
              <h2 className="section-title">Projects</h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-border md:border-b-0"
            >
              {CATEGORIES.map((category) => {
                const count =
                  category === "All"
                    ? projects.length
                    : projects.filter((p) => p.category === category).length;
                const active = selectedCategory === category;

                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      "relative pb-2 text-sm cursor-pointer transition-colors whitespace-nowrap",
                      active
                        ? "text-foreground font-medium"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {category}{" "}
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                      {count}
                    </span>
                    {active && (
                      <span className="absolute inset-x-0 bottom-0 h-[2px] bg-primary" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border-t border-border">
            {visibleProjects.map((project, idx) => (
              <ProjectCard key={project.id} project={project} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* ── EDUCATION, LEADERSHIP & CERTIFICATIONS ────────── */}
      <section id="education" className="section-padding border-b border-border bg-surface/35">
        <div className="page-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Education */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="section-index">06</span>
                <h2 className="section-title">Education</h2>
              </div>

              <div className="divide-y divide-border border-y border-border">
                {education.map((edu) => (
                  <div key={edu.id} className="py-6 flex items-start gap-4">
                    {edu.logo && (
                      <div className="w-12 h-12 rounded-lg border border-border bg-white flex items-center justify-center shrink-0 overflow-hidden p-1">
                        <img
                          src={edu.logo}
                          alt={edu.logoAlt || edu.institution}
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      </div>
                    )}

                    <div className="flex-1 min-w-0 space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                        <h3 className="text-base font-medium text-foreground">
                          {edu.degree}
                        </h3>
                        <span className="font-mono text-xs text-primary tabular-nums shrink-0">
                          {edu.score}
                        </span>
                      </div>

                      <p className="text-sm text-foreground-secondary">
                        {edu.institution} · {edu.location}
                      </p>
                      <p className="font-mono text-xs text-muted-foreground tabular-nums">
                        {edu.period}
                      </p>

                      {edu.highlights.length > 0 && (
                        <ul className="space-y-1.5 pt-2">
                          {edu.highlights.map((item, idx) => (
                            <li
                              key={idx}
                              className="text-sm text-foreground-secondary leading-relaxed"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Leadership & Certifications */}
            <div className="lg:col-span-5 space-y-10">
              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="section-index">07</span>
                  <h2 className="section-title">Leadership</h2>
                </div>

                {leadership.map((item) => (
                  <div key={item.id} className="surface-panel p-6 space-y-4">
                    <div className="flex items-start gap-3.5">
                      {item.logo && (
                        <div className="w-12 h-12 rounded-lg border border-border bg-white flex items-center justify-center shrink-0 overflow-hidden p-1">
                          <img
                            src={item.logo}
                            alt={item.logoAlt || item.organization}
                            className="w-full h-full object-contain"
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                            }}
                          />
                        </div>
                      )}
                      <div>
                        <h3 className="text-base font-medium text-foreground">
                          {item.title}
                        </h3>
                        <p className="text-xs text-foreground-secondary mt-0.5">
                          {item.organization}
                        </p>
                        <p className="font-mono text-xs text-muted-foreground tabular-nums mt-0.5">
                          {item.period} · ID {item.membershipId}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm text-foreground-secondary leading-relaxed">
                      {item.summary}
                    </p>

                    <ul className="space-y-2 pt-3 border-t border-border">
                      {item.responsibilities.map((entry, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-foreground-secondary leading-relaxed"
                        >
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0" />
                          <span>{entry}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <h3 className="text-base font-medium text-foreground">
                  Certifications
                </h3>
                <ul className="divide-y divide-border border-y border-border">
                  {certifications.map((cert) => (
                    <li
                      key={cert.id}
                      className="py-3.5 flex items-baseline justify-between gap-4"
                    >
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {cert.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {cert.issuer}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-muted-foreground shrink-0">
                        {cert.topic}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ───────────────────────────────────────── */}
      <section id="contact" className="section-padding">
        <div className="page-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <span className="section-index">08</span>
                <h2 className="section-title">Contact</h2>
                <p className="section-desc">
                  Available for Embedded Software, Embedded Linux, Linux Device Driver, and Firmware Engineer opportunities.
                </p>
              </div>

              <dl className="divide-y divide-border border-y border-border">
                <div className="py-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <dt className="text-xs text-muted-foreground">Email</dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="text-sm font-medium text-foreground hover:text-primary transition-colors break-all"
                      >
                        {personalInfo.email}
                      </a>
                    </dd>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(personalInfo.email, "Email")}
                    className="btn-icon shrink-0"
                    aria-label="Copy email address"
                  >
                    {copiedField === "Email" ? (
                      <Check className="w-4 h-4 text-positive" strokeWidth={1.5} />
                    ) : (
                      <Copy className="w-4 h-4" strokeWidth={1.5} />
                    )}
                  </button>
                </div>

                <div className="py-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <dt className="text-xs text-muted-foreground">Phone</dt>
                    <dd className="mt-0.5">
                      <a
                        href={`tel:${personalInfo.phone.replace(/\s/g, "")}`}
                        className="text-sm font-medium text-foreground hover:text-primary transition-colors tabular-nums"
                      >
                        {personalInfo.phone}
                      </a>
                    </dd>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(personalInfo.phone, "Phone")}
                    className="btn-icon shrink-0"
                    aria-label="Copy phone number"
                  >
                    {copiedField === "Phone" ? (
                      <Check className="w-4 h-4 text-positive" strokeWidth={1.5} />
                    ) : (
                      <Copy className="w-4 h-4" strokeWidth={1.5} />
                    )}
                  </button>
                </div>

                <div className="py-4 flex items-center gap-3">
                  <div>
                    <dt className="text-xs text-muted-foreground">Location</dt>
                    <dd className="text-sm font-medium text-foreground mt-0.5">
                      {personalInfo.location}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="flex flex-wrap items-center gap-4 text-sm">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-foreground-secondary hover:text-foreground transition-colors"
                >
                  <Github className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-foreground-secondary hover:text-foreground transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
                </a>
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-primary hover:underline font-medium"
                >
                  <Download className="w-4 h-4" strokeWidth={1.5} />
                  <span>Resume (PDF)</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm idPrefix="home-contact" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
