"use client";

import {
  Coffee,
  LogIn,
  LogOut,
  UserCheck,
  Video,
  VideoOff,
  Wifi,
  WifiOff,
} from "lucide-react";
import { useKiosk } from "@/hooks/use-kiosk";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FacialTimeKeeperLogo } from "./facial-timekeeper-logo";
import { Skeleton } from "./ui/skeleton";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function KioskPanel() {
  const {
    isOnline,
    isCameraOn,
    scanStatus,
    detectedEmployee,
    videoRef,
    startCamera,
    stopCamera,
    handleAttendance,
  } = useKiosk();
  
  const employeeImage = PlaceHolderImages.find(p => p.id === detectedEmployee?.imageId);

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center p-4 sm:p-8">
      <Badge variant={isOnline ? "secondary" : "destructive"} className="absolute top-4 left-4">
        {isOnline ? <Wifi className="mr-2 h-4 w-4" /> : <WifiOff className="mr-2 h-4 w-4" />}
        {isOnline ? "Online" : "Offline Mode"}
      </Badge>

      <div className="flex flex-col items-center text-center">
        <FacialTimeKeeperLogo className="mb-4 h-16 w-16 text-primary" />
        <h1 className="text-4xl font-bold tracking-tight font-headline">Facial TimeKeeper</h1>
        <p className="text-muted-foreground mt-2 font-code">Time & Attendance Kiosk</p>
      </div>
      
      <Card className="mt-8 w-full max-w-2xl overflow-hidden shadow-2xl">
        <CardContent className="p-2 sm:p-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-secondary">
            {!isCameraOn ? (
              <div className="flex h-full w-full flex-col items-center justify-center">
                <VideoOff className="h-24 w-24 text-muted-foreground" />
                <p className="mt-4 text-muted-foreground">Camera is off</p>
              </div>
            ) : (
              <>
                <video ref={videoRef} autoPlay playsInline muted className="h-full w-full object-cover" />
                {scanStatus === 'scanning' && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                        <div className="h-3/4 w-3/4 animate-pulse rounded-full border-4 border-dashed border-primary" />
                        <p className="absolute bottom-4 text-white">Scanning for face...</p>
                    </div>
                )}
              </>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="mt-8 w-full max-w-2xl text-center">
        {scanStatus === 'idle' && <Button size="lg" onClick={startCamera}><Video className="mr-2"/>Start Scan</Button>}
        {scanStatus === 'scanning' && <p className="text-lg animate-pulse font-medium text-primary">Identifying...</p>}
        {scanStatus === 'error' && <p className="text-lg font-medium text-destructive">Could not start camera.</p>}
        
        {scanStatus === 'detected' && detectedEmployee && (
            <div className="animate-in fade-in zoom-in-95 space-y-4">
                <div className="flex flex-col items-center gap-4">
                    <Avatar className="h-24 w-24 border-4 border-primary">
                        {employeeImage && <AvatarImage src={employeeImage.imageUrl} alt={detectedEmployee.name} data-ai-hint={employeeImage.imageHint} />}
                        <AvatarFallback><Skeleton className="h-full w-full rounded-full" /></AvatarFallback>
                    </Avatar>
                    <div>
                        <h2 className="text-3xl font-bold font-headline">{detectedEmployee.name}</h2>
                        <p className="text-muted-foreground font-code">ID: {detectedEmployee.id}</p>
                    </div>
                </div>
                <Badge className="bg-green-500 text-white hover:bg-green-600">
                    <UserCheck className="mr-2 h-4 w-4"/> Access Granted
                </Badge>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
                    <Button variant="secondary" size="lg" className="h-20 text-lg" onClick={() => handleAttendance('Clock In')}><LogIn className="mr-2"/>Clock In</Button>
                    <Button variant="secondary" size="lg" className="h-20 text-lg" onClick={() => handleAttendance('Clock Out')}><LogOut className="mr-2"/>Clock Out</Button>
                    <Button variant="secondary" size="lg" className="h-20 text-lg" onClick={() => handleAttendance('Start Break')}><Coffee className="mr-2"/>Start Break</Button>
                    <Button variant="secondary" size="lg" className="h-20 text-lg" onClick={() => handleAttendance('End Break')}><Coffee className="mr-2"/>End Break</Button>
                </div>
                <Button variant="link" onClick={stopCamera} className="mt-4">Not you? Scan again.</Button>
            </div>
        )}
      </div>
    </div>
  );
}
