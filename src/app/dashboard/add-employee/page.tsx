import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AddEmployeePage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Add Employee</h1>
        <p className="text-muted-foreground">Add a new employee to the system.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Employee Details</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Employee form coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
}
