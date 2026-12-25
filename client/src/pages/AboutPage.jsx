import { Download } from "lucide-react";
import {
  certifications,
  education,
  getAssetPath,
  leadership,
  personalInfo,
} from "@/lib/data";

export default function AboutPage() {
  const resumeUrl = getAssetPath("Hemanth_Madu_Resume.pdf");

  return (
    <div className="bg-background min-h-screen">
      <div className="page-container section-padding space-y-16">
        {/* Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <span className="section-index">About</span>
              <h1 className="font-heading text-3xl sm:text-4xl font-medium text-foreground tracking-[-0.025em]">
                {personalInfo.name}
              </h1>
              <p className="text-base text-primary font-medium">
                {personalInfo.roleLine}
              </p>
            </div>

            <div className="space-y-4 text-base text-foreground-secondary leading-relaxed">
              {personalInfo.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="pt-2">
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

          <div className="lg:col-span-5 space-y-6">
            <figure className="surface-panel p-2 max-w-[320px]">
              <div className="aspect-[4/4.4] w-full overflow-hidden rounded-lg bg-surface">
                <img
                  src={getAssetPath("hemanth-profile.jpg")}
                  alt="Portrait of Hemanth Madu"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </figure>

            <div className="surface-panel p-6">
              <h2 className="text-sm font-medium text-foreground pb-3 border-b border-border">
                Summary
              </h2>
              <dl className="divide-y divide-border">
                {personalInfo.quickFacts.map((fact) => (
                  <div key={fact.label} className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3 text-sm">
                    <dt className="sm:col-span-4 text-muted-foreground">{fact.label}</dt>
                    <dd className="sm:col-span-8 text-foreground sm:text-right tabular-nums">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Education & Leadership */}
        <div
          id="education"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-12 border-t border-border items-start"
        >
          <div className="lg:col-span-7 space-y-6">
            <h2 className="section-title">Education</h2>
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
                          <li key={idx} className="text-sm text-foreground-secondary leading-relaxed">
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

          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-6">
              <h2 className="section-title">Leadership</h2>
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
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-foreground-secondary leading-relaxed">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0" />
                        <span>{entry}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <h3 className="text-base font-medium text-foreground">Certifications</h3>
              <ul className="divide-y divide-border border-y border-border">
                {certifications.map((cert) => (
                  <li key={cert.id} className="py-3.5 flex items-baseline justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-foreground">{cert.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{cert.issuer}</p>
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
    </div>
  );
}
