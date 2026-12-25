import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Github, Linkedin } from "lucide-react";
import { getAssetPath, personalInfo } from "@/lib/data";
import ContactForm from "@/components/ContactForm";
import { useToast } from "@/hooks/use-toast";

export default function ContactPage() {
  const { toast } = useToast();
  const resumeUrl = getAssetPath("Hemanth_Madu_Resume.pdf");
  const [copiedField, setCopiedField] = useState(null);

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
    <div className="bg-background min-h-screen">
      <div className="page-container section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="section-index">Contact</span>
              <h1 className="font-heading text-3xl sm:text-4xl font-medium text-foreground tracking-[-0.025em]">
                Get in touch
              </h1>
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

              <div className="py-4">
                <dt className="text-xs text-muted-foreground">Location</dt>
                <dd className="text-sm font-medium text-foreground mt-0.5">
                  {personalInfo.location}
                </dd>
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
            <ContactForm idPrefix="page-contact" />
          </div>
        </div>
      </div>
    </div>
  );
}
