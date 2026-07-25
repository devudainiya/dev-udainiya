import { Link } from "react-router-dom";

/**
 * Catch-all 404. Since this is a client-routed SPA, the server always
 * responds with HTTP 200 for any path (that's what makes direct links to
 * /hindi/poetry/seemant etc. work on refresh) — there's no way to send a
 * true 404 status code without a much bigger architecture change. What we
 * *can* do, and do via resolveMeta.ts's fallback branch, is mark unknown
 * paths noindex — so search engines don't index a "page not found" URL
 * even though it technically returns 200.
 */
export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
      <div className="max-w-lg mx-auto space-y-8">
        <div className="space-y-3">
          <span className="block font-serif text-7xl md:text-8xl text-brand-gold">404</span>
          <div className="w-16 h-px bg-brand-gold/40 mx-auto"></div>
        </div>

        <div className="space-y-3">
          <h1 className="font-serif text-2xl md:text-3xl font-bold tracking-wide text-brand-text">
            This page doesn't exist
          </h1>
          <p className="font-sans text-sm md:text-base text-brand-text-secondary font-light leading-relaxed">
            The page you're looking for may have been moved, renamed, or never existed in the first place.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            to="/"
            className="w-full sm:w-auto px-8 py-3 bg-brand-gold text-brand-on-gold font-sans font-semibold tracking-wider text-xs uppercase rounded transition-all duration-300 hover:scale-105"
          >
            Back to Home
          </Link>
          <Link
            to="/hindi"
            className="w-full sm:w-auto px-8 py-3 border border-brand-gold/50 text-brand-gold rounded transition-all duration-300 hover:scale-105 hover:border-brand-text hover:text-brand-text"
          >
            Browse Lekhani
          </Link>
        </div>
      </div>
    </div>
  );
}
