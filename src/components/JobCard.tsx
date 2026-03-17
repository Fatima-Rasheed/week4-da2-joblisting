"use client";
import { useFilterStore } from "@/store/useFilterStore";

export default function JobCard({ job }: { job: any }) {
  const addFilter = useFilterStore((state) => state.addFilter);
  const tags = [job.role, job.level, ...job.languages, ...job.tools];

  return (
    <div
      className={`relative bg-white p-6 mb-10 md:mb-6 rounded-md shadow-lg flex flex-col md:flex-row md:items-center justify-between border-l-4 ${
        job.featured ? "border-[#5ba4a4]" : "border-transparent"
      }`}
    >
      <div className="flex items-center gap-6">
        <img
          src={job.logo}
          alt={job.company}
          className="w-12 h-12 md:w-20 md:h-20 -mt-12 md:mt-0"
        />

        <div>
          <div className="flex items-center gap-4 mb-2">
            {/* Primary color direct: #5ba4a4 */}
            <span className="text-[#5ba4a4] font-bold">{job.company}</span>

            {job.new && (
              <span className="bg-[#5ba4a4] text-white text-xs px-2 py-1 rounded-full uppercase font-bold">
                New!
              </span>
            )}

            {job.featured && (
              <span className="bg-[#2c3a3a] text-white text-xs px-2 py-1 rounded-full uppercase font-bold">
                Featured
              </span>
            )}
          </div>

          <h2 className="text-lg font-bold hover:text-[#5ba4a4] cursor-pointer mb-2 text-[#2c3a3a]">
            {job.position}
          </h2>

          <p className="text-[#7b8e8e] flex gap-2 text-sm font-medium">
            {job.postedAt} • {job.contract} • {job.location}
          </p>
        </div>
      </div>

      <hr className="my-4 md:hidden border-[#7b8e8e]/30" />

      <div className="flex flex-wrap gap-4">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => addFilter(tag)}
            className="bg-[#effafa] text-[#5ba4a4] font-bold p-2 px-3 rounded-md hover:bg-[#5ba4a4] hover:text-white transition-all text-sm"
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}