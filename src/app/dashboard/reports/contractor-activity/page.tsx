"use client";

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Filter, X, Calendar as CalendarIcon } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { contractors } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import React from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const mockContractorActivity = [
    { contractorId: 'CON-201', date: '2024-07-28', hours: 8, project: "Firewall Upgrade" },
    { contractorId: 'CON-202', date: '2024-07-28', hours: 6, project: "Lobby Renovation" },
];

export default function ContractorActivityReportPage() {
  const [date, setDate] = React.useState<Date>();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Contractor Activity Report</h1>
        <p className="text-muted-foreground">Tracks active hours and project access for all contractors.</p>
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
                    <SelectValue placeholder="Filter by Project" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All Projects</SelectItem>
                    <SelectItem value="Firewall Upgrade">Firewall Upgrade</SelectItem>
                    <SelectItem value="Lobby Renovation">Lobby Renovation</SelectItem>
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
                        <TableHead>Contractor</TableHead>
                        <TableHead>Company</TableHead>
                        <TableHead>Project</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead className="text-right">Hours Worked</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {mockContractorActivity.map(log => {
                        const contractor = contractors.find(c => c.id === log.contractorId);
                        if (!contractor) return null;
                        const image = PlaceHolderImages.find(p => p.id === contractor.imageId);
                        return (
                            <TableRow key={log.contractorId}>
                                <TableCell>
                                    <div className="flex items-center gap-4">
                                        <Avatar>
                                            {image && <AvatarImage src={image.imageUrl} alt={contractor.name} data-ai-hint={image.imageHint} />}
                                            <AvatarFallback>{contractor.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p className="font-medium">{contractor.name}</p>
                                            <p className="text-sm text-muted-foreground">{contractor.id}</p>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>{contractor.company}</TableCell>
                                <TableCell>{log.project}</TableCell>
                                <TableCell>{log.date}</TableCell>
                                <TableCell className="text-right">{log.hours}</TableCell>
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
