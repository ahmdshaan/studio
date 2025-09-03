
'use server';

import { summarizeReportedDifficulties, SummarizeReportedDifficultiesInput } from '@/ai/flows/summarize-reported-difficulties';
import { z } from 'zod';

const difficultiesSchema = z.array(
  z.object({
    problem: z.string(),
    solution: z.string(),
  })
).min(1, "At least one difficulty report is required to generate a summary.");

type State = {
  message: string | null;
  errors: Record<string, string[]> | null;
  summary: string | null;
  categories: string[] | null;
};

export async function getSummary(prevState: State, formData: FormData): Promise<State> {
  const rawData = formData.get('difficulties');
  if (!rawData) {
    return {
      message: 'No difficulties data provided.',
      errors: null,
      summary: null,
      categories: null,
    };
  }

  let entries: SummarizeReportedDifficultiesInput;
  try {
    entries = JSON.parse(rawData as string);
  } catch (error) {
    return { message: 'Invalid data format for difficulties.', errors: null, summary: null, categories: null };
  }

  const validation = difficultiesSchema.safeParse(entries);

  if (!validation.success) {
    return {
      message: validation.error.flatten().formErrors.join(', ') || "Validation failed.",
      errors: validation.error.flatten().fieldErrors,
      summary: null,
      categories: null,
    };
  }

  try {
    const result = await summarizeReportedDifficulties(validation.data);
    return {
      message: "Summary generated successfully.",
      errors: null,
      ...result,
    };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return {
      message: `An unexpected error occurred while generating the summary: ${errorMessage}`,
      errors: null,
      summary: null,
      categories: null,
    };
  }
}
