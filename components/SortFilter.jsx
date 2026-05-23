"use client";

export default function SortFilter({ sortOrder, setSortOrder }) {
  const sortOptions = [
    { value: 'default', label: 'Default', icon: (
      <svg className="inline mr-1 w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /></svg>
    ) },
    { value: 'asc', label: 'Population: Low to High', icon: (
      <svg className="inline mr-1 w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M8 16l4-4 4 4" /></svg>
    ) },
    { value: 'desc', label: 'Population: High to Low', icon: (
      <svg className="inline mr-1 w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M16 8l-4 4-4-4" /></svg>
    ) },
  ];

  return (
    <div className="flex flex-wrap gap-2 mb-2">
      {sortOptions.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => setSortOrder(option.value)}
          className={`px-4 py-2 rounded-full border-2 font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sky-300/70 focus:z-10
            ${sortOrder === option.value
              ? 'bg-white/90 text-sky-700 border-sky-400 shadow-md scale-105'
              : 'bg-slate-950/60 text-slate-200 border-slate-500 hover:bg-sky-100/10 hover:text-sky-300 hover:border-sky-400'}
          `}
          aria-pressed={sortOrder === option.value}
        >
          <span className="flex items-center gap-1">
            {option.icon}
            {option.label}
          </span>
        </button>
      ))}
    </div>
  );
}