import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AddContractorPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Add Contractor</h1>
        <p className="text-muted-foreground">Add a new contractor and their employees.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Contractor Details</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Contractor form coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
}
