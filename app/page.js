import Link from "next/link";
import styles from "@/styles/home.module.css";

export default function HomePage() {
  return (
    <main className={`${styles.hero} relative overflow-hidden`}>
      <div className="absolute inset-0 bg-slate-950/75" />
      <div className="relative mx-auto flex min-h-[calc(100vh-6rem)] max-w-6xl flex-col justify-center px-6 py-16 text-slate-50 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full border border-sky-300/25 bg-sky-300/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.28em] text-sky-200">
            Discover the world
          </span>

          <h1 className="mt-6 text-5xl font-semibold leading-tight tracking-tight text-white sm:text-6xl">
            Explore countries, cultures, and stories in one beautiful app.
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-200/90">
            Search by country name, browse flags, capitals, population data, currencies, and languages with fast and responsive navigation.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/countries"
              className="inline-flex items-center justify-center rounded-full bg-sky-500 px-8 py-3 text-base font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:bg-sky-400"
            >
              Explore Countries
            </Link>

            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-full border border-slate-300/15 bg-slate-900/80 px-8 py-3 text-base text-slate-100 transition hover:bg-slate-800"
            >
              Learn More
            </Link>
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-5 shadow-xl shadow-slate-950/40 backdrop-blur-sm">
            <h2 className="text-lg font-semibold text-white">200+ countries</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">Find detailed country profiles for every nation.</p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-5 shadow-xl shadow-slate-950/40 backdrop-blur-sm">
            <h2 className="text-lg font-semibold text-white">Fast search</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">Search by name and discover data instantly.</p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-5 shadow-xl shadow-slate-950/40 backdrop-blur-sm">
            <h2 className="text-lg font-semibold text-white">Responsive UI</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">A polished experience across desktop and mobile.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
