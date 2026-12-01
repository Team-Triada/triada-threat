"use client";

import { useState } from "react";
import { searchCountries } from "@/lib/countries";

export default function CountrySearch({ onSelectCountry }: { onSelectCountry: (code: string) => void }) {
  const [q, setQ] = useState("");
  const results = searchCountries(q);
  const pick = (code: string) => {
    onSelectCountry(code);
    setQ("");
  };
  return (
    <div className="relative">
      <input
        type="search"
        value={q}
        onChange={(e) => {
          const v = e.target.value;
          setQ(v);
          // Jump straight to the country once the text matches exactly one country.
          const r = searchCountries(v);
          if (r.length === 1 || (r[0] && r[0].name.toLowerCase() === v.trim().toLowerCase())) onSelectCountry(r[0].code);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && results[0]) pick(results[0].code);
          if (e.key === "Escape") setQ("");
        }}
        placeholder="Search a country…"
        aria-label="Search for a country"
        autoComplete="off"
        spellCheck={false}
        maxLength={60}
        className="w-full rounded-lg border border-[var(--border-strong)] bg-[rgba(12,13,17,0.92)] backdrop-blur px-3 py-2 text-[16px] sm:text-[13px] text-[#e8eaed] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:border-[var(--triada-cyan)]"
      />
      {q.trim() !== "" && (
        <ul className="absolute left-0 right-0 mt-1 flex flex-col rounded-lg border border-[var(--border-strong)] bg-[rgba(12,13,17,0.98)] overflow-hidden">
          {results.length === 0 ? (
            <li className="px-3 py-2 text-xs text-[var(--muted-foreground)]">No country found</li>
          ) : (
            results.map((r) => (
              <li key={r.code}>
                <button onClick={() => pick(r.code)} className="w-full text-left px-3 py-1.5 text-xs text-[#c8cdd5] hover:text-cyan hover:bg-[var(--border)]">
                  {r.name}
                </button>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}
