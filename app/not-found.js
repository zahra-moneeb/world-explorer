import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950">
      <div className="relative flex flex-col items-center gap-6 p-10 rounded-3xl bg-gradient-to-br from-slate-900/90 via-slate-900/80 to-slate-950/90 shadow-2xl border border-slate-800">
        {/* Animated Icon */}
        <div className="w-24 h-24 flex items-center justify-center mb-2">
          <span className="absolute animate-pulse-slow w-24 h-24 rounded-full bg-red-500/10"></span>
          <svg className="w-20 h-20 text-red-400 drop-shadow-lg" fill="none" viewBox="0 0 64 64" stroke="currentColor" strokeWidth="2">
            <circle cx="32" cy="32" r="30" stroke="currentColor" strokeOpacity="0.18" strokeWidth="4" />
            <path d="M32 18v16" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            <circle cx="32" cy="44" r="2.5" fill="currentColor" />
          </svg>
        </div>
        <h1 className="text-6xl font-extrabold text-red-400 tracking-tight drop-shadow">404</h1>
        <h2 className="text-2xl font-semibold text-white tracking-tight">Page Not Found</h2>
        <p className="text-slate-400 text-base max-w-xs text-center">The page you are looking for does not exist or has been moved.</p>
        <Link href="/" className="mt-4 px-6 py-2 rounded-full bg-sky-500 hover:bg-sky-600 text-white font-semibold shadow transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-sky-300/70">
          Go Back Home
        </Link>
      </div>
      {/* Tailwind animate-pulse used instead of styled-jsx */}
    </main>
  );
}
  