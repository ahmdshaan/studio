'use server';

/**
 * @fileOverview Summarizes the difficulties reported in daily reports using AI.
 *
 * - summarizeReportedDifficulties - A function that summarizes the difficulties reported in daily reports.
 * - SummarizeReportedDifficultiesInput - The input type for the summarizeReportedDifficulties function.
 * - SummarizeReportedDifficultiesOutput - The return type for the summarizeReportedDifficulties function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeReportedDifficultiesInputSchema = z.array(
  z.object({
    problem: z.string().describe('The problem encountered.'),
    solution: z.string().describe('The solution implemented.'),
  })
).describe('An array of difficulties faced, each with a problem and a solution.');

export type SummarizeReportedDifficultiesInput = z.infer<
  typeof SummarizeReportedDifficultiesInputSchema
>;

const SummarizeReportedDifficultiesOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the reported difficulties.'),
  categories: z.array(
    z.string().describe('Categories of the difficulties reported.')
  ).describe('Array of categories to which the difficulties belong'),
});

export type SummarizeReportedDifficultiesOutput = z.infer<
  typeof SummarizeReportedDifficultiesOutputSchema
>;

export async function summarizeReportedDifficulties(
  input: SummarizeReportedDifficultiesInput
): Promise<SummarizeReportedDifficultiesOutput> {
  return summarizeReportedDifficultiesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeReportedDifficultiesPrompt',
  input: {schema: SummarizeReportedDifficultiesInputSchema},
  output: {schema: SummarizeReportedDifficultiesOutputSchema},
  prompt: `You are an AI assistant that summarizes reported difficulties and categorize them.

  Summarize the following difficulties faced, and provide categories to which the difficulties belong to.
  Provide the difficulties summary and the categories in JSON format.

  Difficulties Faced: {{{JSON.stringify input}}}
  `,
});

const summarizeReportedDifficultiesFlow = ai.defineFlow(
  {
    name: 'summarizeReportedDifficultiesFlow',
    inputSchema: SummarizeReportedDifficultiesInputSchema,
    outputSchema: SummarizeReportedDifficultiesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
