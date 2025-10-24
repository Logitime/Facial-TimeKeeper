"use client";

import { visitors } from "@/lib/data";
import { PersonnelDetail } from "@/components/personnel-detail";

export default function VisitorDetailPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const visitor = visitors.find(v => v.id === id);

  const visitorDetails = [
    { label: "Visitor ID", value: "id" },
    { label: "Person Visiting", value: "visiting" },
    { label: "Entry Time", value: "entryTime" },
    { label: "Current Status", value: "status" },
  ];

  return <PersonnelDetail person={visitor} personType="Visitor" details={visitorDetails} />;
}
