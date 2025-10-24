import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DoorsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Door Settings</h1>
        <p className="text-muted-foreground">Manage door access control.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>All Doors</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Door management coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
}
