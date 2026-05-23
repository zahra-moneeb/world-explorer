import { useState } from "react";

export default function CountrySearch({ search, setSearch }) {
  const handleClear = () => {
    setSearch("");
  };

  return (
    <div className="w-full">
      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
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
          type="text"
          placeholder="Search countries by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-2xl border border-slate-700 bg-slate-900/50 py-3 pl-12 pr-12 text-slate-100 placeholder-slate-500 shadow-lg transition-all duration-300 hover:border-slate-600 focus:border-sky-500 focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
        />

        {search && (
          <button
            onClick={handleClear}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-200"
            aria-label="Clear search"
          >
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
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </div>
      
      {search && (
        <p className="mt-3 text-sm text-slate-400">
          Found <span className="font-semibold text-sky-400">results</span> matching your search
        </p>
      )}
    </div>
  );
}
 
