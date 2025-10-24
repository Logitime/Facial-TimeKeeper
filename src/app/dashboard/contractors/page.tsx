import Link from "next/link";
import { contractors } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function ContractorsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Contractor Management</h1>
        <p className="text-muted-foreground">Manage employees from third-party contractors.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>All Contractors</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Contractor</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {contractors.map((contractor) => {
                const image = PlaceHolderImages.find(p => p.id === contractor.imageId);
                return (
                  <TableRow key={contractor.id}>
                    <TableCell>
                      <Link href={`/dashboard/contractors/${contractor.id}`} className="flex items-center gap-4 hover:underline">
                        <Avatar>
                          {image && <AvatarImage src={image.imageUrl} alt={contractor.name} data-ai-hint={image.imageHint} />}
                          <AvatarFallback>{contractor.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{contractor.name}</p>
                          <p className="text-sm text-muted-foreground">{contractor.id}</p>
                        </div>
                      </Link>
                    </TableCell>
                    <TableCell>{contractor.company}</TableCell>
                    <TableCell>{contractor.project}</TableCell>
                    <TableCell>
                      <Badge variant={contractor.status === 'Active' ? 'secondary' : 'outline'}
                      className={contractor.status === "Active" ? "bg-teal-200 text-teal-800 dark:bg-teal-800 dark:text-teal-200" : ""}>
                        {contractor.status}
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
