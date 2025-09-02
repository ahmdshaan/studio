"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { TourGuidesTable } from "./components/tour-guides-table";
import { TourGuide } from "@/types";

const initialTourGuides: TourGuide[] = [
    {
      id: "1",
      name: "Amina Ali",
      formNumber: "F-001",
      idOrPpNo: "A123456",
      organizationId: "1", 
      expiryDate: "2025-12-31",
      contactNo: "7771234",
      email: "amina.ali@example.com",
    },
    {
      id: "2",
      name: "Hassan Mohamed",
      formNumber: "F-002",
      idOrPpNo: "B789012",
      organizationId: "2",
      expiryDate: "2024-11-15",
      contactNo: "7775678",
      email: "hassan.m@example.com",
    },
    {
      id: "3",
      name: "Ismail Ibrahim",
      formNumber: "F-003",
      idOrPpNo: "C345678",
      organizationId: "3",
      expiryDate: "2025-06-30",
      contactNo: "7779012",
      email: "ismail.i@example.com",
    },
    {
      id: "4",
      name: "Mariyam Yoosuf",
      formNumber: "F-004",
      idOrPpNo: "D901234",
      organizationId: "4",
      expiryDate: "2026-02-28",
      contactNo: "7773456",
      email: "mariyam.y@example.com",
    },
];


export default function TourGuidesPage() {
  const [tourGuides, setTourGuides] = useState<TourGuide[]>(initialTourGuides);

  const handleDeleteTourGuide = (guideId: string) => {
    setTourGuides((prevTourGuides) =>
      prevTourGuides.filter((guide) => guide.id !== guideId)
    );
  };
  
  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-headline font-bold">Tour Guides</h1>
          <p className="text-muted-foreground">Manage tour guide information and credentials.</p>
        </div>
        <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add New
        </Button>
      </div>
      <TourGuidesTable data={tourGuides} onDelete={handleDeleteTourGuide} />
    </div>
  );
}
