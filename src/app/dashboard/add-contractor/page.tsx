
"use client";

import { z } from "zod";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Trash2, Sparkles, CalendarIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { projects } from "@/lib/data";
import { Textarea } from "@/components/ui/textarea";
import { parseEmployees } from "@/ai/flows/parse-employees-flow";
import React from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const contractorEmployeeSchema = z.object({
  name: z.string().min(1, "Employee name is required"),
  role: z.string().min(1, "Employee role is required"),
});

const contractorFormSchema = z.object({
  companyName: z.string().min(1, "Company name is required"),
  project: z.string().min(1, "Project is required"),
  startDate: z.date({ required_error: "Start date is required" }),
  endDate: z.date({ required_error: "End date is required" }),
  accessRole: z.string().min(1, "Access role is required"),
  allowedEmployees: z.coerce.number().min(1, "Must allow at least one employee"),
  employees: z.array(contractorEmployeeSchema).min(1, "At least one employee is required"),
  employeePaste: z.string().optional(),
});

type ContractorFormValues = z.infer<typeof contractorFormSchema>;

export default function AddContractorPage() {
  const { toast } = useToast();
  const [isParsing, setIsParsing] = React.useState(false);
  const form = useForm<ContractorFormValues>({
    resolver: zodResolver(contractorFormSchema),
    defaultValues: {
      companyName: "",
      project: "",
      accessRole: "Project-specific",
      allowedEmployees: 1,
      employees: [{ name: "", role: "" }],
      employeePaste: "",
    },
  });

  const { fields, append, remove, replace } = useFieldArray({
    control: form.control,
    name: "employees",
  });

  async function handleParseEmployees() {
    const employeeText = form.getValues("employeePaste");
    if (!employeeText) {
      toast({
        variant: "destructive",
        title: "No text to parse",
        description: "Please paste the employee list into the text area first.",
      });
      return;
    }
    setIsParsing(true);
    try {
      const result = await parseEmployees(employeeText);
      if (result && result.employees.length > 0) {
        replace(result.employees);
        toast({
            title: "Employees Parsed",
            description: `${result.employees.length} employees have been added to the list.`
        })
      } else {
         toast({
            variant: "destructive",
            title: "Parsing Failed",
            description: "Could not parse employees from the text provided.",
        })
      }
    } catch (error) {
      console.error("AI parsing failed:", error);
      toast({
        variant: "destructive",
        title: "AI Error",
        description: "An error occurred while parsing the employee list.",
      });
    } finally {
      setIsParsing(false);
    }
  }

  function onSubmit(data: ContractorFormValues) {
    console.log(data);
    toast({
      title: "Contractor Added",
      description: `Contractor ${data.companyName} and their employees have been added.`,
    });
    form.reset();
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Add Contractor</h1>
        <p className="text-muted-foreground">Add a new contractor and their employees.</p>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Contractor Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                    control={form.control}
                    name="companyName"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Company Name</FormLabel>
                        <FormControl>
                        <Input placeholder="e.g., BuildCo" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="project"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Project</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                            <SelectTrigger>
                            <SelectValue placeholder="Select a project" />
                            </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            {projects.map((project) => (
                            <SelectItem key={project} value={project}>{project}</SelectItem>
                            ))}
                        </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="startDate"
                    render={({ field }) => (
                    <FormItem className="flex flex-col">
                        <FormLabel>Contract Start Date</FormLabel>
                        <Popover>
                        <PopoverTrigger asChild>
                            <FormControl>
                            <Button
                                variant={"outline"}
                                className={cn(
                                "pl-3 text-left font-normal",
                                !field.value && "text-muted-foreground"
                                )}
                            >
                                {field.value ? (
                                format(field.value, "PPP")
                                ) : (
                                <span>Pick a date</span>
                                )}
                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                            </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) =>
                                date < new Date("1900-01-01")
                            }
                            initialFocus
                            />
                        </PopoverContent>
                        </Popover>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="endDate"
                    render={({ field }) => (
                    <FormItem className="flex flex-col">
                        <FormLabel>Contract End Date</FormLabel>
                        <Popover>
                        <PopoverTrigger asChild>
                            <FormControl>
                            <Button
                                variant={"outline"}
                                className={cn(
                                "pl-3 text-left font-normal",
                                !field.value && "text-muted-foreground"
                                )}
                            >
                                {field.value ? (
                                format(field.value, "PPP")
                                ) : (
                                <span>Pick a date</span>
                                )}
                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                            </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) =>
                                date < new Date("1900-01-01")
                            }
                            initialFocus
                            />
                        </PopoverContent>
                        </Popover>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="accessRole"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Access Role</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                            <SelectTrigger>
                            <SelectValue placeholder="Select an access role" />
                            </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            <SelectItem value="General">General Access</SelectItem>
                            <SelectItem value="Restricted">Restricted Access</SelectItem>
                            <SelectItem value="Project-specific">Project-specific Access</SelectItem>
                        </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="allowedEmployees"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Allowed Employees</FormLabel>
                        <FormControl>
                        <Input type="number" placeholder="e.g., 10" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
              </div>
            </CardContent>
          </Card>

           <Card>
            <CardHeader>
              <CardTitle>Parse Employees with AI</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <FormField
                control={form.control}
                name="employeePaste"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Paste Employee List</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Paste a list of employees and their roles here. For example:&#10;John Smith, Electrician&#10;Jane Doe - Project Manager&#10;Sam Brown (Carpenter)" 
                        {...field} 
                        rows={5}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="button" onClick={handleParseEmployees} disabled={isParsing}>
                <Sparkles className="mr-2 h-4 w-4" />
                {isParsing ? "Parsing..." : "Parse with AI"}
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Contractor Employees</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee Name</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {fields.map((field, index) => (
                    <TableRow key={field.id}>
                      <TableCell>
                        <FormField
                          control={form.control}
                          name={`employees.${index}.name`}
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <Input placeholder="e.g., John Doe" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </TableCell>
                      <TableCell>
                         <FormField
                          control={form.control}
                          name={`employees.${index}.role`}
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <Input placeholder="e.g., Electrician" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </TableCell>
                      <TableCell>
                        <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)} disabled={fields.length <= 1}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <Button type="button" variant="outline" size="sm" className="mt-4" onClick={() => append({ name: "", role: "" })}>
                Add Another Employee
              </Button>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => form.reset()}>Cancel</Button>
                <Button type="submit">Save Contractor</Button>
            </CardFooter>
          </Card>
        </form>
      </Form>
    </div>
  );
}
