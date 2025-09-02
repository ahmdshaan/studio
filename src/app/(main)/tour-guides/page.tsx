
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { TourGuidesTable } from "./components/tour-guides-table";
import { TourGuide, Organization } from "@/types";
import { useToast } from "@/hooks/use-toast";
import { AddTourGuideForm } from "./components/add-tour-guide-form";
import { useLocalStorage } from "@/hooks/use-local-storage";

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

// Mock organizations data, assuming it would be fetched from an API in a real app
const initialOrganizations: Organization[] = [
    { id: "1", name: "Ocean Vista Resort", type: "Resort", contactName: "Fathimath", contactNumber: "9923456", email: "fathi@ov.com", tokenQuota: 150 },
    { id: "2", name: "Aqua Marine Divers", type: "Dive Center", contactName: "Ali", contactNumber: "9912345", email: "ali@am.com", tokenQuota: 200 },
    { id: "3", name: "Marine Adventures Safari", type: "Safari", contactName: "David", contactNumber: "9988776", email: "david@safari.com", tokenQuota: 100 },
    { id: "4", name: "Deep Blue Dive Center", type: "Dive Center", contactName: "Sara", contactNumber: "9944332", email: "sara@deepblue.com", tokenQuota: 80 },
    { id: "5", name: "Ahmed's Guest House", type: "Guest House", contactName: "Ahmed", contactNumber: "9911223", email: "ahmed@guesthouse.com", tokenQuota: 30 },
];

export default function TourGuidesPage() {
  const [tourGuides, setTourGuides] = useLocalStorage<TourGuide[]>("tourGuides", initialTourGuides);
  const [organizations] = useLocalStorage<Organization[]>("organizations", initialOrganizations);
  const [isAdding, setIsAdding] = useState(false);
  const { toast } = useToast();

  const handleDeleteTourGuide = (guideId: string) => {
    setTourGuides((prevTourGuides) =>
      prevTourGuides.filter((guide) => guide.id !== guideId)
    );
  };
  
  const handleAddTourGuide = (newGuideData: Omit<TourGuide, "id" | "formNumber">) => {
    const newGuide: TourGuide = {
        id: (tourGuides.length > 0 ? Math.max(...tourGuides.map(o => parseInt(o.id))) + 1 : 1).toString(),
        formNumber: `F-${(tourGuides.length + 1).toString().padStart(3, '0')}`,
        ...newGuideData,
    };
    setTourGuides((prev) => [...prev, newGuide]);
    setIsAdding(false);
    toast({
        title: "Tour Guide Added",
        description: `"${newGuide.name}" has been successfully added.`,
    });
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-headline font-bold">Tour Guides</h1>
          <p className="text-muted-foreground">Manage tour guide information and credentials.</p>
        </div>
        {!isAdding && (
          <Button onClick={() => setIsAdding(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Add New
          </Button>
        )}
      </div>

      {isAdding && (
          <AddTourGuideForm 
              organizations={organizations}
              onAddTourGuide={handleAddTourGuide}
              onCancel={() => setIsAdding(false)} 
          />
      )}
      
      {!isAdding && <TourGuidesTable data={tourGuides} onDelete={handleDeleteTourGuide} organizations={organizations} />}
    </div>
  );
}
