"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import type { Job, UserProfile } from "@/lib/types";
import { Loader2, Wand2, Send } from "lucide-react";
import { tailorDocumentsAction } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";

type TailoredDocs = {
  tailoredResume: string;
  tailoredCoverLetter: string;
};

export default function ApplicationWizard({ job, userProfile }: { job: Job; userProfile: UserProfile }) {
  const [tailoredDocs, setTailoredDocs] = useState<TailoredDocs | null>(null);
  const [isTailoring, setIsTailoring] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleTailor = async () => {
    setIsTailoring(true);
    const result = await tailorDocumentsAction({
      resume: userProfile.resume,
      coverLetter: userProfile.coverLetter,
      jobDescription: job.description,
    });
    setIsTailoring(false);

    if (result.success && result.data) {
      setTailoredDocs(result.data);
      toast({
        title: "Success",
        description: "Your resume and cover letter have been tailored.",
      });
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: result.error,
      });
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    toast({
        title: "Application Submitted!",
        description: `Your application for ${job.title} has been sent.`,
        className: "bg-green-100 text-green-900 dark:bg-green-900/50 dark:text-green-200"
    });
    // In a real app, you would redirect or update state
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Application Assistant</CardTitle>
        <CardDescription>Tailor and submit your application.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="font-semibold mb-2">1. AI-Powered Tailoring</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Let AI tailor your resume and cover letter for this specific job.
          </p>
          <Button onClick={handleTailor} disabled={isTailoring} className="w-full">
            {isTailoring ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-4 w-4" />
            )}
            Tailor with AI
          </Button>

          {tailoredDocs && (
            <div className="mt-4 space-y-4">
              <div>
                <label className="text-sm font-medium">Tailored Resume</label>
                <Textarea value={tailoredDocs.tailoredResume} readOnly rows={5} className="mt-1" />
              </div>
              <div>
                <label className="text-sm font-medium">Tailored Cover Letter</label>
                <Textarea value={tailoredDocs.tailoredCoverLetter} readOnly rows={5} className="mt-1" />
              </div>
            </div>
          )}
        </div>

        <div className="border-t pt-6">
          <h3 className="font-semibold mb-2">2. Submit Application</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Review your information and submit.
          </p>
          <div className="space-y-2 mb-4">
            <Textarea
              placeholder="Your cover letter for this application"
              defaultValue={tailoredDocs?.tailoredCoverLetter ?? userProfile.coverLetter}
              rows={8}
            />
          </div>
          <Button onClick={handleSubmit} disabled={isSubmitting} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
             {isSubmitting ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Send className="mr-2 h-4 w-4" />
            )}
            Submit Application
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
