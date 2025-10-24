import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { visitors } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";

const mockVisitorLog = visitors.map(v => ({
    ...v,
    exitTime: v.status === 'Departed' ? '04:45 PM' : 'N/A'
}));


export default function VisitorLogReportPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Visitor Log</h1>
        <p className="text-muted-foreground">Complete list of all visitors, their purpose of visit, and entry/exit times.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Report Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Visitor</TableHead>
                    <TableHead>Visiting</TableHead>
                    <TableHead>Entry Time</TableHead>
                    <TableHead>Exit Time</TableHead>
                    <TableHead>Status</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {mockVisitorLog.map(log => {
                     const image = PlaceHolderImages.find(p => p.id === log.imageId);
                     return (
                        <TableRow key={log.id}>
                             <TableCell>
                                <div className="flex items-center gap-4">
                                    <Avatar>
                                        {image && <AvatarImage src={image.imageUrl} alt={log.name} data-ai-hint={image.imageHint} />}
                                        <AvatarFallback>{log.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-medium">{log.name}</p>
                                        <p className="text-sm text-muted-foreground">{log.id}</p>
                                    </div>
                                </div>
                            </TableCell>
                            <TableCell>{log.visiting}</TableCell>
                            <TableCell>{log.entryTime}</TableCell>
                            <TableCell>{log.exitTime}</TableCell>
                            <TableCell>
                                <Badge variant={log.status === 'On-site' ? 'secondary' : 'default'}
                                className={log.status === "On-site" ? "bg-blue-200 text-blue-800 dark:bg-blue-800 dark:text-blue-200" : ""}>
                                    {log.status}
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
