
"use client";

import { useParams } from "next/navigation";
import { visitors } from "@/lib/data";
import { PersonnelDetail } from "@/components/personnel-detail";

export default function VisitorDetailPage() {
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const visitor = visitors.find(v => v.id === id);

  const visitorDetails = [
    { label: "Visitor ID", value: "id" },
    { label: "Person Visiting", value: "visiting" },
    { label: "Purpose of Visit", value: "purpose" },
    { label: "Access Role", value: "accessRole" },
    { label: "Date", value: "date" },
    { label: "Entry Time", value: "entryTime" },
    { label: "Exit Time", value: "exitTime" },
    { label: "Current Status", value: "status" },
  ];

  return <PersonnelDetail person={visitor} personType="Visitor" details={visitorDetails} />;
}
