import Image from "next/image";
import Link from "next/link";

async function getCountry(code) {
  const res = await fetch(`https://restcountries.com/v3.1/alpha/${code}`);

  if (!res.ok) {
    throw new Error("Failed to fetch country");
  }

  return res.json();
}

async function CountryDetails({ params }) {
  const { code } = await params;
  const data = await getCountry(code);
  const country = data[0];

  const languages = Object.values(country.languages || {});
  const currencies = Object.values(country.currencies || {}).map((currency) => currency.name);
  const timezones = country.timezones || [];
  const borders = country.borders || [];
  const area = typeof country.area === "number" ? `${country.area.toLocaleString()} km²` : "N/A";
  const population = typeof country.population === "number" ? country.population.toLocaleString() : "N/A";

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Link
          href="/countries"
          className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-100 shadow-lg shadow-slate-950/40 transition hover:border-slate-500 hover:bg-slate-800"
        >
          ← Back to countries
        </Link>

        <main className="mt-10 grid gap-8 lg:grid-cols-2">
          <section className="overflow-hidden rounded-[32px] border border-slate-800 bg-slate-900 shadow-[0_40px_120px_-70px_rgba(0,0,0,0.75)]">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={country.flags.svg || country.flags.png}
                alt={country.name.common}
                fill
                className="object-cover"
                priority
              />
            </div>

            <div className="space-y-6 p-8">
              <div className="inline-flex items-center gap-3 rounded-full border border-slate-800 bg-slate-950/90 px-4 py-2 text-sm text-slate-200 shadow-lg shadow-slate-950/20">
                <span className="font-semibold text-slate-100">{country.region}</span>
                <span className="text-slate-500">•</span>
                <span>{country.subregion || "No subregion"}</span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5 shadow-sm">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Population</p>
                  <p className="mt-3 text-xl font-semibold text-slate-100">{population}</p>
                </div>
                <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5 shadow-sm">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Area</p>
                  <p className="mt-3 text-xl font-semibold text-slate-100">{area}</p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5 shadow-sm">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Capital</p>
                  <p className="mt-3 text-base font-semibold text-slate-100">{country.capital?.[0] || "No capital"}</p>
                </div>
                <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5 shadow-sm">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Time Zones</p>
                  <p className="mt-3 text-base font-semibold text-slate-100">{timezones.join(", ") || "N/A"}</p>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-[32px] border border-slate-800 bg-slate-950 p-8 shadow-[0_40px_120px_-80px_rgba(0,0,0,0.75)]">
            <div className="space-y-8">
              <div>
                <h1 className="text-4xl font-semibold text-slate-100">{country.name.common}</h1>
                <p className="mt-4 max-w-3xl text-base leading-8 text-slate-400">
                  Officially known as <span className="font-semibold text-slate-100">{country.name.official}</span>, this country is located in {country.region} and combines bold heritage with striking landscapes.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-sm">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Languages</p>
                  <p className="mt-3 text-base font-semibold text-slate-100">{languages.join(", ") || "N/A"}</p>
                </div>
                <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-sm">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Currencies</p>
                  <p className="mt-3 text-base font-semibold text-slate-100">{currencies.join(", ") || "N/A"}</p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-sm">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Border countries</p>
                  <p className="mt-3 text-base font-semibold text-slate-100">{borders.length ? borders.join(", ") : "None"}</p>
                </div>
                <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-sm">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Top level domains</p>
                  <p className="mt-3 text-base font-semibold text-slate-100">{country.tld?.join(", ") || "N/A"}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={country.maps.googleMaps}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-400"
                >
                  Open Google Maps
                </a>
                <span className="inline-flex items-center rounded-full border border-slate-800 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200">
                  Country code: {country.cca3}
                </span>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default CountryDetails;
