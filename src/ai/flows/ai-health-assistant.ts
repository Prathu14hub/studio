'use server';

/**
 * @fileOverview An AI health assistant that answers patient questions using their medical history.
 *
 * - aiHealthAssistant - A function that handles the AI health assistant process.
 * - AIHealthAssistantInput - The input type for the aiHealthAssistant function.
 * - AIHealthAssistantOutput - The return type for the aiHealthAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIHealthAssistantInputSchema = z.object({
  medicalHistory: z.string().describe('The medical history of the patient.'),
  query: z.string().describe('The query from the patient.'),
});
export type AIHealthAssistantInput = z.infer<typeof AIHealthAssistantInputSchema>;

const AIHealthAssistantOutputSchema = z.object({
  response: z.string().describe('The response from the AI health assistant.'),
});
export type AIHealthAssistantOutput = z.infer<typeof AIHealthAssistantOutputSchema>;

export async function aiHealthAssistant(input: AIHealthAssistantInput): Promise<AIHealthAssistantOutput> {
  return aiHealthAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiHealthAssistantPrompt',
  input: {schema: AIHealthAssistantInputSchema},
  output: {schema: AIHealthAssistantOutputSchema},
  prompt: `You are an AI health assistant that answers patient questions using their medical history.

  Medical History: {{{medicalHistory}}}

  Question: {{{query}}}

  Answer:`,
});

const aiHealthAssistantFlow = ai.defineFlow(
  {
    name: 'aiHealthAssistantFlow',
    inputSchema: AIHealthAssistantInputSchema,
    outputSchema: AIHealthAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
