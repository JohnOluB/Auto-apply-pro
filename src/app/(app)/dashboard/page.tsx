import type { Metadata } from 'next';
import { Activity, Briefcase, CheckCircle, Clock } from 'lucide-react';
import { Header } from '@/components/layout/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import ApplicationTracker from '@/components/dashboard/application-tracker';
import JobRecommendations from '@/components/dashboard/job-recommendations';
import { mockApplications, mockUserProfile } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Dashboard | AutoApplyPro',
};

export default function DashboardPage() {
  // In a real app, this data would be fetched for the logged-in user
  const applications = mockApplications;
  const userProfile = mockUserProfile;

  const totalApplications = applications.length;
  const interviews = applications.filter(app => app.status === 'Interview').length;

  return (
    <>
      <Header title="Dashboard" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 bg-background">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Applications
              </CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalApplications}</div>
              <p className="text-xs text-muted-foreground">
                +2 since last week
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Interviews</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+{interviews}</div>
              <p className="text-xs text-muted-foreground">
                Your application to offer rate is 12%
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Applications</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{applications.filter(a => a.status === "Under Review").length}</div>
              <p className="text-xs text-muted-foreground">
                Waiting for responses
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Profile Strength</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Strong</div>
              <p className="text-xs text-muted-foreground">
                Your profile matches many jobs
              </p>
            </CardContent>
          </Card>
        </div>
        <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
          <Card className="xl:col-span-2">
            <CardHeader>
              <CardTitle>Application Tracker</CardTitle>
            </CardHeader>
            <CardContent>
              <ApplicationTracker applications={applications} />
            </CardContent>
          </Card>
          <Card>
             <CardHeader>
              <CardTitle>AI Job Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <JobRecommendations userProfile={userProfile} applicationHistory={applications} />
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
}
