'use server';
/**
 * @fileOverview An AI flow to parse a list of employees from unstructured text.
 *
 * - parseEmployees - A function that handles the employee parsing.
 */

import { ai } from '@/ai/genkit';
import { EmployeeListSchema } from '@/ai/schemas/employee-schema';
import type { EmployeeList } from '@/ai/schemas/employee-schema';
import { z } from 'zod';


export async function parseEmployees(text: string): Promise<EmployeeList> {
  const parseEmployeesFlow = ai.defineFlow(
    {
      name: 'parseEmployeesFlow',
      inputSchema: z.string(),
      outputSchema: EmployeeListSchema,
    },
    async (input) => {
       const prompt = ai.definePrompt({
        name: 'parseEmployeesPrompt',
        input: { schema: z.string() },
        output: { schema: EmployeeListSchema },
        prompt: `You are an expert at parsing structured data from unstructured text.
A user will provide a list of employees and their roles.
Extract the name and role for each employee.
The list might be comma-separated, hyphen-separated, or use other formats.

Here is the text to parse:
{{{input}}}`,
      });

      const { output } = await prompt(input);
      return output!;
    }
  );

  return parseEmployeesFlow(text);
}
