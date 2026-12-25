"use client";

import { Search, X } from "lucide-react";
import React from "react";

interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
  className?: string;
}

export function SearchField({
  value,
  onChange,
  placeholder,
  label,
  className = "",
}: SearchFieldProps) {
  return (
    <div className={`relative ${className}`}>
      <label htmlFor={label.replace(/\s+/g, "-").toLowerCase()} className="sr-only">
        {label}
      </label>
      <Search
        size={16}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
        aria-hidden="true"
      />
      <input
        id={label.replace(/\s+/g, "-").toLowerCase()}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border border-line bg-surface py-3.5 pl-11 pr-10 text-sm text-ivory placeholder:text-muted/60 transition-colors focus:border-amber focus:outline-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-ivory cursor-pointer"
        >
          <X size={15} />
        </button>
      )}
    </div>
  );
}
