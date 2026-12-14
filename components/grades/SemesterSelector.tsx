"use client";

import React from "react";
import { SemesterData } from "@/types/grade";
import { ChevronDown } from "lucide-react";

interface SemesterSelectorProps {
  semesters: SemesterData[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export default function SemesterSelector({
  semesters,
  selectedId,
  onSelect,
}: SemesterSelectorProps) {
  return (
    <div>
      <label
        htmlFor="semester-select"
        className="mb-1.5 block text-xs font-medium text-stone-500"
      >
        ภาคเรียน
      </label>
      <div className="relative">
        <select
          id="semester-select"
          value={selectedId}
          onChange={(e) => onSelect(e.target.value)}
          className="w-full appearance-none rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 pr-10 text-sm font-medium text-stone-800 transition focus:border-stone-400 focus:outline-none"
        >
          {semesters.map((sem) => (
            <option key={sem.id} value={sem.id}>
              {sem.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-stone-500" />
      </div>
    </div>
  );
}
