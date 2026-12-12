import { Link } from "react-router-dom";

export default function LegalFooter() {
  return (
    <footer className="border-t border-border bg-background/80 px-5 py-5 md:pb-5 md:fixed md:bottom-0 md:left-0 md:right-0">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-center text-xs text-muted-foreground sm:flex-row sm:text-left">
        <p>© {new Date().getFullYear()} amodoo. Plan together, travel smarter.</p>
        <nav aria-label="Legal information" className="flex items-center gap-5">
          <Link to="/privacy-policy" className="no-underline hover:underline">Privacy Policy</Link>
          <Link to="/terms-of-service" className="no-underline hover:underline">Terms of Service</Link>
        </nav>
      </div>
    </footer>
  );
}
