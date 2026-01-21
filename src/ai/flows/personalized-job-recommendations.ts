'use server';

/**
 * @fileOverview A personalized job recommendation AI agent.
 *
 * - getPersonalizedJobRecommendations - A function that handles the job recommendation process.
 * - PersonalizedJobRecommendationsInput - The input type for the getPersonalizedJobRecommendations function.
 * - PersonalizedJobRecommendationsOutput - The return type for the getPersonalizedJobRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedJobRecommendationsInputSchema = z.object({
  userSkills: z.array(z.string()).describe('The skills of the user.'),
  userExperience: z.string().describe('The experience of the user.'),
  applicationHistory: z.string().describe('The application history of the user.'),
  jobTitle: z.string().optional().describe('The job title that the user is interested in.'),
  locationPreferences: z.string().optional().describe('The location preferences of the user.'),
});
export type PersonalizedJobRecommendationsInput = z.infer<typeof PersonalizedJobRecommendationsInputSchema>;

const PersonalizedJobRecommendationsOutputSchema = z.object({
  jobRecommendations: z.array(z.string()).describe('The personalized job recommendations for the user.'),
});
export type PersonalizedJobRecommendationsOutput = z.infer<typeof PersonalizedJobRecommendationsOutputSchema>;

export async function getPersonalizedJobRecommendations(input: PersonalizedJobRecommendationsInput): Promise<PersonalizedJobRecommendationsOutput> {
  return personalizedJobRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedJobRecommendationsPrompt',
  input: {schema: PersonalizedJobRecommendationsInputSchema},
  output: {schema: PersonalizedJobRecommendationsOutputSchema},
  prompt: `You are an expert career advisor specializing in personalized job recommendations.

You will use this information about the user to provide job recommendations. Consider the user's skills, experience, application history and preferences.

Skills: {{{userSkills}}}
Experience: {{{userExperience}}}
Application History: {{{applicationHistory}}}
Job Title: {{{jobTitle}}}
Location Preferences: {{{locationPreferences}}}

Provide personalized job recommendations that align with the user's profile. Output should be a list of job titles. Be as specific as possible.

Job Recommendations:`, 
});

const personalizedJobRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedJobRecommendationsFlow',
    inputSchema: PersonalizedJobRecommendationsInputSchema,
    outputSchema: PersonalizedJobRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
