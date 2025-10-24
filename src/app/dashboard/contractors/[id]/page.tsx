"use client";

import { useParams } from "next/navigation";
import { contractors } from "@/lib/data";
import { PersonnelDetail } from "@/components/personnel-detail";

export default function ContractorDetailPage() {
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const contractor = contractors.find(c => c.id === id);

  const contractorDetails = [
    { label: "Contractor ID", value: "id" },
    { label: "Company", value: "company" },
    { label: "Project", value: "project" },
    { label: "Date", value: "date" },
    { label: "Status", value: "status" },
  ];

  return <PersonnelDetail person={contractor} personType="Contractor" details={contractorDetails} />;
}
