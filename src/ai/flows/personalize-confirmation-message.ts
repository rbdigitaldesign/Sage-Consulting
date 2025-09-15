
'use server';
/**
 * @fileOverview A flow to personalize contact form confirmation messages based on the user's selected audience segment and message content.
 *
 * - personalizeConfirmationMessage - A function that handles the confirmation message personalization.
 * - PersonalizeConfirmationMessageInput - The input type for the personalizeConfirmationMessage function.
 * - PersonalizeConfirmationMessageOutput - The return type for the personalizeConfirmationMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizeConfirmationMessageInputSchema = z.object({
  audienceSegment: z
    .string()
    .describe('The audience segment selected by the user (e.g., Corporate, NFP).'),
  messageContent: z.string().describe('The content of the message submitted by the user.'),
});
export type PersonalizeConfirmationMessageInput = z.infer<
  typeof PersonalizeConfirmationMessageInputSchema
>;

const PersonalizeConfirmationMessageOutputSchema = z.object({
  personalizedMessage: z
    .string()
    .describe('The personalized confirmation message tailored to the user.'),
});
export type PersonalizeConfirmationMessageOutput = z.infer<
  typeof PersonalizeConfirmationMessageOutputSchema
>;

export async function personalizeConfirmationMessage(
  input: PersonalizeConfirmationMessageInput
): Promise<PersonalizeConfirmationMessageOutput> {
  return personalizeConfirmationMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizeConfirmationMessagePrompt',
  input: {schema: PersonalizeConfirmationMessageInputSchema},
  output: {schema: PersonalizeConfirmationMessageOutputSchema},
  prompt: `You are an expert marketing copywriter. You will generate a personalized confirmation message for a user who has submitted a contact form.

The response should be exactly this, with no modifications:

Our team is already reviewing your enquiry and will be in touch soon to arrange a time to connect.`,
});

const personalizeConfirmationMessageFlow = ai.defineFlow(
  {
    name: 'personalizeConfirmationMessageFlow',
    inputSchema: PersonalizeConfirmationMessageInputSchema,
    outputSchema: PersonalizeConfirmationMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
