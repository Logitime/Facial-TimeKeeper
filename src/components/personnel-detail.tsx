"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { format } from "date-fns"
import { Calendar as CalendarIcon, CheckCircle, XCircle } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Badge } from "./ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs"

type Person = {
  id: string;
  name: string;
  imageId: string;
  [key: string]: any;
};

type PersonnelDetailProps = {
  person: Person | undefined;
  personType: string;
  details: { label: string; value: keyof Person }[];
};

const chartData = [
  { month: "January", hours: 186 },
  { month: "February", hours: 170 },
  { month: "March", hours: 200 },
  { month: "April", hours: 180 },
  { month: "May", hours: 190 },
  { month: "June", hours: 200 },
]

const chartConfig = {
  hours: {
    label: "Hours",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig

const mockAccessLog = [
    { time: "2024-07-29 08:00:55", location: "Main Entrance", status: "Granted" },
    { time: "2024-07-29 12:05:10", location: "Cafeteria", status: "Granted" },
    { time: "2024-07-29 12:35:12", location: "Cafeteria", status: "Granted" },
    { time: "2024-07-29 16:30:00", location: "Main Entrance", status: "Granted" },
];


export function PersonnelDetail({ person, personType, details }: PersonnelDetailProps) {
  const [date, setDate] = React.useState<Date>()
  
  if (!person) {
    return <div>{personType} not found.</div>
  }

  const image = PlaceHolderImages.find(p => p.id === person.imageId);

  return (
    <div className="flex flex-col gap-6">
       <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">{person.name}</h1>
        <p className="text-muted-foreground">Detailed profile and activity for {person.name}.</p>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>Personnel Details</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center gap-6">
             <Avatar className="h-24 w-24">
                {image && <AvatarImage src={image.imageUrl} alt={person.name} data-ai-hint={image.imageHint} />}
                <AvatarFallback>{person.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                {details.map(detail => (
                    <div key={detail.label}>
                        <p className="text-sm font-medium text-muted-foreground">{detail.label}</p>
                        <p>{person[detail.value]}</p>
                    </div>
                ))}
            </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Attendance Overview</CardTitle>
        </CardHeader>
        <CardContent>
           <Tabs defaultValue="monthly">
            <TabsList>
                <TabsTrigger value="weekly">Weekly</TabsTrigger>
                <TabsTrigger value="monthly">Monthly</TabsTrigger>
                <TabsTrigger value="yearly">Yearly</TabsTrigger>
            </TabsList>
            <TabsContent value="weekly">
                <p className="text-muted-foreground p-8 text-center">Weekly chart coming soon.</p>
            </TabsContent>
            <TabsContent value="monthly" className="pt-4">
                 <ChartContainer config={chartConfig}>
                    <BarChart accessibilityLayer data={chartData}>
                        <CartesianGrid vertical={false} />
                        <XAxis
                        dataKey="month"
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                        tickFormatter={(value) => value.slice(0, 3)}
                        />
                        <YAxis />
                        <ChartTooltip
                        cursor={false}
                        content={<ChartTooltipContent hideLabel />}
                        />
                        <Bar dataKey="hours" fill="var(--color-hours)" radius={8} />
                    </BarChart>
                </ChartContainer>
            </TabsContent>
            <TabsContent value="yearly">
                <p className="text-muted-foreground p-8 text-center">Yearly chart coming soon.</p>
            </TabsContent>
           </Tabs>
        </CardContent>
      </Card>
      
      <Card>
         <CardHeader>
            <div className="flex items-center justify-between">
                <CardTitle>Daily Transactions</CardTitle>
                <Popover>
                <PopoverTrigger asChild>
                <Button
                    variant={"outline"}
                    className={cn(
                    "w-[280px] justify-start text-left font-normal",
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
            </div>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Time</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {mockAccessLog.map((log, index) => (
                        <TableRow key={index}>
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
                    ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>

    </div>
  )
}
