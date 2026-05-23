"use client";

export default function CountrySearch({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search country..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}