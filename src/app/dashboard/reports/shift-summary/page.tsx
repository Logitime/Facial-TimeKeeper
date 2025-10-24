import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const mockShifts = [
    { name: "Morning Shift (08:00 - 16:00)", assigned: 15, onTime: 14, late: 1, absent: 0 },
    { name: "Evening Shift (16:00 - 00:00)", assigned: 12, onTime: 12, late: 0, absent: 0 },
    { name: "Night Shift (00:00 - 08:00)", assigned: 10, onTime: 9, late: 0, absent: 1 },
];

export default function ShiftSummaryReportPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Shift Summary</h1>
        <p className="text-muted-foreground">Overview of shift coverage and employee adherence to scheduled times.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Report Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Shift</TableHead>
                    <TableHead>Assigned</TableHead>
                    <TableHead>On-Time</TableHead>
                    <TableHead>Late</TableHead>
                    <TableHead>Absent</TableHead>
                    <TableHead>Adherence</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {mockShifts.map((shift, index) => {
                    const adherence = ((shift.onTime / shift.assigned) * 100).toFixed(0) + '%';
                    return (
                        <TableRow key={index}>
                            <TableCell className="font-medium">{shift.name}</TableCell>
                            <TableCell>{shift.assigned}</TableCell>
                            <TableCell className="text-green-600">{shift.onTime}</TableCell>
                            <TableCell className="text-yellow-600">{shift.late}</TableCell>
                            <TableCell className="text-destructive">{shift.absent}</TableCell>
                            <TableCell>
                                <Badge variant={parseInt(adherence) > 95 ? "secondary" : "outline" } className={parseInt(adherence) > 95 ? "bg-green-200 text-green-800" : "border-yellow-500"}>
                                    {adherence}
                                </Badge>
                            </TableCell>
                        </TableRow>
                    )
                })}
            </TableBody>
          </Table>
        </CardContent>
        <CardFooter className="flex justify-end">
            <Button>
                <Download className="mr-2 h-4 w-4" />
                Download Report
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
