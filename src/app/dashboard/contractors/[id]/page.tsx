"use client";

import { contractors } from "@/lib/data";
import { PersonnelDetail } from "@/components/personnel-detail";

export default function ContractorDetailPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const contractor = contractors.find(c => c.id === id);

  const contractorDetails = [
    { label: "Contractor ID", value: "id" },
    { label: "Company", value: "company" },
    { label: "Project", value: "project" },
    { label: "Status", value: "status" },
  ];

  return <PersonnelDetail person={contractor} personType="Contractor" details={contractorDetails} />;
}
