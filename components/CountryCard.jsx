import Image from "next/image";
import Link from "next/link";

export default function CountryCard({ country }) {
  const flagSrc = country?.flags?.png || country?.flags?.svg || null;
  const name = country?.name?.common || "Unknown Country";
  const capital = country?.capital?.[0] || "No capital";
  const region = country?.region || "Unknown";
  const population = typeof country?.population === "number" ? country.population.toLocaleString() : "N/A";
  const code = country?.cca3 || "";

  return (
    <article className="group overflow-hidden rounded-[28px] border border-slate-800 bg-slate-950 shadow-[0_24px_80px_-40px_rgba(0,0,0,0.7)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_32px_100px_-50px_rgba(0,0,0,0.8)]">
      <div className="relative h-52 overflow-hidden bg-slate-900">
        {flagSrc ? (
          <Image
            src={flagSrc}
            alt={name}
            fill
            sizes="(max-width: 640px) 100vw, 640px"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-400">
            No image available
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/60 to-transparent px-5 py-4">
          <p className="text-xs uppercase tracking-[0.32em] text-slate-400">{region}</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">{name}</h2>
        </div>
      </div>

      <div className="space-y-4 p-5">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-[24px] border border-slate-800 bg-slate-900 p-4 text-sm text-slate-200">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Capital</p>
            <p className="mt-2 font-semibold text-slate-100">{capital}</p>
          </div>
          <div className="rounded-[24px] border border-slate-800 bg-slate-900 p-4 text-sm text-slate-200">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Population</p>
            <p className="mt-2 font-semibold text-slate-100">{population}</p>
          </div>
          <div className="rounded-[24px] border border-slate-800 bg-slate-900 p-4 text-sm text-slate-200">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Code</p>
            <p className="mt-2 font-semibold text-slate-100">{code}</p>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-[24px] border border-slate-800 bg-slate-900 p-4 text-sm text-slate-200">
          <span className="font-medium text-slate-100">Region</span>
          <span>{region}</span>
        </div>

        <Link
          href={`/countries/${code}`}
          className="inline-flex w-full items-center justify-center rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-400"
        >
          View details
        </Link>
      </div>
    </article>
  );
}
