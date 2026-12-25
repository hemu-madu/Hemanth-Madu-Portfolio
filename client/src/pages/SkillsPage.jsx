import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { skillCategories } from "@/lib/data";

export default function SkillsPage() {
  return (
    <div className="bg-background min-h-screen">
      <div className="page-container section-padding space-y-12">
        <div className="space-y-2">
          <span className="section-index">Skills</span>
          <h1 className="font-heading text-3xl sm:text-4xl font-medium text-foreground tracking-[-0.025em]">
            Technical skills
          </h1>
          <p className="section-desc">
            Tools, platforms, languages, and debugging workflows grouped by domain.
          </p>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {skillCategories.map((category) => (
            <div
              key={category.id}
              className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start"
            >
              <div className="md:col-span-4 flex items-baseline gap-3">
                <h2 className="text-sm font-medium text-foreground">
                  {category.label}
                </h2>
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

        <div className="surface-panel p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-medium text-foreground">See these in practice</h2>
            <p className="text-sm text-foreground-secondary mt-0.5">
              Read through the Linux kernel driver, FreeRTOS, and bare-metal STM32 projects.
            </p>
          </div>
          <Link href="/projects" className="btn-primary">
            View projects
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </div>
  );
}
