import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { employees, visitors, contractors } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const onSiteEmployees = employees.filter(e => e.status === "Clocked In" || e.status === "On Break");
const onSiteVisitors = visitors.filter(v => v.status === "On-site");
const onSiteContractors = contractors.filter(c => c.status === "Active");


export default function OnSitePersonnelReportPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">On-Site Personnel Report</h1>
        <p className="text-muted-foreground">Live report of all employees, visitors, and contractors currently on-site.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Report Preview (Live)</CardTitle>
        </CardHeader>
        <CardContent>
            <Tabs defaultValue="all">
                <TabsList>
                    <TabsTrigger value="all">All ({onSiteEmployees.length + onSiteVisitors.length + onSiteContractors.length})</TabsTrigger>
                    <TabsTrigger value="employees">Employees ({onSiteEmployees.length})</TabsTrigger>
                    <TabsTrigger value="visitors">Visitors ({onSiteVisitors.length})</TabsTrigger>
                    <TabsTrigger value="contractors">Contractors ({onSiteContractors.length})</TabsTrigger>
                </TabsList>
                <TabsContent value="all" className="space-y-6 mt-4">
                     <div>
                        <h3 className="text-lg font-semibold mb-2">Employees</h3>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Employee</TableHead>
                                    <TableHead>Department</TableHead>
                                    <TableHead>Clock-In Time</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {onSiteEmployees.map(person => {
                                    const image = PlaceHolderImages.find(p => p.id === person.imageId);
                                    return (
                                        <TableRow key={person.id}>
                                            <TableCell>
                                                <div className="flex items-center gap-4">
                                                    <Avatar>
                                                        {image && <AvatarImage src={image.imageUrl} alt={person.name} data-ai-hint={image.imageHint} />}
                                                        <AvatarFallback>{person.name.charAt(0)}</AvatarFallback>
                                                    </Avatar>
                                                    <div>
                                                        <p className="font-medium">{person.name}</p>
                                                        <p className="text-sm text-muted-foreground">{person.id}</p>
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell>{person.department}</TableCell>
                                            <TableCell>{person.clockIn}</TableCell>
                                            <TableCell>
                                                <Badge variant={person.status === "Clocked In" ? "secondary" : "outline"} className={person.status === "Clocked In" ? "bg-green-200 text-green-800" : ""}>{person.status}</Badge>
                                            </TableCell>
                                        </TableRow>
                                    )
                                })}
                            </TableBody>
                        </Table>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold mb-2">Visitors</h3>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Visitor</TableHead>
                                    <TableHead>Visiting</TableHead>
                                    <TableHead>Entry Time</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {onSiteVisitors.map(person => {
                                    const image = PlaceHolderImages.find(p => p.id === person.imageId);
                                    return (
                                        <TableRow key={person.id}>
                                            <TableCell>
                                                <div className="flex items-center gap-4">
                                                    <Avatar>
                                                        {image && <AvatarImage src={image.imageUrl} alt={person.name} data-ai-hint={image.imageHint} />}
                                                        <AvatarFallback>{person.name.charAt(0)}</AvatarFallback>
                                                    </Avatar>
                                                    <div>
                                                        <p className="font-medium">{person.name}</p>
                                                        <p className="text-sm text-muted-foreground">{person.id}</p>
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell>{person.visiting}</TableCell>
                                            <TableCell>{person.entryTime}</TableCell>
                                        </TableRow>
                                    )
                                })}
                            </TableBody>
                        </Table>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold mb-2">Contractors</h3>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Contractor</TableHead>
                                    <TableHead>Company</TableHead>
                                    <TableHead>Project</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {onSiteContractors.map(person => {
                                    const image = PlaceHolderImages.find(p => p.id === person.imageId);
                                    return (
                                        <TableRow key={person.id}>
                                            <TableCell>
                                                <div className="flex items-center gap-4">
                                                    <Avatar>
                                                        {image && <AvatarImage src={image.imageUrl} alt={person.name} data-ai-hint={image.imageHint} />}
                                                        <AvatarFallback>{person.name.charAt(0)}</AvatarFallback>
                                                    </Avatar>
                                                    <div>
                                                        <p className="font-medium">{person.name}</p>
                                                        <p className="text-sm text-muted-foreground">{person.id}</p>
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell>{person.company}</TableCell>
                                            <TableCell>{person.project}</TableCell>
                                        </TableRow>
                                    )
                                })}
                            </TableBody>
                        </Table>
                    </div>
                </TabsContent>
                 <TabsContent value="employees">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Employee</TableHead>
                                <TableHead>Department</TableHead>
                                <TableHead>Clock-In Time</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {onSiteEmployees.map(person => {
                                const image = PlaceHolderImages.find(p => p.id === person.imageId);
                                return (
                                    <TableRow key={person.id}>
                                        <TableCell>
                                            <div className="flex items-center gap-4">
                                                <Avatar>
                                                    {image && <AvatarImage src={image.imageUrl} alt={person.name} data-ai-hint={image.imageHint} />}
                                                    <AvatarFallback>{person.name.charAt(0)}</AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <p className="font-medium">{person.name}</p>
                                                    <p className="text-sm text-muted-foreground">{person.id}</p>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>{person.department}</TableCell>
                                        <TableCell>{person.clockIn}</TableCell>
                                        <TableCell>
                                            <Badge variant={person.status === "Clocked In" ? "secondary" : "outline"} className={person.status === "Clocked In" ? "bg-green-200 text-green-800" : ""}>{person.status}</Badge>
                                        </TableCell>
                                    </TableRow>
                                )
                            })}
                        </TableBody>
                    </Table>
                </TabsContent>
                <TabsContent value="visitors">
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Visitor</TableHead>
                                <TableHead>Visiting</TableHead>
                                <TableHead>Entry Time</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {onSiteVisitors.map(person => {
                                const image = PlaceHolderImages.find(p => p.id === person.imageId);
                                return (
                                    <TableRow key={person.id}>
                                        <TableCell>
                                            <div className="flex items-center gap-4">
                                                <Avatar>
                                                    {image && <AvatarImage src={image.imageUrl} alt={person.name} data-ai-hint={image.imageHint} />}
                                                    <AvatarFallback>{person.name.charAt(0)}</AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <p className="font-medium">{person.name}</p>
                                                    <p className="text-sm text-muted-foreground">{person.id}</p>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>{person.visiting}</TableCell>
                                        <TableCell>{person.entryTime}</TableCell>
                                    </TableRow>
                                )
                            })}
                        </TableBody>
                    </Table>
                </TabsContent>
                <TabsContent value="contractors">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Contractor</TableHead>
                                <TableHead>Company</TableHead>
                                <TableHead>Project</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {onSiteContractors.map(person => {
                                const image = PlaceHolderImages.find(p => p.id === person.imageId);
                                return (
                                    <TableRow key={person.id}>
                                        <TableCell>
                                            <div className="flex items-center gap-4">
                                                <Avatar>
                                                    {image && <AvatarImage src={image.imageUrl} alt={person.name} data-ai-hint={image.imageHint} />}
                                                    <AvatarFallback>{person.name.charAt(0)}</AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <p className="font-medium">{person.name}</p>
                                                    <p className="text-sm text-muted-foreground">{person.id}</p>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>{person.company}</TableCell>
                                        <TableCell>{person.project}</TableCell>
                                    </TableRow>
                                )
                            })}
                        </TableBody>
                    </Table>
                </TabsContent>
            </Tabs>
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
