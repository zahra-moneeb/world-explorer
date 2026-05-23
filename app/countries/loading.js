"use client";

export default function Loading() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950">
      <div className="relative flex flex-col items-center gap-6 p-10 rounded-3xl bg-gradient-to-br from-slate-900/90 via-slate-900/80 to-slate-950/90 shadow-2xl border border-slate-800">
        {/* Animated Globe Spinner */}
        <div className="w-20 h-20 mb-2 relative flex items-center justify-center">
          <span className="absolute inset-0 animate-spin-slow rounded-full border-4 border-sky-400/40 border-t-sky-400/90"></span>
          <svg className="w-16 h-16 text-sky-400/80" fill="none" viewBox="0 0 48 48" stroke="currentColor" strokeWidth="2">
            <circle cx="24" cy="24" r="22" stroke="currentColor" strokeOpacity="0.2" strokeWidth="4" />
            <path d="M24 2a22 22 0 0 1 0 44a22 22 0 0 1 0-44z" fill="currentColor" fillOpacity="0.08" />
            <ellipse cx="24" cy="24" rx="14" ry="22" stroke="currentColor" strokeOpacity="0.3" />
            <ellipse cx="24" cy="24" rx="22" ry="14" stroke="currentColor" strokeOpacity="0.3" />
          </svg>
        </div>
        <h2 className="text-2xl font-semibold text-white tracking-tight">Loading Countries...</h2>
        <p className="text-slate-400 text-base max-w-xs text-center">Please wait while we fetch the latest country data for you.</p>
        <div className="w-40 h-2 bg-slate-800 rounded-full overflow-hidden mt-4">
          <div className="h-full bg-sky-400 animate-loading-bar rounded-full" style={{ width: '60%' }}></div>
        </div>
      </div>
      <style jsx>{`
        .animate-spin-slow {
          animation: spin 2.5s linear infinite;
        }
        @keyframes spin {
          100% { transform: rotate(360deg); }
        }
        .animate-loading-bar {
          animation: loading-bar 1.2s ease-in-out infinite alternate;
        }
        @keyframes loading-bar {
          0% { width: 20%; }
          100% { width: 90%; }
        }
      `}</style>
    </main>
  );
}