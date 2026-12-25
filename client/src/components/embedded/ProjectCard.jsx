import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronUp, Github, Layers, X } from "lucide-react";

export default function ProjectCard({ project, index = 0 }) {
  const [expanded, setExpanded] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen]);

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.32, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
        className="py-8 border-t border-border first:border-t-0 first:pt-0 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8"
      >
        {/* Left meta column */}
        <div className="lg:col-span-3 space-y-2">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-primary tabular-nums">
              {project.index}
            </span>
            <span className="text-xs text-muted-foreground">{project.category}</span>
          </div>
          <p className="font-mono text-xs text-foreground-secondary">
            {project.platform}
          </p>
        </div>

        {/* Main content column */}
        <div className="lg:col-span-9 space-y-5">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-medium text-foreground tracking-[-0.015em]">
              {project.title}
            </h3>
            <p className="text-sm sm:text-base text-foreground-secondary leading-relaxed max-w-3xl">
              {project.summary}
            </p>
          </div>

          <div className="space-y-2">
            <ul className="space-y-2">
              {(expanded ? project.highlights : project.highlights.slice(0, 3)).map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm text-foreground-secondary leading-relaxed"
                >
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {project.highlights.length > 3 && (
              <button
                type="button"
                onClick={() => setExpanded(!expanded)}
                className="inline-flex items-center gap-1.5 pt-1 text-xs font-medium text-primary hover:underline cursor-pointer"
              >
                {expanded ? (
                  <>
                    <ChevronUp className="w-3.5 h-3.5" strokeWidth={1.5} />
                    Show less
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-3.5 h-3.5" strokeWidth={1.5} />
                    Show all {project.highlights.length} details
                  </>
                )}
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="meta-chip">
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="btn-secondary h-9 px-3.5 text-xs"
            >
              <Layers className="w-3.5 h-3.5" strokeWidth={1.5} />
              View architecture
            </button>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-foreground-secondary hover:text-foreground transition-colors"
                aria-label={`GitHub profile for ${project.title}`}
              >
                <Github className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
              </a>
            )}
          </div>
        </div>
      </motion.article>

      {/* Architecture Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setModalOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-card border border-border rounded-2xl shadow-overlay p-6 sm:p-8 z-10"
              role="dialog"
              aria-modal="true"
              aria-label={`${project.title} architecture`}
            >
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-border mb-6">
                <div className="space-y-1">
                  <p className="font-mono text-xs text-primary">
                    {project.platform}
                  </p>
                  <h4 className="text-xl font-medium text-foreground">
                    {project.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="btn-icon shrink-0"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>

              <div className="space-y-3 mb-6">
                <p className="text-sm font-medium text-foreground">
                  {project.architecture.title}
                </p>
                <ol className="divide-y divide-border border border-border rounded-xl bg-surface/60">
                  {project.architecture.layers.map((layer, idx) => (
                    <li
                      key={idx}
                      className="p-3.5 flex items-start gap-3 text-sm text-foreground-secondary"
                    >
                      <span className="font-mono text-xs text-primary tabular-nums mt-0.5 shrink-0">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="leading-relaxed">{layer}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="space-y-2.5 pt-5 border-t border-border mb-6">
                <p className="text-sm font-medium text-foreground">
                  Implementation notes
                </p>
                <ul className="space-y-2">
                  {project.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-foreground-secondary leading-relaxed"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border">
                <span className="text-xs text-muted-foreground">
                  Press Esc to close
                </span>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary h-9 px-4 text-xs"
                  >
                    <Github className="w-3.5 h-3.5" strokeWidth={1.5} />
                    Open GitHub
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
