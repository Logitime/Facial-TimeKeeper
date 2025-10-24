import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function OnSitePersonnelReportPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">On-Site Personnel Report</h1>
        <p className="text-muted-foreground">Live report of all employees, visitors, and contractors currently on-site.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Report Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">On-site personnel report content will be displayed here.</p>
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
