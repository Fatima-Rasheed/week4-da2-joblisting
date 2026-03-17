"use client";
import { useFilterStore } from "@/store/useFilterStore";
import { X } from "lucide-react";

export default function FilterBar() {
  const { filters, removeFilter, clearFilters } = useFilterStore();

  if (filters.length === 0) return null;

  return (
    <div className="relative -mt-8 mb-10 bg-white p-5 rounded-md shadow-xl flex justify-between items-center">
      <div className="flex flex-wrap gap-4">
        {filters.map((f) => (
          <div
            key={f}
            className="flex items-center overflow-hidden rounded-md bg-[#effafa]"
          >
            <span className="px-3 py-1 text-[#5ba4a4] font-bold text-sm">{f}</span>

            <button
              onClick={() => removeFilter(f)}
              className="bg-[#5ba4a4] p-2 hover:bg-[#2c3a3a] transition-colors"
            >
              <X size={14} color="white" strokeWidth={4} />
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={clearFilters}
        className="text-[#7b8e8e] font-bold hover:text-[#5ba4a4] hover:underline transition-colors"
      >
        Clear
      </button>
    </div>
  );
}