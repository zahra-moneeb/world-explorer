import CountryCard from "@/components/CountryCard";

export default async function CountriesPage() {
  // This page can be statically rendered and cached.
  let countries = [];

  try {
    const res = await fetch(
      "https://restcountries.com/v3.1/all?fields=cca3,name,flags,capital,region,population",
      {
      cache: "force-cache",
      }
    );

    if (!res.ok) {
      const body = await res.text().catch(() => "<unreadable body>");
      console.error("Countries fetch failed:", res.status, res.statusText, "body:", body);
    } else {
      const data = await res.json();
      if (Array.isArray(data)) {
        countries = data;
      } else if (Array.isArray(data?.data)) {
        countries = data.data;
      } else {
        console.error("Unexpected countries response:", data);
      }
    }
  } catch (err) {
    console.error("Fetch error:", err);
  }

  console.log("Countries loaded:", Array.isArray(countries) ? countries.length : typeof countries, countries?.slice?.(0,3));

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <section className="overflow-hidden rounded-[32px] border border-slate-800 bg-slate-900/95 p-8 shadow-[0_30px_120px_-60px_rgba(0,0,0,0.75)] backdrop-blur-sm">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-sky-400">World Explorer</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Discover the world with a polished country atlas.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-slate-400">
                Browse country cards, explore key facts, and open detailed country pages with a modern dark interface.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5 shadow-sm">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Countries loaded</p>
                <p className="mt-3 text-3xl font-semibold text-white">{countries.length}</p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5 shadow-sm">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Showing</p>
                <p className="mt-3 text-3xl font-semibold text-white">Top 20 cards</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-10 space-y-6">
          <div className="rounded-[32px] border border-slate-800 bg-slate-900 p-6 shadow-[0_24px_80px_-40px_rgba(0,0,0,0.65)]">
            <h2 className="text-2xl font-semibold text-white">Country gallery</h2>
            <p className="mt-3 text-slate-400">
              Flip through curated country cards and select any nation to view a sleek detail page.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-2">
            {countries.slice(0, 20).map((country) => (
              <CountryCard key={country.cca3} country={country} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
