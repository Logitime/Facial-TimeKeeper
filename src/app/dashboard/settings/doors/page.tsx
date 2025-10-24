"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { Edit, Trash2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const doorSchema = z.object({
  name: z.string().min(1, "Door name is required"),
  area: z.string().min(1, "Please select an area"),
});

type DoorFormValues = z.infer<typeof doorSchema>;

const mockAreas = [
  { id: "1", name: "Main Lobby" },
  { id: "2", name: "Warehouse A" },
  { id: "3", name: "Second Floor Offices" },
];

const mockDoors = [
  { id: "1", name: "Front Entrance", area: "Main Lobby" },
  { id: "2", name: "Warehouse Loading Bay", area: "Warehouse A" },
  { id: "3", name: "CEO Office", area: "Second Floor Offices" },
];

export default function DoorsPage() {
  const { toast } = useToast();
  const form = useForm<DoorFormValues>({
    resolver: zodResolver(doorSchema),
    defaultValues: {
      name: "",
      area: "",
    },
  });

  function onSubmit(data: DoorFormValues) {
    console.log(data);
    toast({
      title: "Door Added",
      description: `Door "${data.name}" has been added.`,
    });
    form.reset();
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Door Settings</h1>
        <p className="text-muted-foreground">Manage door access control.</p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Add New Door</CardTitle>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Door Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Front Entrance" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="area"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Area</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select an area for the door" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {mockAreas.map(area => (
                          <SelectItem key={area.id} value={area.name}>{area.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => form.reset()}>Cancel</Button>
              <Button type="submit">Save Door</Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>All Doors</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Door Name</TableHead>
                <TableHead>Area</TableHead>
                <TableHead className="w-[100px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockDoors.map((door) => (
                <TableRow key={door.id}>
                  <TableCell className="font-medium">{door.name}</TableCell>
                  <TableCell>{door.area}</TableCell>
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