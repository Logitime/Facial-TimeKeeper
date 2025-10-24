'use server';
/**
 * @fileOverview An AI flow to detect anomalies in access logs.
 *
 * - detectAnomalies - A function that handles the anomaly detection.
 */
import { ai } from '@/ai/genkit';
import { AnomalyListSchema } from '@/ai/schemas/anomaly-schema';
import type { AnomalyList } from '@/ai/schemas/anomaly-schema';
import { accessLogs, type AccessLog } from '@/lib/data';
import { z } from 'zod';

export async function detectAnomalies(logs: AccessLog[]): Promise<AnomalyList> {
  const detectAnomaliesFlow = ai.defineFlow(
    {
      name: 'detectAnomaliesFlow',
      inputSchema: z.array(z.any()),
      outputSchema: AnomalyListSchema,
    },
    async (input) => {
      const prompt = ai.definePrompt({
        name: 'detectAnomaliesPrompt',
        input: { schema: z.string() },
        output: { schema: AnomalyListSchema },
        prompt: `You are a security expert responsible for monitoring a building's access logs.
Your task is to identify any unusual or suspicious activity that could indicate a security risk.

Analyze the following access logs and identify any anomalies.
Consider these factors when evaluating the logs:
- Access attempts outside of typical working hours (e.g., late at night, early morning).
- Multiple failed access attempts in a short period for the same person or location.
- Access to high-security areas (like 'Server Room', 'Data Center') by personnel who might not typically have access.
- Employees with a 'Denied' access status attempting entry.
- Any other patterns that seem out of the ordinary.

For each anomaly you find, provide the index of the log entry, a severity rating (low, medium, or high), and a brief reason for flagging it.

Here are the logs to analyze, in JSON format:
{{{input}}}`,
      });
      const { output } = await prompt(JSON.stringify(input));
      return output!;
    }
  );

  return detectAnomaliesFlow(logs);
}
