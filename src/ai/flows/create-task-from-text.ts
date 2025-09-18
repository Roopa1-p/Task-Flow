'use server';

/**
 * @fileOverview This file defines a Genkit flow for creating a task from a natural language text prompt.
 *
 * - createTaskFromText - A function that takes a text prompt and returns a structured task object.
 * - CreateTaskFromTextInput - The input type for the createTaskFromText function.
 * - CreateTaskFromTextOutput - The return type for the createTaskFromText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {formatISO} from 'date-fns';

const CreateTaskFromTextInputSchema = z.string();
export type CreateTaskFromTextInput = z.infer<
  typeof CreateTaskFromTextInputSchema
>;

const CreateTaskFromTextOutputSchema = z.object({
  title: z.string().describe('The title of the task.'),
  description: z.string().optional().describe('A detailed description of the task.'),
  deadline: z
    .string()
    .datetime()
    .describe('The deadline of the task in ISO format.'),
  priority: z
    .enum(['low', 'medium', 'high'])
    .describe('The priority of the task.'),
  isHabit: z.boolean().optional().describe('Whether the task is a recurring habit.'),
  habitType: z.enum(['daily', 'weekly']).optional().describe('The recurrence pattern for the habit.'),
});
export type CreateTaskFromTextOutput = z.infer<
  typeof CreateTaskFromTextOutputSchema
>;

export async function createTaskFromText(
  promptText: CreateTaskFromTextInput
): Promise<CreateTaskFromTextOutput> {
  return createTaskFromTextFlow(promptText);
}

const prompt = ai.definePrompt({
  name: 'createTaskFromTextPrompt',
  input: {schema: CreateTaskFromTextInputSchema},
  output: {schema: CreateTaskFromTextOutputSchema},
  prompt: `You are an AI assistant that creates tasks from natural language. The current date is ${formatISO(
    new Date()
  )}. Parse the following text and convert it into a structured task object.

  - Title: Create a concise and clear title for the task.
  - Description: If provided, include any additional details in the description.
  - Deadline: Determine the deadline from the text. It must be in ISO date format.
  - Priority: Infer the priority (low, medium, high). Default to 'medium' if not specified.
  - Habit: Determine if it's a recurring habit (daily or weekly).

  User Input: "{{this}}"
  `,
});

const createTaskFromTextFlow = ai.defineFlow(
  {
    name: 'createTaskFromTextFlow',
    inputSchema: CreateTaskFromTextInputSchema,
    outputSchema: CreateTaskFromTextOutputSchema,
  },
  async text => {
    const {output} = await prompt(text);
    return output!;
  }
);
