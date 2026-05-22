import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800/70 bg-slate-950/95 shadow-[0_15px_50px_-30px_rgba(15,23,42,0.75)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4 text-slate-100 sm:px-8 lg:px-12">
        <Link href="/" className="text-xl font-semibold tracking-tight text-white transition hover:text-sky-300">
          World Explorer
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <Link href="/" className="rounded-full px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-800 hover:text-white">
            Home
          </Link>
          <Link href="/countries" className="rounded-full px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-800 hover:text-white">
            Countries
          </Link>
          <Link href="/search" className="rounded-full px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-800 hover:text-white">
            Search
          </Link>
          <Link href="/about" className="rounded-full px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-800 hover:text-white">
            About
          </Link>
        </div>

        <Link
          href="/countries"
          className="inline-flex items-center justify-center rounded-full bg-sky-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:bg-sky-400"
        >
          Explore
        </Link>
      </div>
    </nav>
  );
}