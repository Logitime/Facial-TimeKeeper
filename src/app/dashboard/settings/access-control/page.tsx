
"use client";

import { z } from "zod";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { Edit, Trash2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

const accessPolicySchema = z.object({
  role: z.string().min(1, "Role is required"),
  areas: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one area.",
  }),
});

type AccessPolicyFormValues = z.infer<typeof accessPolicySchema>;

const mockRoles = [
  { id: "role-1", name: "Engineering" },
  { id: "role-2", name: "Marketing" },
  { id: "role-3", name: "Human Resources" },
  { id: "role-4", name: "Operations" },
  { id: "role-5", name: "All Employees" },
];

const mockAreas = [
  { id: "area-1", name: "Main Lobby" },
  { id: "area-2", name: "Warehouse A" },
  { id: "area-3", name: "Second Floor Offices" },
  { id: "area-4", name: "Server Room" },
  { id: "area-5", name: "Data Center" },
];

const mockPolicies = [
  { id: "1", role: "Engineering", areas: ["Main Lobby", "Second Floor Offices", "Server Room"] },
  { id: "2", role: "Operations", areas: ["Main Lobby", "Warehouse A", "Data Center"] },
];

export default function AccessControlPage() {
  const { toast } = useToast();
  const form = useForm<AccessPolicyFormValues>({
    resolver: zodResolver(accessPolicySchema),
    defaultValues: {
      role: "",
      areas: [],
    },
  });

  function onSubmit(data: AccessPolicyFormValues) {
    console.log(data);
    toast({
      title: "Access Policy Saved",
      description: `Policy for role "${data.role}" has been saved.`,
    });
    form.reset();
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Access Control Settings</h1>
        <p className="text-muted-foreground">Define roles and their access permissions for different areas.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Create/Edit Access Policy</CardTitle>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="role"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Role / Department</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a role to configure" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {mockRoles.map(role => (
                          <SelectItem key={role.id} value={role.name}>{role.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="areas"
                render={() => (
                  <FormItem>
                    <div className="mb-4">
                      <FormLabel className="text-base">Allowed Areas</FormLabel>
                    </div>
                    <div className="space-y-2">
                    {mockAreas.map((area) => (
                      <FormField
                        key={area.id}
                        control={form.control}
                        name="areas"
                        render={({ field }) => {
                          return (
                            <FormItem
                              key={area.id}
                              className="flex flex-row items-start space-x-3 space-y-0"
                            >
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(area.id)}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([...(field.value || []), area.id])
                                      : field.onChange(
                                          field.value?.filter(
                                            (value) => value !== area.id
                                          )
                                        )
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="font-normal">
                                {area.name}
                              </FormLabel>
                            </FormItem>
                          )
                        }}
                      />
                    ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => form.reset()}>Cancel</Button>
              <Button type="submit">Save Policy</Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Existing Policies</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Role</TableHead>
                <TableHead>Allowed Areas</TableHead>
                <TableHead className="w-[100px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockPolicies.map((policy) => (
                <TableRow key={policy.id}>
                  <TableCell className="font-medium">{policy.role}</TableCell>
                  <TableCell>{policy.areas.join(', ')}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
