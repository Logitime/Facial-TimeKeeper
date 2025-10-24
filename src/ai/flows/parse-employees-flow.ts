'use server';
/**
 * @fileOverview An AI flow to parse a list of employees from unstructured text.
 *
 * - parseEmployees - A function that handles the employee parsing.
 * - EmployeeListSchema - The output type for the parseEmployees function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const EmployeeSchema = z.object({
  name: z.string().describe('The full name of the employee.'),
  role: z.string().describe('The job title or role of the employee.'),
});

export const EmployeeListSchema = z.object({
  employees: z.array(EmployeeSchema),
});
export type EmployeeList = z.infer<typeof EmployeeListSchema>;

export async function parseEmployees(text: string): Promise<EmployeeList> {
  return parseEmployeesFlow(text);
}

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

const parseEmployeesFlow = ai.defineFlow(
  {
    name: 'parseEmployeesFlow',
    inputSchema: z.string(),
    outputSchema: EmployeeListSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
