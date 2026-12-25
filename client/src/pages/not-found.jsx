import { Link } from "wouter";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-background px-6 py-24">
      <div className="text-center max-w-md space-y-6">
        <p className="font-mono text-sm text-primary tabular-nums">404</p>
        <div className="space-y-2">
          <h1 className="font-heading text-3xl font-medium text-foreground">
            Page not found
          </h1>
          <p className="text-sm text-foreground-secondary leading-relaxed">
            The page you requested does not exist or has been moved.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 justify-center pt-2">
          <Link href="/" className="btn-primary">
            <Home className="w-4 h-4" strokeWidth={1.5} />
            Go home
          </Link>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="btn-secondary"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            Go back
          </button>
        </div>
      </div>
    </div>
  );
}
