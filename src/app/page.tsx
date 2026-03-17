"use client";

import data from "@/data/data.json";

import JobCard from "@/components/JobCard";

import FilterBar from "@/components/FilterBar";

import { useFilterStore } from "@/store/useFilterStore";

export default function Home() {
  const { filters } = useFilterStore();

  const filteredJobs = data.filter((job) => {
    if (filters.length === 0) return true;

    const jobTags = [job.role, job.level, ...job.languages, ...job.tools];

    return filters.every((f) => jobTags.includes(f));
  });

  return (
    <main className="min-h-screen bg-cyan-50 pb-10">
      <header className="h-40 bg-primary bg-[url('/images/bg-header-desktop.svg')] bg-cover"></header>

      <div className="max-w-6xl mx-auto px-6">
        <FilterBar />

        <div className="mt-12">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </div>
    </main>
  );
}
