import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function KiosksPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Kiosk Settings</h1>
        <p className="text-muted-foreground">Manage kiosk devices.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>All Kiosks</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Kiosk management coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
}
