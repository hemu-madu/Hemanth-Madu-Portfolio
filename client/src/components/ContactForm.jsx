import { useState } from "react";
import { AlertTriangle, Copy, Loader2, Mail, Send } from "lucide-react";
import emailjs from "@emailjs/browser";
import { useToast } from "@/hooks/use-toast";
import { personalInfo } from "@/lib/data";

const EMAILJS_SERVICE_ID = "service_i8t4avp";
const EMAILJS_TEMPLATE_ID = "template_84mfy7j";
const EMAILJS_PUBLIC_KEY = "RRH4Jf0jkFJJvwO-Y";

export default function ContactForm({ idPrefix = "contact" }) {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fallback, setFallback] = useState(null);

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = "Enter at least 2 characters";
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Enter a valid email address";
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = "Enter a short subject";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Write at least 10 characters";
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      toast({ title: "Email copied", description: personalInfo.email });
    } catch {
      toast({ title: "Email address", description: personalInfo.email });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setFallback(null);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message,
          to_name: "Hemanth",
        },
        EMAILJS_PUBLIC_KEY
      );

      toast({
        title: "Message sent",
        description: "Thanks for reaching out. I will reply soon.",
      });
      setForm({ name: "", email: "", subject: "", message: "" });
      setErrors({});
      setFallback(null);
    } catch (err) {
      console.error("EmailJS error:", err);
      const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
        form.subject || "Portfolio inquiry"
      )}&body=${encodeURIComponent(
        `Hi Hemanth,\n\n${form.message}\n\nRegards,\n${form.name}\n${form.email}`
      )}`;

      setFallback({ mailtoUrl });
      toast({
        title: "Could not send message",
        description: `Email me directly at ${personalInfo.email}`,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="surface-panel p-6 sm:p-8 space-y-5">
      <div>
        <h3 className="text-lg font-medium text-foreground">Send a message</h3>
        <p className="text-sm text-foreground-secondary mt-1">
          Reach out about firmware, device driver, or Embedded Linux roles.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${idPrefix}-name`} className="label">
            Name
          </label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            className={`field ${errors.name ? "field-error" : ""}`}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && (
            <p className="text-xs text-destructive mt-1.5">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-email`} className="label">
            Email
          </label>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@company.com"
            className={`field ${errors.email ? "field-error" : ""}`}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && (
            <p className="text-xs text-destructive mt-1.5">{errors.email}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-subject`} className="label">
          Subject
        </label>
        <input
          id={`${idPrefix}-subject`}
          name="subject"
          type="text"
          value={form.subject}
          onChange={handleChange}
          placeholder="What is this about"
          className={`field ${errors.subject ? "field-error" : ""}`}
          aria-invalid={Boolean(errors.subject)}
        />
        {errors.subject && (
          <p className="text-xs text-destructive mt-1.5">{errors.subject}</p>
        )}
      </div>

      <div>
        <label htmlFor={`${idPrefix}-message`} className="label">
          Message
        </label>
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          rows={5}
          value={form.message}
          onChange={handleChange}
          placeholder="Write your message"
          className={`field resize-y min-h-[120px] ${errors.message ? "field-error" : ""}`}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && (
          <p className="text-xs text-destructive mt-1.5">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full sm:w-auto px-6 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.5} />
            Sending
          </>
        ) : (
          <>
            <Send className="w-4 h-4" strokeWidth={1.5} />
            Send message
          </>
        )}
      </button>

      {fallback && (
        <div className="p-4 rounded-lg border border-primary/30 bg-surface space-y-3">
          <div className="flex items-start gap-2.5 text-sm text-foreground">
            <AlertTriangle className="w-4 h-4 text-primary shrink-0 mt-0.5" strokeWidth={1.5} />
            <div>
              <p className="font-medium">Direct email fallback</p>
              <p className="text-xs text-foreground-secondary mt-1 leading-relaxed">
                Form delivery is temporarily unavailable. You can send the message you typed using your email app instead.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a href={fallback.mailtoUrl} className="btn-primary h-9 px-3.5 text-xs">
              <Mail className="w-3.5 h-3.5" strokeWidth={1.5} />
              Open email app
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn-secondary h-9 px-3.5 text-xs"
            >
              <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
              Copy email
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
