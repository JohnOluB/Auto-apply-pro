'use server';

/**
 * @fileOverview An AI agent that tailors a resume and cover letter to a specific job description.
 *
 * - tailorResumeAndCoverLetter - A function that handles the tailoring process.
 * - TailorResumeAndCoverLetterInput - The input type for the tailorResumeAndCoverLetter function.
 * - TailorResumeAndCoverLetterOutput - The return type for the tailorResumeAndCoverLetter function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TailorResumeAndCoverLetterInputSchema = z.object({
  resume: z.string().describe('The user\'s resume text.'),
  coverLetter: z.string().describe('The user\'s cover letter text.'),
  jobDescription: z.string().describe('The job description to tailor the resume and cover letter to.'),
  companyInformation: z.string().optional().describe('Information about the company to tailor the resume and cover letter to.'),
});
export type TailorResumeAndCoverLetterInput = z.infer<typeof TailorResumeAndCoverLetterInputSchema>;

const TailorResumeAndCoverLetterOutputSchema = z.object({
  tailoredResume: z.string().describe('The tailored resume.'),
  tailoredCoverLetter: z.string().describe('The tailored cover letter.'),
});
export type TailorResumeAndCoverLetterOutput = z.infer<typeof TailorResumeAndCoverLetterOutputSchema>;

export async function tailorResumeAndCoverLetter(input: TailorResumeAndCoverLetterInput): Promise<TailorResumeAndCoverLetterOutput> {
  return tailorResumeAndCoverLetterFlow(input);
}

const tailorResumeAndCoverLetterPrompt = ai.definePrompt({
  name: 'tailorResumeAndCoverLetterPrompt',
  input: {schema: TailorResumeAndCoverLetterInputSchema},
  output: {schema: TailorResumeAndCoverLetterOutputSchema},
  prompt: `You are an expert resume and cover letter writer. Your goal is to tailor a resume and cover letter to a specific job description to increase the chances of getting an interview.

  Here is the user's resume:
  {{resume}}

  Here is the user's cover letter:
  {{coverLetter}}

  Here is the job description:
  {{jobDescription}}

  Here is some information about the company:
  {{companyInformation}}

  Please provide a tailored resume and cover letter that are optimized for the job description. Focus on what aspects of the user's background to emphasize based on the job requirements and the format preferred by that company, and incorporate them into the materials.
  Make sure that the tone of the cover letter matches the tone of the job description and company information provided.

  Output the tailored resume and cover letter in the following format:
  {
    "tailoredResume": "[tailored resume]",
    "tailoredCoverLetter": "[tailored cover letter]"
  }`,
});

const tailorResumeAndCoverLetterFlow = ai.defineFlow(
  {
    name: 'tailorResumeAndCoverLetterFlow',
    inputSchema: TailorResumeAndCoverLetterInputSchema,
    outputSchema: TailorResumeAndCoverLetterOutputSchema,
  },
  async input => {
    const {output} = await tailorResumeAndCoverLetterPrompt(input);
    return output!;
  }
);
