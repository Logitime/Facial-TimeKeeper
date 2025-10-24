"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, ShieldAlert, AlertCircle, Sparkles, Loader } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { detectAnomalies } from "@/ai/flows/detect-anomalies-flow";
import { accessLogs, type AccessLog } from "@/lib/data";
import type { Anomaly } from "@/ai/schemas/anomaly-schema";

type AnomalyWithLog = Anomaly & { log: AccessLog };

export default function AnomalyDetectionPage() {
  const { toast } = useToast();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnomalyWithLog[]>([]);

  const handleAnalyzeLogs = async () => {
    setIsAnalyzing(true);
    setAnalysisResult([]);
    try {
      const result = await detectAnomalies(accessLogs);
      if (result && result.anomalies.length > 0) {
        const anomaliesWithLogs = result.anomalies.map(anomaly => ({
          ...anomaly,
          log: accessLogs[anomaly.logIndex]
        }));
        setAnalysisResult(anomaliesWithLogs);
        toast({
          title: "Analysis Complete",
          description: `Found ${result.anomalies.length} potential anomalies.`,
        });
      } else {
        toast({
          title: "No Anomalies Found",
          description: "The analysis completed, but no unusual activity was detected.",
        });
      }
    } catch (error) {
      console.error("AI analysis failed:", error);
      toast({
        variant: "destructive",
        title: "AI Error",
        description: "An error occurred during the log analysis.",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };
  
  useEffect(() => {
    handleAnalyzeLogs();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getSeverityIcon = (severity: "low" | "medium" | "high") => {
    switch (severity) {
      case "high":
        return <ShieldAlert className="h-4 w-4 mr-2 text-destructive" />;
      case "medium":
        return <AlertTriangle className="h-4 w-4 mr-2 text-yellow-500" />;
      case "low":
        return <AlertCircle className="h-4 w-4 mr-2 text-blue-500" />;
    }
  };

  const getSeverityBadge = (severity: "low" | "medium" | "high") => {
    return (
        <Badge variant={
            severity === 'high' ? 'destructive' :
            severity === 'medium' ? 'secondary' : 'outline'
        } className={
            severity === 'medium' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300' : ''
        }>
            {getSeverityIcon(severity)}
            {severity.charAt(0).toUpperCase() + severity.slice(1)}
        </Badge>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">AI Anomaly Detection</h1>
        <p className="text-muted-foreground">Use AI to analyze access logs and identify potential security risks.</p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Analysis Report</CardTitle>
          <Button onClick={handleAnalyzeLogs} disabled={isAnalyzing}>
            {isAnalyzing ? (
              <Loader className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-4 w-4" />
            )}
            {isAnalyzing ? "Analyzing..." : "Re-analyze Logs"}
          </Button>
        </CardHeader>
        <CardContent>
          {isAnalyzing && (
             <div className="flex flex-col items-center justify-center h-64 gap-4">
                <Loader className="h-12 w-12 animate-spin text-primary"/>
                <p className="text-muted-foreground">AI is analyzing the access logs...</p>
             </div>
          )}
          {!isAnalyzing && analysisResult.length === 0 && (
            <div className="text-center text-muted-foreground py-12">
                <p>No anomalies detected or analysis not yet run.</p>
                <p className="text-sm">Click "Re-analyze Logs" to start a new analysis.</p>
            </div>
          )}
          {!isAnalyzing && analysisResult.length > 0 && (
             <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Severity</TableHead>
                        <TableHead>Time</TableHead>
                        <TableHead>Person</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Reason</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {analysisResult.map((anomaly, index) => (
                        <TableRow key={index}>
                            <TableCell>{getSeverityBadge(anomaly.severity)}</TableCell>
                            <TableCell>{new Date(anomaly.log.time).toLocaleString()}</TableCell>
                            <TableCell>{anomaly.log.name} ({anomaly.log.personId})</TableCell>
                            <TableCell>{anomaly.log.location}</TableCell>
                            <TableCell>{anomaly.reason}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
