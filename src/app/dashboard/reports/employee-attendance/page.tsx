"use client";

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Filter, X, Calendar as CalendarIcon } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { employees, departments } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format, differenceInMinutes, parse } from "date-fns";
import { cn } from "@/lib/utils";
import React from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const mockAttendance = employees.map(e => ({
  employeeId: e.id,
  date: "2024-07-29",
  clockIn: e.clockIn,
  clockOut: e.clockOut,
}));

function calculateTotalHours(clockIn: string | undefined, clockOut: string | undefined, date: string): string {
    if (!clockIn || !clockOut) return "N/A";
    try {
        const clockInTime = parse(`${date} ${clockIn}`, "yyyy-MM-dd HH:mm", new Date());
        const clockOutTime = parse(`${date} ${clockOut}`, "yyyy-MM-dd HH:mm", new Date());
        const diff = differenceInMinutes(clockOutTime, clockInTime);
        if (diff < 0) return "N/A";
        const hours = Math.floor(diff / 60);
        const minutes = diff % 60;
        return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
    } catch (error) {
        return "N/A";
    }
}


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
                    {departments.map((department) => (
                        <SelectItem key={department} value={department}>{department}</SelectItem>
                    ))}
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
                    const totalHours = calculateTotalHours(log.clockIn, log.clockOut, log.date);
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
                            <TableCell>{log.clockIn || 'N/A'}</TableCell>
                            <TableCell>{log.clockOut || 'N/A'}</TableCell>
                            <TableCell className="text-right">{totalHours}</TableCell>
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
