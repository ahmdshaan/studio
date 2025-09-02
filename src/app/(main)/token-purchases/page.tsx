
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { TokenPurchasesTable } from "./components/token-purchases-table";
import { TokenPurchase, Organization } from "@/types";

const initialTokenPurchases: TokenPurchase[] = [
  {
    id: "1",
    invoiceNumber: "INV-001",
    organizationId: "1",
    tokenType: "Foreign",
    date: "2024-07-01",
    amount: 100,
  },
  {
    id: "2",
    invoiceNumber: "INV-002",
    organizationId: "2",
    tokenType: "Local",
    date: "2024-07-05",
    amount: 50,
  },
  {
    id: "3",
    invoiceNumber: "INV-003",
    organizationId: "1",
    tokenType: "Foreign",
    date: "2024-07-10",
    amount: 50,
  },
  {
    id: "4",
    invoiceNumber: "INV-004",
    organizationId: "3",
    tokenType: "Foreign",
    date: "2024-07-12",
    amount: 75,
  },
  {
    id: "5",
    invoiceNumber: "INV-005",
    organizationId: "5",
    tokenType: "Local",
    date: "2024-07-15",
    amount: 20,
  },
];

const initialOrganizations: Organization[] = [
    { id: "1", name: "Ocean Vista Resort", type: "Resort", contactName: "Fathimath", contactNumber: "9923456", email: "fathi@ov.com", tokenQuota: 150 },
    { id: "2", name: "Aqua Marine Divers", type: "Dive Center", contactName: "Ali", contactNumber: "9912345", email: "ali@am.com", tokenQuota: 200 },
    { id: "3", name: "Marine Adventures Safari", type: "Safari", contactName: "David", contactNumber: "9988776", email: "david@safari.com", tokenQuota: 100 },
    { id: "4", name: "Deep Blue Dive Center", type: "Dive Center", contactName: "Sara", contactNumber: "9944332", email: "sara@deepblue.com", tokenQuota: 80 },
    { id: "5", name: "Ahmed's Guest House", type: "Guest House", contactName: "Ahmed", contactNumber: "9911223", email: "ahmed@guesthouse.com", tokenQuota: 30 },
];


export default function TokenPurchasesPage() {
  const [tokenPurchases] = useState<TokenPurchase[]>(initialTokenPurchases);
  const [organizations] = useState<Organization[]>(initialOrganizations);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-headline font-bold">Token Purchases</h1>
          <p className="text-muted-foreground">Record and track all token sales.</p>
        </div>
        <Button disabled>
            <Plus className="mr-2 h-4 w-4" />
            Add New
        </Button>
      </div>
      <TokenPurchasesTable data={tokenPurchases} organizations={organizations} />
    </div>
  );
}
