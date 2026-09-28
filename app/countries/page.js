
"use client";

import { useState, useEffect } from "react";
import CountrySearch from "@/components/CountrySearch";
import CountryCard from "@/components/CountryCard";
import RegionFilter from "@/components/RegionFilter";
import SortFilter from "@/components/SortFilter";

export default function CountriesPage() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchCountries() {
      try {
        const res = await fetch("/api/countries", { signal: controller.signal });
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Unable to load countries.");
        }

        if (!Array.isArray(data)) {
          throw new Error("The countries API returned an unexpected response.");
        }

        setCountries(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Unable to load countries.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchCountries();

    return () => controller.abort();
  }, []);

  const filteredCountries = countries.filter((country) => {
  const matchesSearch = country.name.common.toLowerCase().includes(search.toLowerCase());

  const matchesRegion =
    selectedRegion === "All" ||
    country.region === selectedRegion;

  return matchesSearch && matchesRegion;
  });

let sortedCountries = filteredCountries;

if (sortOrder !== "default") {
  sortedCountries = [...filteredCountries].sort((a, b) => {
    if (sortOrder === "asc") {
      return a.population - b.population;
    }

    return b.population - a.population;
  });
}
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Hero Section with Search */}
        <section className="mb-12">
          <div className="relative overflow-hidden rounded-[32px] border border-slate-800 bg-gradient-to-br from-slate-900/95 via-slate-900/90 to-slate-950/95 p-8 shadow-[0_30px_120px_-60px_rgba(0,0,0,0.75)] backdrop-blur-sm">
            {/* Background Image */}
            <img
              src="/glob.jpg"
              alt="World Globe Background"
              className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-40 scale-105 blur-[2px]"
              aria-hidden="true"
            />
            <div className="mb-8">
              <p className="text-sm uppercase tracking-[0.24em] text-sky-400">World Explorer</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Discover the world
              </h1>
              <p className="mt-2 max-w-2xl text-base leading-8 text-slate-400">
                Browse country cards, explore key facts, and open detailed country pages with a modern dark interface.
              </p>
            </div>

            {/* Search Component */}
            <div className="mb-8">
              <label className="mb-3 block text-sm font-medium uppercase tracking-[0.12em] text-slate-300">
                Search Countries
              </label>
              <CountrySearch search={search} setSearch={setSearch} />
            </div>


            {/* Filters Row */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <RegionFilter
                selectedRegion={selectedRegion}
                setSelectedRegion={setSelectedRegion}
              />
              <SortFilter
                sortOrder={sortOrder}
                setSortOrder={setSortOrder}
              />
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-3">
              <div className="rounded-2xl border border-slate-800/50 bg-slate-950/50 p-5 shadow-sm transition-all hover:border-slate-700 hover:bg-slate-900/50">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Total Countries</p>
                <p className="mt-3 text-3xl font-semibold text-white">{countries.length}</p>
              </div>
              <div className="rounded-2xl border border-slate-800/50 bg-slate-950/50 p-5 shadow-sm transition-all hover:border-slate-700 hover:bg-slate-900/50">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Showing Results</p>
                <p className="mt-3 text-3xl font-semibold text-sky-400">{filteredCountries.length}</p>
              </div>
              <div className="rounded-2xl border border-slate-800/50 bg-slate-950/50 p-5 shadow-sm transition-all hover:border-slate-700 hover:bg-slate-900/50">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Displayed</p>
                <p className="mt-3 text-3xl font-semibold text-sky-400">
                  {Math.min(filteredCountries.length, 20)}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="space-y-6">
          <div className="rounded-[32px] border border-slate-800 bg-slate-900/50 p-8 shadow-[0_24px_80px_-40px_rgba(0,0,0,0.65)] backdrop-blur-sm">
            <h2 className="text-3xl font-semibold text-white">Country Gallery</h2>
            <p className="mt-2 text-slate-400">
              {search ? (
                <>
                  Showing <span className="font-semibold text-sky-400">{filteredCountries.length}</span> results for{" "}
                  <span className="italic text-sky-300">&quot;{search}&quot;</span>
                </>
              ) : (
                <>Explore all <span className="font-semibold text-sky-400">{countries.length}</span> countries in the world</>
              )}
            </p>
          </div>

          {/* Country Cards Grid */}
          {loading ? (
            <div className="rounded-[32px] border border-slate-800 bg-slate-900/30 p-16 text-center text-slate-300">
              Loading countries...
            </div>
          ) : error ? (
            <div role="alert" className="rounded-[32px] border border-rose-800 bg-rose-950/30 p-8 text-center text-rose-200">
              {error}
            </div>
          ) : filteredCountries.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-2">
              {sortedCountries.slice(0, 20).map((country) => (
                <CountryCard key={country.cca3} country={country} />
              ))}
            </div>
          ) : (
            <div className="rounded-[32px] border border-slate-800 border-dashed bg-slate-900/30 p-16 text-center">
              <svg
                className="mx-auto h-16 w-16 text-slate-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <h3 className="mt-4 text-xl font-semibold text-slate-300">No countries found</h3>
              <p className="mt-2 text-slate-400">
                Try adjusting your search term for &quot;{search}&quot;
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
