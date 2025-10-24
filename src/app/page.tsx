import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { AppWindow, Tv } from 'lucide-react';
import { FacialTimeKeeperLogo } from '@/components/facial-timekeeper-logo';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 text-center bg-background">
      <div className="flex flex-col items-center text-center">
        <FacialTimeKeeperLogo className="mb-4 h-20 w-20 text-primary" />
        <h1 className="text-5xl font-bold tracking-tight font-headline">Facial TimeKeeper</h1>
        <p className="text-muted-foreground mt-4 max-w-xl">
          A modern, secure, and efficient time attendance and access control system using facial recognition technology.
        </p>
      </div>

      <div className="mt-12 flex flex-col sm:flex-row items-center gap-4">
        <Button asChild size="lg">
          <Link href="/kiosk">
            <Tv className="mr-2 h-5 w-5" />
            Launch Kiosk
          </Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/dashboard">
            <AppWindow className="mr-2 h-5 w-5" />
            Admin Dashboard
          </Link>
        </Button>
      </div>
    </main>
  );
}
