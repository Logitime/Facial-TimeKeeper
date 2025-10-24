"use client";

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, CheckCircle, XCircle, Filter, X } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { employees } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import React from "react";

const mockAccessLog = [
    { personId: "EMP-001", type: "Employee", time: "2024-07-28 08:00:55", location: "Main Entrance", status: "Granted" },
    { personId: "EMP-005", type: "Employee", time: "2024-07-28 08:02:10", location: "Server Room", status: "Denied" },
    { personId: "VIS-101", type: "Visitor", time: "2024-07-28 10:30:12", location: "Main Entrance", status: "Granted" },
    { personId: "CON-201", type: "Contractor", time: "2024-07-28 11:05:30", location: "Data Center", status: "Granted" },
];

export default function AccessControlLogPage() {
  const [date, setDate] = React.useState<Date>();

  const getPersonDetails = (id: string, type: string) => {
    if (type === 'Employee') return employees.find(e => e.id === id);
    // In a real app, you would also fetch visitors and contractors
    return { name: id, imageId: '' };
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Access Control Log</h1>
        <p className="text-muted-foreground">History of all access events, including granted and denied attempts.</p>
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
        <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
                    {date ? format(date, "PPP") : <span>Pick a date</span>}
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
                    <SelectValue placeholder="Filter by Person Type" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="employee">Employee</SelectItem>
                    <SelectItem value="visitor">Visitor</SelectItem>
                    <SelectItem value="contractor">Contractor</SelectItem>
                </SelectContent>
            </Select>
             <Select>
                <SelectTrigger>
                    <SelectValue placeholder="Filter by Status" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="granted">Granted</SelectItem>
                    <SelectItem value="denied">Denied</SelectItem>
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
                    <TableHead>Person</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Status</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {mockAccessLog.map((log, index) => {
                    const person = getPersonDetails(log.personId, log.type);
                    const image = PlaceHolderImages.find(p => p.id === person?.imageId);
                    return (
                        <TableRow key={index}>
                            <TableCell>
                                <div className="flex items-center gap-4">
                                     <Avatar className="h-9 w-9">
                                        {image && <AvatarImage src={image.imageUrl} alt={person?.name || ''} data-ai-hint={image.imageHint} />}
                                        <AvatarFallback>{person?.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-medium">{person?.name}</p>
                                        <p className="text-sm text-muted-foreground">{log.personId}</p>
                                    </div>
                                </div>
                            </TableCell>
                            <TableCell>{log.time}</TableCell>
                            <TableCell>{log.location}</TableCell>
                            <TableCell>
                                {log.status === 'Granted' ? (
                                    <span className="flex items-center text-green-600"><CheckCircle className="mr-2 h-4 w-4"/> Granted</span>
                                ) : (
                                    <span className="flex items-center text-destructive"><XCircle className="mr-2 h-4 w-4"/> Denied</span>
                                )}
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
