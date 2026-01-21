import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { mockJobs } from "@/lib/data";
import { JobList } from "@/components/jobs/job-list";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const metadata: Metadata = {
  title: "Jobs | AutoApplyPro",
};

export default function JobsPage() {
  const jobs = mockJobs.filter((job) => !job.isEasyApply);
  const locations = [...new Set(jobs.map(job => job.location))];

  return (
    <>
      <Header title="Job Listings" />
      <main className="flex flex-1 flex-col">
        <div className="border-b bg-card">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 py-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search by title, company..." className="pl-10" />
              </div>
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map(loc => <SelectItem key={loc} value={loc}>{loc}</SelectItem>)}
                </SelectContent>
              </Select>
              <Button>Search</Button>
            </div>
          </div>
        </div>
        <div className="flex-1 bg-background p-4 md:p-8">
          <JobList jobs={jobs} />
        </div>
      </main>
    </>
  );
}
