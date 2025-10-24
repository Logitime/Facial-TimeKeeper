import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ShiftsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Shift Management</h1>
        <p className="text-muted-foreground">Manage employee shifts.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>All Shifts</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Shift management coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
}
