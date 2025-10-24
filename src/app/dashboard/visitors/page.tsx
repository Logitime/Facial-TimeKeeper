import Link from "next/link";
import { visitors } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { KeyRound } from "lucide-react";

export default function VisitorsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Visitor Management</h1>
        <p className="text-muted-foreground">Track and manage site visitors.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Today's Visitors</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Visitor</TableHead>
                <TableHead>Visiting</TableHead>
                <TableHead>Entry Time</TableHead>
                <TableHead>Access Role</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visitors.map((visitor) => {
                const image = PlaceHolderImages.find(p => p.id === visitor.imageId);
                return (
                  <TableRow key={visitor.id}>
                    <TableCell>
                      <Link href={`/dashboard/visitors/${visitor.id}`} className="flex items-center gap-4 hover:underline">
                        <Avatar>
                          {image && <AvatarImage src={image.imageUrl} alt={visitor.name} data-ai-hint={image.imageHint} />}
                          <AvatarFallback>{visitor.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{visitor.name}</p>
                          <p className="text-sm text-muted-foreground">{visitor.id}</p>
                        </div>
                      </Link>
                    </TableCell>
                    <TableCell>{visitor.visiting}</TableCell>
                    <TableCell>{visitor.entryTime}</TableCell>
                     <TableCell>
                        <span className="flex items-center gap-2">
                            <KeyRound className="h-4 w-4 text-muted-foreground" />
                            {visitor.accessRole}
                        </span>
                    </TableCell>
                    <TableCell>
                      <Badge variant={visitor.status === 'On-site' ? 'secondary' : 'default'}
                      className={visitor.status === "On-site" ? "bg-blue-200 text-blue-800 dark:bg-blue-800 dark:text-blue-200" : ""}>
                        {visitor.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
