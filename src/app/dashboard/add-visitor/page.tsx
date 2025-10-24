import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AddVisitorPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Add Visitor</h1>
        <p className="text-muted-foreground">Register a new visitor.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Visitor Details</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Visitor form coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
}
