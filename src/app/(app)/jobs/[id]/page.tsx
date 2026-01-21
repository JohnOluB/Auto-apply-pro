import { notFound } from "next/navigation";
import { mockJobs, mockUserProfile } from "@/lib/data";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, DollarSign, Briefcase } from "lucide-react";
import ApplicationWizard from "@/components/jobs/application-wizard";

type JobDetailPageProps = {
  params: { id: string };
};

export async function generateMetadata({ params }: JobDetailPageProps) {
  const job = mockJobs.find((j) => j.id === params.id);
  if (!job) {
    return { title: "Job Not Found" };
  }
  return {
    title: `${job.title} at ${job.company} | AutoApplyPro`,
  };
}

export default function JobDetailPage({ params }: JobDetailPageProps) {
  const job = mockJobs.find((j) => j.id === params.id);
  const userProfile = mockUserProfile; // Fetch real user profile in a real app

  if (!job) {
    notFound();
  }

  return (
    <>
      <Header title={`${job.title}`} />
      <main className="flex-1 bg-background p-4 md:p-8 grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl">{job.title}</CardTitle>
                    <CardDescription>{job.company}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center">
                            <Briefcase className="h-4 w-4 mr-2" /> Full-time
                        </div>
                        <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-2" /> {job.location}
                        </div>
                        {job.salary && <div className="flex items-center">
                            <DollarSign className="h-4 w-4 mr-2" /> {job.salary}
                        </div>}
                    </div>
                    <div className="prose prose-sm dark:prose-invert max-w-none">
                        <p>{job.description}</p>
                    </div>
                </CardContent>
            </Card>
        </div>
        <div className="md:col-span-1">
            <ApplicationWizard job={job} userProfile={userProfile} />
        </div>
      </main>
    </>
  );
}
