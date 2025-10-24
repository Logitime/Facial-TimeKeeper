import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AreasPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Area Settings</h1>
        <p className="text-muted-foreground">Manage physical areas and zones.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>All Areas</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Area management coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
}
