"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import CountryCard from "./CountryCard";

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [showPanel, setShowPanel] = useState(false);
  const [loading, setLoading] = useState(false);
  const searchInputRef = useRef(null);
  const panelRef = useRef(null);

  // Fetch countries on mount
  useEffect(() => {
    async function fetchCountries() {
      try {
        const res = await fetch(
          "https://restcountries.com/v3.1/all?fields=cca3,name,flags,capital,region,population"
        );
        if (res.ok) {
          const data = await res.json();
          setCountries(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        console.error("Fetch error:", err);
      }
    }
    fetchCountries();
  }, []);

  // Handle search input
  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim()) {
      setLoading(true);
      const filtered = countries.filter((country) =>
        country.name.common.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredCountries(filtered.slice(0, 8)); // Limit to 8 results
      setShowPanel(true);
      setLoading(false);
    } else {
      setShowPanel(false);
      setFilteredCountries([]);
    }
  };

  // Close panel when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(event.target) &&
        searchInputRef.current &&
        !searchInputRef.current.contains(event.target)
      ) {
        setShowPanel(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <nav className="sticky top-0 z-40 border-b border-slate-800/70 bg-slate-950/95 shadow-[0_15px_50px_-30px_rgba(15,23,42,0.75)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4 text-slate-100 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="text-xl font-semibold tracking-tight text-white transition hover:text-sky-300"
          >
            World Explorer
          </Link>

          {/* Search Bar */}
          <div className="relative flex-1 max-w-sm">
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>

              <input
                ref={searchInputRef}
                type="text"
                placeholder="Quick search countries..."
                value={searchQuery}
                onChange={handleSearch}
                className="w-full rounded-lg border border-slate-700 bg-slate-900/50 py-2 pl-10 pr-4 text-sm text-slate-100 placeholder-slate-500 transition-all hover:border-slate-600 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
            </div>

            {/* Search Results Panel */}
            {showPanel && (
              <div
                ref={panelRef}
                className="absolute top-full left-0 right-0 mt-2 rounded-xl border border-slate-700 bg-slate-900/95 shadow-xl backdrop-blur-sm z-50 max-h-96 overflow-y-auto"
              >
                {loading ? (
                  <div className="p-4 text-center text-slate-400">
                    Loading results...
                  </div>
                ) : filteredCountries.length > 0 ? (
                  <div className="p-4 space-y-3">
                    <p className="text-xs uppercase tracking-widest text-slate-500 px-2">
                      Found {filteredCountries.length} result
                      {filteredCountries.length !== 1 ? "s" : ""}
                    </p>
                    <div className="space-y-2">
                      {filteredCountries.map((country) => (
                        <Link
                          key={country.cca3}
                          href={`/countries/${country.cca3}`}
                          className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800/50 transition-colors"
                          onClick={() => setShowPanel(false)}
                        >
                          <img
                            src={country.flags.png}
                            alt={country.name.common}
                            className="w-8 h-5 rounded object-cover"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white truncate">
                              {country.name.common}
                            </p>
                            <p className="text-xs text-slate-400 truncate">
                              {country.region}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                    {filteredCountries.length > 0 && (
                      <Link
                        href={`/countries?search=${searchQuery}`}
                        className="block text-center py-2 text-sm text-sky-400 hover:text-sky-300 border-t border-slate-800"
                        onClick={() => setShowPanel(false)}
                      >
                        View all results →
                      </Link>
                    )}
                  </div>
                ) : (
                  <div className="p-6 text-center">
                    <svg
                      className="mx-auto h-10 w-10 text-slate-600 mb-2"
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
                    <p className="text-sm text-slate-400">
                      No countries found for "{searchQuery}"
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/"
              className="rounded-full px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-800 hover:text-white"
            >
              Home
            </Link>
            <Link
              href="/countries"
              className="rounded-full px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-800 hover:text-white"
            >
              Countries
            </Link>
            <Link
              href="/about"
              className="rounded-full px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-800 hover:text-white"
            >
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
    </>
  );
}