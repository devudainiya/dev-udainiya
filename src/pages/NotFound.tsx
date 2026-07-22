import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4 py-16 text-center">
      <div className="max-w-xl rounded-xl border border-brand-gold/20 bg-brand-card p-8 shadow-2xl">
        <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-brand-muted-gold">
          404
        </p>
        <h1 className="mt-3 font-serif text-3xl font-bold tracking-widest text-brand-gold uppercase">
          Page Not Found
        </h1>
        <p className="mt-4 font-sans text-sm text-brand-text-secondary">
          The page you requested could not be found. Return to the main writing or contact pages to continue browsing.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="rounded border border-brand-gold/40 px-4 py-2 text-xs font-mono uppercase tracking-wider text-brand-gold"
          >
            Back Home
          </Link>
          <Link
            to="/contact"
            className="rounded bg-brand-gold px-4 py-2 text-xs font-mono uppercase tracking-wider text-brand-bg"
          >
            Contact Me
          </Link>
        </div>
      </div>
    </div>
  );
}
