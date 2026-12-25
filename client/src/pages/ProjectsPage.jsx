import { useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { personalInfo, projects } from "@/lib/data";
import ProjectCard from "@/components/embedded/ProjectCard";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Linux kernel", "RTOS firmware", "Bare-metal"];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const visibleProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-background min-h-screen">
      <div className="page-container section-padding space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="section-index">Projects</span>
            <h1 className="font-heading text-3xl sm:text-4xl font-medium text-foreground tracking-[-0.025em]">
              Selected projects
            </h1>
            <p className="section-desc">
              Linux device drivers, FreeRTOS multitasking firmware, and bare-metal STM32 register-level drivers.
            </p>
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

        <div className="surface-panel p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-medium text-foreground">More on GitHub</h2>
            <p className="text-sm text-foreground-secondary mt-0.5">
              Browse source repositories, Makefiles, and firmware experiments.
            </p>
          </div>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <Github className="w-4 h-4" strokeWidth={1.5} />
            github.com/hemu-madu
            <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </div>
  );
}
