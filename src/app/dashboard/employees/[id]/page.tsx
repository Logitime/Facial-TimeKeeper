"use client";

import { employees } from "@/lib/data";
import { PersonnelDetail } from "@/components/personnel-detail";

export default function EmployeeDetailPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const employee = employees.find(e => e.id === id);
  
  const employeeDetails = [
    { label: "Employee ID", value: "id" },
    { label: "Department", value: "department" },
    { label: "Current Status", value: "status" },
    { label: "Access Level", value: "access" },
  ];

  return <PersonnelDetail person={employee} personType="Employee" details={employeeDetails} />;
}
