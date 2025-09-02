'use server';

import { summarizeReportedDifficulties, SummarizeReportedDifficultiesInput } from '@/ai/flows/summarize-reported-difficulties';
import { z } from 'zod';

const difficultiesSchema = z.array(
  z.object({
    problem: z.string().min(10, "Problem description must be at least 10 characters."),
    solution: z.string().min(10, "Solution description must be at least 10 characters."),
  })
).min(1, "Please add at least one difficulty.");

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
      message: 'No data provided.',
      errors: null,
      summary: null,
      categories: null,
    };
  }

  let entries: SummarizeReportedDifficultiesInput;
  try {
    entries = JSON.parse(rawData as string);
  } catch (error) {
    return { message: 'Invalid data format.', errors: null, summary: null, categories: null };
  }

  const validation = difficultiesSchema.safeParse(entries);

  if (!validation.success) {
    return {
      message: "Validation failed.",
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
    return {
      message: 'An unexpected error occurred while generating the summary.',
      errors: null,
      summary: null,
      categories: null,
    };
  }
}
