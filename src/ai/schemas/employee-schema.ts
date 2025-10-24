import { z } from 'zod';

const EmployeeSchema = z.object({
  name: z.string().describe('The full name of the employee.'),
  role: z.string().describe('The job title or role of the employee.'),
});

export const EmployeeListSchema = z.object({
  employees: z.array(EmployeeSchema),
});
export type EmployeeList = z.infer<typeof EmployeeListSchema>;
