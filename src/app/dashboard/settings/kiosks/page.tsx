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

const kioskSchema = z.object({
  name: z.string().min(1, "Kiosk name is required"),
  area: z.string().min(1, "Please select an area"),
});

type KioskFormValues = z.infer<typeof kioskSchema>;

const mockAreas = [
  { id: "1", name: "Main Lobby" },
  { id: "2", name: "Warehouse A" },
  { id: "3", name: "Cafeteria" },
];

const mockKiosks = [
  { id: "1", name: "Lobby Kiosk 1", area: "Main Lobby" },
  { id: "2", name: "Warehouse Entrance Kiosk", area: "Warehouse A" },
];

export default function KiosksPage() {
  const { toast } = useToast();
  const form = useForm<KioskFormValues>({
    resolver: zodResolver(kioskSchema),
    defaultValues: {
      name: "",
      area: "",
    },
  });

  function onSubmit(data: KioskFormValues) {
    console.log(data);
    toast({
      title: "Kiosk Added",
      description: `Kiosk "${data.name}" has been added.`,
    });
    form.reset();
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Kiosk Settings</h1>
        <p className="text-muted-foreground">Manage kiosk devices.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Add New Kiosk</CardTitle>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Kiosk Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Lobby Kiosk" {...field} />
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
                          <SelectValue placeholder="Select an area for the kiosk" />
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
              <Button type="submit">Save Kiosk</Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>All Kiosks</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Kiosk Name</TableHead>
                <TableHead>Area</TableHead>
                <TableHead className="w-[100px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockKiosks.map((kiosk) => (
                <TableRow key={kiosk.id}>
                  <TableCell className="font-medium">{kiosk.name}</TableCell>
                  <TableCell>{kiosk.area}</TableCell>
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