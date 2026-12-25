import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { architectureModels } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function ArchitectureExplorer() {
  const [selectedId, setSelectedId] = useState(architectureModels[0].id);
  const current =
    architectureModels.find((m) => m.id === selectedId) || architectureModels[0];

  return (
    <div className="w-full">
      {/* Underline tabs */}
      <div
        role="tablist"
        aria-label="System architecture diagrams"
        className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-border mb-8"
      >
        {architectureModels.map((model) => {
          const active = model.id === selectedId;
          return (
            <button
              key={model.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setSelectedId(model.id)}
              className={cn(
                "relative pb-3 text-sm cursor-pointer transition-colors duration-150",
                active
                  ? "text-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {model.label}
              {active && (
                <motion.span
                  layoutId="architecture-tab-underline"
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-x-0 -bottom-px h-[2px] bg-primary"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Selected architecture diagram */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-8"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-primary mb-1.5">
                {current.subtitle}
              </p>
              <h3 className="text-xl sm:text-2xl font-medium text-foreground tracking-[-0.02em]">
                {current.title}
              </h3>
            </div>
            <p className="text-sm text-foreground-secondary max-w-md leading-relaxed">
              {current.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch">
            {current.nodes.map((node, idx) => (
              <div
                key={node.layer}
                className="relative surface-panel p-5 flex flex-col"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs text-primary tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {node.context}
                  </span>
                </div>

                <h4 className="font-heading text-base font-medium text-foreground pb-3 mb-3 border-b border-border">
                  {node.layer}
                </h4>

                <ul className="space-y-3 flex-1">
                  {node.items.map((item) => (
                    <li key={item.name} className="space-y-0.5">
                      <p className="text-sm font-medium text-foreground">
                        {item.name}
                      </p>
                      <p className="text-xs text-foreground-secondary leading-relaxed">
                        {item.desc}
                      </p>
                    </li>
                  ))}
                </ul>

                {idx < current.nodes.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden xl:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-md bg-background border border-border items-center justify-center text-muted-foreground"
                  >
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </span>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
