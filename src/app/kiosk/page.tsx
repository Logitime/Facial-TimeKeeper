import Link from 'next/link';
import { KioskPanel } from '@/components/kiosk-panel';
import { Button } from '@/components/ui/button';
import { AppWindow } from 'lucide-react';

export default function KioskPage() {
  return (
    <main className="relative min-h-screen">
      <KioskPanel />
      <Button asChild variant="ghost" className="absolute bottom-4 right-4 text-muted-foreground">
        <Link href="/dashboard">
          <AppWindow className="mr-2 h-4 w-4" />
          Admin Dashboard
        </Link>
      </Button>
    </main>
  );
}
