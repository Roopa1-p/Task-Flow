'use server';

/**
 * @fileOverview This file defines a Genkit flow for automatically rescheduling overdue tasks.
 *
 * - autoRescheduleOverdueTasks - A function that takes a list of tasks and reschedules the overdue ones based on priority and available time.
 * - AutoRescheduleOverdueTasksInput - The input type for the autoRescheduleOverdueTasks function.
 * - AutoRescheduleOverdueTasksOutput - The return type for the autoRescheduleOverdueTasks function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutoRescheduleOverdueTasksInputSchema = z.array(
  z.object({
    id: z.string().describe('The unique identifier of the task.'),
    title: z.string().describe('The title of the task.'),
    description: z.string().describe('A detailed description of the task.'),
    deadline: z.string().datetime().describe('The original deadline of the task in ISO format.'),
    priority: z.enum(['high', 'medium', 'low']).describe('The priority of the task.'),
    estimatedTime: z
      .number()
      .describe('Estimated time in minutes to complete the task.'),
  })
);
export type AutoRescheduleOverdueTasksInput = z.infer<
  typeof AutoRescheduleOverdueTasksInputSchema
>;

const AutoRescheduleOverdueTasksOutputSchema = z.array(
  z.object({
    id: z.string().describe('The unique identifier of the task.'),
    newDeadline: z
      .string()
      .datetime()
      .describe('The new deadline of the task in ISO format.'),
    reason: z
      .string()
      .describe('The reason for rescheduling and how the new deadline was determined.'),
  })
);
export type AutoRescheduleOverdueTasksOutput = z.infer<
  typeof AutoRescheduleOverdueTasksOutputSchema
>;

export async function autoRescheduleOverdueTasks(
  input: AutoRescheduleOverdueTasksInput
): Promise<AutoRescheduleOverdueTasksOutput> {
  return autoRescheduleOverdueTasksFlow(input);
}

const prompt = ai.definePrompt({
  name: 'autoRescheduleOverdueTasksPrompt',
  input: {schema: AutoRescheduleOverdueTasksInputSchema},
  output: {schema: AutoRescheduleOverdueTasksOutputSchema},
  prompt: `You are a helpful AI assistant that helps users reschedule their overdue tasks.

  Given the following list of overdue tasks, determine a new deadline for each task based on its priority and estimated time to complete.
  Consider that the user has limited available time and try to distribute the tasks reasonably.
  Explain the reason for choosing the new deadline for each task.

  Tasks:
  {{#each this}}
  - ID: {{id}}
    Title: {{title}}
    Description: {{description}}
    Original Deadline: {{deadline}}
    Priority: {{priority}}
    Estimated Time: {{estimatedTime}} minutes
  {{/each}}

  Output the rescheduled tasks with a new deadline and a brief explanation for each.
  Ensure that the new deadlines are in ISO format.
  Example output:
  [
    {
      "id": "task1",
      "newDeadline": "2024-07-22T10:00:00.000Z",
      "reason": "Rescheduled to allow sufficient time based on high priority."
    },
    {
      "id": "task2",
      "newDeadline": "2024-07-23T14:00:00.000Z",
      "reason": "Rescheduled to the next available slot considering medium priority."
    }
  ]
  `,
});

const autoRescheduleOverdueTasksFlow = ai.defineFlow(
  {
    name: 'autoRescheduleOverdueTasksFlow',
    inputSchema: AutoRescheduleOverdueTasksInputSchema,
    outputSchema: AutoRescheduleOverdueTasksOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
