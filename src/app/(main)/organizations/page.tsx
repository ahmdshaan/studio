
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { OrganizationsTable } from "./components/organizations-table";
import { Organization } from "@/types";
import { useToast } from "@/hooks/use-toast";
import { AddOrganizationForm } from "./components/add-organization-form";
import { useLocalStorage } from "@/hooks/use-local-storage";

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
  const [organizations, setOrganizations] = useLocalStorage<Organization[]>("organizations", initialOrganizations);
  const [isAdding, setIsAdding] = useState(false);
  const { toast } = useToast();

  const handleDeleteOrganization = (organizationId: string) => {
    setOrganizations(
      (prevOrganizations) =>
      prevOrganizations.filter((org) => org.id !== organizationId)
    );
  };
  
  const handleAddOrganization = (newOrgData: Omit<Organization, "id">) => {
    const newOrg: Organization = {
        id: (organizations.length > 0 ? Math.max(...organizations.map(o => parseInt(o.id))) + 1 : 1).toString(),
        ...newOrgData,
    };
    setOrganizations((prev) => [...prev, newOrg]);
    setIsAdding(false);
    toast({
        title: "Organization Added",
        description: `"${newOrg.name}" has been successfully added.`,
    });
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-headline font-bold">Organizations</h1>
          <p className="text-muted-foreground">Manage organizations and their token quotas.</p>
        </div>
        {!isAdding && (
          <Button onClick={() => setIsAdding(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Add New
          </Button>
        )}
      </div>

      {isAdding && (
          <AddOrganizationForm 
              onAddOrganization={handleAddOrganization}
              onCancel={() => setIsAdding(false)} 
          />
      )}
      
      {!isAdding && <OrganizationsTable data={organizations} onDelete={handleDeleteOrganization} />}
    </div>
  );
}
