import Link from "next/link";
import { Home, Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <div className="relative mb-6">
        <div className="h-20 w-20 rounded-2xl border border-violet-500/30 bg-violet-500/10 flex items-center justify-center mx-auto text-violet-400">
          <Terminal className="h-10 w-10" />
        </div>
        <div className="absolute -inset-4 bg-violet-500/10 blur-xl rounded-full -z-10" />
      </div>

      <span className="font-mono text-xs font-semibold text-violet-400 uppercase tracking-widest mb-2">
        Error 404
      </span>
      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-3">
        Page Not Found
      </h1>
      <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md mb-8">
        The route you are trying to access does not exist or has been moved.
      </p>

      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 hover:bg-violet-500 transition-all cursor-pointer"
      >
        <Home className="h-4 w-4" />
        <span>Return to Home</span>
      </Link>
    </div>
  );
}
