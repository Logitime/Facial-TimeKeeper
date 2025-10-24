
"use client";

import { useParams } from "next/navigation";
import { employees } from "@/lib/data";
import { PersonnelDetail } from "@/components/personnel-detail";

export default function EmployeeDetailPage() {
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const employee = employees.find(e => e.id === id);
  
  const employeeDetails = [
    { label: "Employee ID", value: "id" },
    { label: "Department", value: "department" },
    { label: "Current Status", value: "status" },
    { label: "Access Status", value: "access" },
    { label: "Date", value: "date" },
    { label: "Clock In", value: "clockIn" },
    { label: "Clock Out", value: "clockOut" },
    { label: "Access Card No.", value: "accessCardNo" },
    { label: "Access Role", value: "accessRole" },
    { label: "Assigned Shift", value: "assignedShift" },
  ];

  return <PersonnelDetail person={employee} personType="Employee" details={employeeDetails} />;
}
