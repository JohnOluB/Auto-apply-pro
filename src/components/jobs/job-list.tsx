"use client";

import type { Job } from "@/lib/types";
import { JobCard } from "./job-card";

export function JobList({ jobs }: { jobs: Job[] }) {
  return (
    <div className="grid gap-4 md:gap-6 lg:grid-cols-2 xl:grid-cols-3">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
}
