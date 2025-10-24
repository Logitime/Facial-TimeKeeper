import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DoorOpen, Laptop, MapPin, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Settings</h1>
        <p className="text-muted-foreground">Configure system settings.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><MapPin className="h-5 w-5"/> Areas</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">Manage physical areas and zones.</p>
            <Button asChild><Link href="/dashboard/settings/areas">Manage Areas</Link></Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><DoorOpen className="h-5 w-5"/> Doors</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">Manage door access control.</p>
            <Button asChild><Link href="/dashboard/settings/doors">Manage Doors</Link></Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Laptop className="h-5 w-5"/> Kiosks</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">Manage kiosk devices.</p>
            <Button asChild><Link href="/dashboard/settings/kiosks">Manage Kiosks</Link></Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><ShieldCheck className="h-5 w-5"/> Access Control</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">Define roles and permissions for areas.</p>
            <Button asChild><Link href="/dashboard/settings/access-control">Manage Access</Link></Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
