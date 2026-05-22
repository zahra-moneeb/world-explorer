import Image from "next/image";
import Link from "next/link";

export default function CountryCard({ country }) {
  const flagSrc = country?.flags?.png || country?.flags?.svg || null;
  const name = country?.name?.common || "Unknown country";
  const capital = country?.capital?.[0] || "No capital";
  const region = country?.region || "Unknown";
  const population = typeof country?.population === "number" ? country.population.toLocaleString() : "N/A";
  const code = country?.cca3 || "";

  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
      {flagSrc ? (
        <Image
          src={flagSrc}
          alt={name}
          width={640}
          height={240}
          className="w-full h-40 object-cover rounded"
        />
      ) : (
        <div className="w-full h-40 bg-gray-200 rounded flex items-center justify-center">No image</div>
      )}

      <h2 className="text-xl font-bold mt-2">{name}</h2>

      <p>Capital: {capital}</p>

      <p>Region: {region}</p>

      <p>Population: {population}</p>

      <Link href={`/countries/${country.cca3}`} className="text-blue-600 mt-2 inline-block">
        View Details →
      </Link>
    </div>
  );
}