
"use client";

import { useState, useEffect, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import { employees, type Employee } from "@/lib/data";

type ScanStatus = "idle" | "scanning" | "detected" | "error";

export function useKiosk() {
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isOnline, setIsOnline] = useState(true);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [scanStatus, setScanStatus] = useState<ScanStatus>("idle");
  const [detectedEmployee, setDetectedEmployee] = useState<Employee | null>(null);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    if (typeof window !== "undefined") {
      setIsOnline(navigator.onLine);
      window.addEventListener("online", handleOnline);
      window.addEventListener("offline", handleOffline);
    }
    
    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("online", handleOnline);
        window.removeEventListener("offline", handleOffline);
      }
    };
  }, []);

  const startCamera = async () => {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setIsCameraOn(true);
          setScanStatus("scanning");
          simulateScan();
        }
      } catch (error) {
        console.error("Error accessing camera:", error);
        setScanStatus("error");
        toast({
          variant: "destructive",
          title: "Camera Error",
          description: "Could not access the camera. Please check permissions.",
        });
      }
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
      setIsCameraOn(false);
      setScanStatus("idle");
      setDetectedEmployee(null);
    }
  };

  const simulateScan = () => {
    setTimeout(() => {
      // In a real app, this would be a result from a Face Recognition API
      const randomEmployee = employees[Math.floor(Math.random() * employees.length)];
      setDetectedEmployee(randomEmployee);
      setScanStatus("detected");
    }, 3000);
  };

  const handleAttendance = (action: string) => {
    if (!detectedEmployee) return;

    toast({
      title: "Action Recorded",
      description: `${detectedEmployee.name} - ${action}. ${!isOnline ? "(Offline - will sync later)" : ""}`,
    });
    stopCamera();
  };

  return {
    isOnline,
    isCameraOn,
    scanStatus,
    detectedEmployee,
    videoRef,
    startCamera,
    stopCamera,
    handleAttendance,
  };
}
