import { Download } from "lucide-react";
import { experience, getAssetPath } from "@/lib/data";

export default function ExperiencePage() {
  const resumeUrl = getAssetPath("Hemanth_Madu_Resume.pdf");

  return (
    <div className="bg-background min-h-screen">
      <div className="page-container section-padding space-y-12">
        <div className="space-y-2">
          <span className="section-index">Experience</span>
          <h1 className="font-heading text-3xl sm:text-4xl font-medium text-foreground tracking-[-0.025em]">
            Work experience
          </h1>
          <p className="section-desc">
            Hands-on firmware, peripheral driver, and RTOS engineering work.
          </p>
        </div>

        <div className="divide-y divide-border border-t border-border pt-8">
          {experience.map((exp) => (
            <div key={exp.id} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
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
                  <h2 className="text-xl font-medium text-foreground">{exp.company}</h2>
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
                    <li key={idx} className="flex items-start gap-3 text-sm text-foreground-secondary leading-relaxed">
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

        <div className="surface-panel p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-medium text-foreground">Full resume</h2>
            <p className="text-sm text-foreground-secondary mt-0.5">
              Download the complete PDF with experience, projects, and education.
            </p>
          </div>
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <Download className="w-4 h-4" strokeWidth={1.5} />
            Download resume
          </a>
        </div>
      </div>
    </div>
  );
}
