"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, ThumbsDown, ThumbsUp } from "lucide-react";
import { getJobRecommendationsAction } from "@/lib/actions";
import type { Application, UserProfile } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function JobRecommendations({
  userProfile,
  applicationHistory,
}: {
  userProfile: UserProfile;
  applicationHistory: Application[];
}) {
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleGetRecommendations = async () => {
    setLoading(true);
    setError(null);
    setRecommendations([]);

    const applicationHistoryText = applicationHistory
      .map((app) => `${app.job.title} at ${app.job.company}`)
      .join(", ");

    const result = await getJobRecommendationsAction({
      userSkills: userProfile.skills,
      userExperience: userProfile.experience,
      applicationHistory: applicationHistoryText,
    });

    setLoading(false);
    if (result.success && result.data) {
      setRecommendations(result.data);
    } else {
      setError(result.error ?? "An unknown error occurred.");
      toast({
        variant: "destructive",
        title: "Error",
        description: result.error,
      });
    }
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Get personalized job recommendations based on your profile and application history.
      </p>
      <Button onClick={handleGetRecommendations} disabled={loading} className="w-full">
        {loading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          "Generate Recommendations"
        )}
      </Button>

      {error && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {recommendations.length > 0 && (
        <div className="space-y-2 pt-4">
          <h4 className="font-semibold">Recommended Roles:</h4>
          <ul className="list-disc list-inside space-y-2">
            {recommendations.map((rec, index) => (
              <li key={index} className="flex items-center justify-between">
                <span>{rec}</span>
                <div className="flex gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                        <ThumbsUp className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                        <ThumbsDown className="h-4 w-4" />
                    </Button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
