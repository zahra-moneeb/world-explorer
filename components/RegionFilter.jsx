"use client";

export default function RegionFilter({ selectedRegion, setSelectedRegion }) {
  const regions = [
    "All",
    "Asia",
    "Europe",
    "Africa",
    "Americas",
    "Oceania",
  ];

  // Icon map for each region
  const regionIcons = {
    All: (
      <svg className="inline mr-1 w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /></svg>
    ),
    Asia: (
      <svg className="inline mr-1 w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 2l4 8H8l4-8zm0 20v-8" /></svg>
    ),
    Europe: (
      <svg className="inline mr-1 w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="8" /></svg>
    ),
    Africa: (
      <svg className="inline mr-1 w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><ellipse cx="12" cy="12" rx="8" ry="10" /></svg>
    ),
    Americas: (
      <svg className="inline mr-1 w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M2 12h20M12 2v20" /></svg>
    ),
    Oceania: (
      <svg className="inline mr-1 w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 20c4-8 12-8 16 0" /></svg>
    ),
  };

  return (
    <div className="flex flex-wrap gap-2 mb-2">
      {regions.map((region) => (
        <button
          key={region}
          type="button"
          onClick={() => setSelectedRegion(region)}
          className={`px-4 py-2 rounded-full border-2 font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sky-300/70 focus:z-10
            ${selectedRegion === region
              ? 'bg-white/90 text-sky-700 border-sky-400 shadow-md scale-105'
              : 'bg-slate-950/60 text-slate-200 border-slate-500 hover:bg-sky-100/10 hover:text-sky-300 hover:border-sky-400'}
          `}
          aria-pressed={selectedRegion === region}
        >
          <span className="flex items-center gap-1">
            {regionIcons[region]}
            {region}
          </span>
        </button>
      ))}
    </div>
  );
}