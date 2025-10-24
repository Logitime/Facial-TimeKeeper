"use client";

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Filter, X, Calendar as CalendarIcon } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { employees } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import React from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const mockAttendance = [
    { employeeId: "EMP-001", date: "2024-07-28", clockIn: "08:01", clockOut: "16:05", totalHours: "8.07" },
    { employeeId: "EMP-002", date: "2024-07-28", clockIn: "09:00", clockOut: "17:03", totalHours: "8.05" },
    { employeeId: "EMP-003", date: "2024-07-28", clockIn: "07:55", clockOut: "15:00", totalHours: "7.08" },
    { employeeId: "EMP-004", date: "2024-07-28", clockIn: "08:05", clockOut: "16:10", totalHours: "8.08" },
    { employeeId: "EMP-005", date: "2024-07-28", clockIn: "N/A", clockOut: "N/A", totalHours: "0" },
]

export default function EmployeeAttendanceReportPage() {
  const [date, setDate] = React.useState<Date>();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Employee Attendance Report</h1>
        <p className="text-muted-foreground">Detailed log of employee clock-in and clock-out times.</p>
      </div>
      
      <Card>
        <CardHeader>
            <div className="flex items-center justify-between">
                <CardTitle>Filters</CardTitle>
                <div className="flex items-center gap-2">
                    <Button variant="outline"><Filter className="mr-2 h-4 w-4" /> Apply Filters</Button>
                    <Button variant="ghost"><X className="mr-2 h-4 w-4" /> Clear</Button>
                </div>
            </div>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
             <Popover>
                <PopoverTrigger asChild>
                <Button
                    variant={"outline"}
                    className={cn(
                    "w-full justify-start text-left font-normal",
                    !date && "text-muted-foreground"
                    )}
                >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : <span>Pick a date range</span>}
                </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                />
                </PopoverContent>
            </Popover>
            <Select>
                <SelectTrigger>
                    <SelectValue placeholder="Filter by Department" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    <SelectItem value="Engineering">Engineering</SelectItem>
                    <SelectItem value="Marketing">Marketing</SelectItem>
                    <SelectItem value="Human Resources">Human Resources</SelectItem>
                    <SelectItem value="Operations">Operations</SelectItem>
                </SelectContent>
            </Select>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Report Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Clock In</TableHead>
                    <TableHead>Clock Out</TableHead>
                    <TableHead className="text-right">Total Hours</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {mockAttendance.map(log => {
                    const employee = employees.find(e => e.id === log.employeeId);
                    if (!employee) return null;
                    const image = PlaceHolderImages.find(p => p.id === employee.imageId);
                    return (
                        <TableRow key={log.employeeId}>
                            <TableCell>
                                <div className="flex items-center gap-4">
                                    <Avatar>
                                        {image && <AvatarImage src={image.imageUrl} alt={employee.name} data-ai-hint={image.imageHint} />}
                                        <AvatarFallback>{employee.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-medium">{employee.name}</p>
                                        <p className="text-sm text-muted-foreground">{employee.id}</p>
                                    </div>
                                </div>
                            </TableCell>
                            <TableCell>{log.date}</TableCell>
                            <TableCell>{log.clockIn}</TableCell>
                            <TableCell>{log.clockOut}</TableCell>
                            <TableCell className="text-right">{log.totalHours}</TableCell>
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
