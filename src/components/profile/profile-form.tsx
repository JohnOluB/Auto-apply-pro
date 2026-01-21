"use client";

import { useForm } from "react-hook-form";
import type { UserProfile } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Loader2 } from "lucide-react";

export default function ProfileForm({ userProfile }: { userProfile: UserProfile }) {
  const { register, handleSubmit } = useForm<UserProfile>({
    defaultValues: {
        ...userProfile,
        skills: userProfile.skills.join(', ')
    },
  });
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);

  const onSubmit = async (data: any) => {
    setIsSaving(true);
    // Simulate saving data
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSaving(false);
    toast({
        title: "Profile Saved",
        description: "Your information has been updated successfully.",
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Card>
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
          <CardDescription>Update your profile details. This information will be used to auto-fill applications.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" {...register("name")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" {...register("email")} />
            </div>
          </div>
          <div className="space-y-2">
              <Label htmlFor="skills">Skills</Label>
              <Input id="skills" {...register("skills")} placeholder="e.g. React, Node.js, TypeScript"/>
              <p className="text-xs text-muted-foreground">Separate skills with a comma.</p>
          </div>
           <div className="space-y-2">
              <Label htmlFor="experience">Experience Summary</Label>
              <Textarea id="experience" {...register("experience")} rows={5} />
          </div>
           <div className="space-y-2">
              <Label htmlFor="resume">Default Resume</Label>
              <Textarea id="resume" {...register("resume")} rows={10} />
          </div>
           <div className="space-y-2">
              <Label htmlFor="coverLetter">Default Cover Letter</Label>
              <Textarea id="coverLetter" {...register("coverLetter")} rows={8} />
          </div>
          <div className="flex justify-end">
            <Button type="submit" disabled={isSaving}>
                {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Changes
            </Button>
          </div>
        </CardContent>
      </Card>
    </form>
  );
}
