"use server";

import { getPersonalizedJobRecommendations, PersonalizedJobRecommendationsInput } from "@/ai/flows/personalized-job-recommendations";
import { tailorResumeAndCoverLetter, TailorResumeAndCoverLetterInput } from "@/ai/flows/tailor-resume-and-cover-letter";
import { z } from "zod";

const JobRecommendationsSchema = z.object({
    userSkills: z.array(z.string()),
    userExperience: z.string(),
    applicationHistory: z.string(),
});

export async function getJobRecommendationsAction(input: z.infer<typeof JobRecommendationsSchema>) {
    try {
        const parsedInput: PersonalizedJobRecommendationsInput = {
            ...input,
            jobTitle: "",
            locationPreferences: "Remote",
        }
        const recommendations = await getPersonalizedJobRecommendations(parsedInput);
        return { success: true, data: recommendations.jobRecommendations };
    } catch (error) {
        console.error(error);
        return { success: false, error: "Failed to get job recommendations." };
    }
}

const TailorDocumentsSchema = z.object({
    resume: z.string(),
    coverLetter: z.string(),
    jobDescription: z.string(),
});

export async function tailorDocumentsAction(input: z.infer<typeof TailorDocumentsSchema>) {
     try {
        const parsedInput: TailorResumeAndCoverLetterInput = {
            ...input,
            companyInformation: "",
        }
        const tailoredDocuments = await tailorResumeAndCoverLetter(parsedInput);
        return { success: true, data: tailoredDocuments };
    } catch (error) {
        console.error(error);
        return { success: false, error: "Failed to tailor documents." };
    }
}
