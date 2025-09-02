
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
import { DailyReportsTable } from "./components/daily-reports-table";
import { DailyReport, Ranger } from "@/types";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useToast } from "@/hooks/use-toast";

const initialRangers: Ranger[] = [
    { id: "1", name: "Ibrahim", rangerIdNo: "R001", mobileNo: "7771111" },
    { id: "2", name: "Ahmed", rangerIdNo: "R002", mobileNo: "7772222" },
];

const initialDailyReports: DailyReport[] = [
    {
        id: "1",
        reportNo: "DR-001",
        rangerId: "1",
        submissionDateTime: "2024-07-20T10:00:00Z",
        vessels: [
            { vesselName: "Sea-Esta", organizationId: "1", tourGuideId: "1", localVisitors: 5, foreignVisitors: 10 },
            { vesselName: "Manta Magic", organizationId: "2", tourGuideId: "2", localVisitors: 2, foreignVisitors: 8 },
        ],
        sightings: { mantas: 15, whaleSharks: 1 },
        difficultiesFaced: [],
        signature: "",
    },
    {
        id: "2",
        reportNo: "DR-002",
        rangerId: "2",
        submissionDateTime: "2024-07-21T11:30:00Z",
        vessels: [
            { vesselName: "Ocean Dream", organizationId: "3", tourGuideId: "3", localVisitors: 0, foreignVisitors: 12 },
        ],
        sightings: { mantas: 25, whaleSharks: 0 },
        difficultiesFaced: [
            { problem: "Vessel came too close to mantas", solution: "Gave a warning to the captain" }
        ],
        signature: "",
    },
];

export default function DailyReportsPage() {
  const [reports, setReports] = useLocalStorage<DailyReport[]>("dailyReports", initialDailyReports);
  const [rangers, setRangers] = useLocalStorage<Ranger[]>("rangers", initialRangers);
  const { toast } = useToast();

  const handleDeleteReport = (reportId: string) => {
    setReports((prevReports) =>
      prevReports.filter((report) => report.id !== reportId)
    );
    toast({
        title: "Report Deleted",
        description: `The daily report has been successfully deleted.`,
    });
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-headline font-bold">Daily Reports</h1>
          <p className="text-muted-foreground">Browse, manage, and print daily observation reports.</p>
        </div>
        <Link href="/daily-reports/new" passHref>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Report
          </Button>
        </Link>
      </div>
      <DailyReportsTable data={reports} rangers={rangers} onDelete={handleDeleteReport} />
    </div>
  );
}
