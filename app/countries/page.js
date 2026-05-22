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
    <main className="p-6">
      {/* Title */}
      <h1 className="text-3xl font-bold mb-6">Explore Countries 🌍</h1>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {countries.slice(0, 20).map((country) => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </div>
    </main>
  );
}