"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { OrganizationsTable } from "./components/organizations-table";
import { Organization } from "@/types";

const initialOrganizations: Organization[] = [
  {
    id: "1",
    name: "Ocean Vista Resort",
    type: "Resort",
    contactName: "Fathimath",
    contactNumber: "9923456",
    email: "fathi@ov.com",
    tokenQuota: 150,
  },
  {
    id: "2",
    name: "Aqua Marine Divers",
    type: "Dive Center",
    contactName: "Ali",
    contactNumber: "9912345",
    email: "ali@am.com",
    tokenQuota: 200,
  },
  {
    id: "3",
    name: "Marine Adventures Safari",
    type: "Safari",
    contactName: "David",
    contactNumber: "9988776",
    email: "david@safari.com",
    tokenQuota: 100,
  },
  {
    id: "4",
    name: "Deep Blue Dive Center",
    type: "Dive Center",
    contactName: "Sara",
    contactNumber: "9944332",
    email: "sara@deepblue.com",
    tokenQuota: 80,
  },
  {
    id: "5",
    name: "Ahmed's Guest House",
    type: "Guest House",
    contactName: "Ahmed",
    contactNumber: "9911223",
    email: "ahmed@guesthouse.com",
    tokenQuota: 30,
  },
];

export default function OrganizationsPage() {
  const [organizations, setOrganizations] = useState<Organization[]>(initialOrganizations);

  const handleDeleteOrganization = (organizationId: string) => {
    setOrganizations((prevOrganizations) =>
      prevOrganizations.filter((org) => org.id !== organizationId)
    );
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-headline font-bold">Organizations</h1>
          <p className="text-muted-foreground">Manage organizations and their token quotas.</p>
        </div>
        <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add New
        </Button>
      </div>
      <OrganizationsTable data={organizations} onDelete={handleDeleteOrganization} />
    </div>
  );
}