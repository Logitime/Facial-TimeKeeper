import Link from "next/link";
import { employees } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CheckCircle, XCircle, Coffee } from "lucide-react";

export default function EmployeesPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Employee Management</h1>
        <p className="text-muted-foreground">View and manage all company employees.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>All Employees</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Access</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {employees.map((employee) => {
                const image = PlaceHolderImages.find(p => p.id === employee.imageId);
                return (
                  <TableRow key={employee.id}>
                    <TableCell>
                      <Link href={`/dashboard/employees/${employee.id}`} className="flex items-center gap-4 hover:underline">
                        <Avatar>
                          {image && <AvatarImage src={image.imageUrl} alt={employee.name} data-ai-hint={image.imageHint} />}
                          <AvatarFallback>{employee.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{employee.name}</p>
                          <p className="text-sm text-muted-foreground">{employee.id}</p>
                        </div>
                      </Link>
                    </TableCell>
                    <TableCell>{employee.department}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={
                          employee.status === "Clocked In" ? "secondary" : 
                          employee.status === "On Break" ? "outline" : "default"
                        } 
                        className={
                          employee.status === "Clocked In" ? "bg-green-200 text-green-800 dark:bg-green-800 dark:text-green-200" :
                          employee.status === "On Break" ? "border-yellow-400 text-yellow-600 dark:text-yellow-400" : ""
                        }
                      >
                         {employee.status === 'On Break' && <Coffee className="mr-1 h-3 w-3" />}
                        {employee.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {employee.access === 'Granted' ? (
                         <span className="flex items-center text-green-600"><CheckCircle className="mr-2 h-4 w-4"/> Granted</span>
                      ) : (
                        <span className="flex items-center text-destructive"><XCircle className="mr-2 h-4 w-4"/> Denied</span>
                      )}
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
