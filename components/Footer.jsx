import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/95 text-slate-300">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-8 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-white">World Explorer</p>
            <p className="mt-2 max-w-xl text-sm text-slate-400">
              Your gateway to country facts, flag details, and fast location search.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-sm font-semibold text-slate-100">Explore</p>
              <div className="mt-3 flex flex-col gap-2 text-sm text-slate-300">
                <Link href="/countries" className="transition hover:text-sky-300">
                  Countries
                </Link>
                <Link href="/search" className="transition hover:text-sky-300">
                  Search
                </Link>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-100">Resources</p>
              <div className="mt-3 flex flex-col gap-2 text-sm text-slate-300">
                <Link href="/about" className="transition hover:text-sky-300">
                  About
                </Link>
                <a href="https://nextjs.org" target="_blank" rel="noreferrer" className="transition hover:text-sky-300">
                  Built with Next.js
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-800/70 pt-6 text-sm text-slate-500 sm:flex-row">
          <p>© 2026 World Explorer. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/about" className="transition hover:text-sky-300">
              About
            </Link>
            <Link href="/countries" className="transition hover:text-sky-300">
              Countries
            </Link>
            <Link href="/search" className="transition hover:text-sky-300">
              Search
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}