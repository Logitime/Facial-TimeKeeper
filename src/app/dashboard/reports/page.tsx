import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Siren } from "lucide-react";
import Link from "next/link";

export default function ReportsPage() {
  const reports = [
    {
      title: "Employee Attendance Report",
      description: "Detailed log of employee clock-in and clock-out times.",
      link: "/dashboard/reports/employee-attendance"
    },
    {
      title: "Visitor Log",
      description: "Complete list of all visitors, their purpose of visit, and entry/exit times.",
      link: "/dashboard/reports/visitor-log"
    },
    {
      title: "Contractor Activity Report",
      description: "Tracks active hours and project access for all contractors.",
      link: "/dashboard/reports/contractor-activity"
    },
    {
      title: "Access Control Log",
      description: "History of all access events, including granted and denied attempts.",
      link: "/dashboard/reports/access-control-log"
    },
     {
      title: "Shift Summary",
      description: "Overview of shift coverage and employee adherence to scheduled times.",
      link: "/dashboard/reports/shift-summary"
    },
     {
      title: "On-Site Personnel",
      description: "Live report of all employees, visitors, and contractors currently on-site.",
      link: "/dashboard/reports/on-site-personnel"
    },
     {
      title: "AI Anomaly Detection",
      description: "Uses AI to identify unusual access patterns and potential security risks.",
      link: "/dashboard/reports/anomaly-detection",
      icon: Siren
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Reports</h1>
        <p className="text-muted-foreground">Generate and download system reports.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {reports.map((report, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle>{report.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">{report.description}</p>
              <Button asChild>
                <Link href={report.link}>
                  {report.icon ? <report.icon className="mr-2 h-4 w-4" /> : <Download className="mr-2 h-4 w-4" />}
                  Generate Report
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
