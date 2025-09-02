
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { format } from "date-fns";
import Image from "next/image";
import { ArrowLeft, Printer } from "lucide-react";

import { useLocalStorage } from "@/hooks/use-local-storage";
import type { DailyReport, Ranger, Organization, TourGuide, Vessel } from "@/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function ReportDetailPage() {
  const router = useRouter();
  const params = useParams();
  const { id } = params;

  const [reports] = useLocalStorage<DailyReport[]>("dailyReports", []);
  const [rangers] = useLocalStorage<Ranger[]>("rangers", []);
  const [organizations] = useLocalStorage<Organization[]>("organizations", []);
  const [tourGuides] = useLocalStorage<TourGuide[]>("tourGuides", []);
  
  const [report, setReport] = useState<DailyReport | null>(null);

  useEffect(() => {
    if (id) {
      const foundReport = reports.find((r) => r.id === id);
      setReport(foundReport || null);
    }
  }, [id, reports]);

  if (!report) {
    return (
      <div className="flex items-center justify-center h-full">
        <p>Report not found or is loading...</p>
      </div>
    );
  }

  const getRangerName = (rangerId: string) => rangers.find(r => r.id === rangerId)?.name || 'Unknown Ranger';
  const getOrgName = (orgId: string) => organizations.find(o => o.id === orgId)?.name || 'Unknown Organization';
  const getGuideName = (guideId: string) => tourGuides.find(g => g.id === guideId)?.name || 'Unknown Guide';

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8 print:gap-2">
      <div className="flex justify-between items-center print:hidden">
        <Button variant="outline" onClick={() => router.back()}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Reports
        </Button>
        <Button onClick={handlePrint}>
          <Printer className="mr-2 h-4 w-4" />
          Print Report
        </Button>
      </div>
      
      <Card className="print:shadow-none print:border-none">
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-3xl font-headline">Daily Report</CardTitle>
          <CardDescription>Report Number: <span className="font-semibold text-foreground">{report.reportNo}</span></CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="space-y-1">
              <p className="text-muted-foreground">Ranger Name</p>
              <p className="font-semibold">{getRangerName(report.rangerId)}</p>
            </div>
            <div className="space-y-1 text-right">
              <p className="text-muted-foreground">Submission Date</p>
              <p className="font-semibold">{format(new Date(report.submissionDateTime), "PPP")}</p>
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <h3 className="font-semibold text-lg font-headline">Sightings</h3>
            <div className="flex gap-8">
              <div className="flex flex-col items-center">
                <p className="text-3xl font-bold">{report.sightings.mantas}</p>
                <p className="text-muted-foreground">Manta Rays</p>
              </div>
              <div className="flex flex-col items-center">
                <p className="text-3xl font-bold">{report.sightings.whaleSharks}</p>
                <p className="text-muted-foreground">Whale Sharks</p>
              </div>
            </div>
          </div>

          <Separator />
          
          <div className="space-y-2">
            <h3 className="font-semibold text-lg font-headline">Vessel Details</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vessel Name</TableHead>
                  <TableHead>Organization</TableHead>
                  <TableHead>Tour Guide</TableHead>
                  <TableHead className="text-right">Visitors (L/F)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {report.vessels.map((vessel, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{vessel.vesselName}</TableCell>
                    <TableCell>{getOrgName(vessel.organizationId)}</TableCell>
                    <TableCell>{getGuideName(vessel.tourGuideId)}</TableCell>
                    <TableCell className="text-right">{vessel.localVisitors}/{vessel.foreignVisitors}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {report.difficultiesFaced && report.difficultiesFaced.length > 0 && (
             <>
              <Separator />
              <div className="space-y-2">
                <h3 className="font-semibold text-lg font-headline">Difficulties Faced</h3>
                {report.difficultiesFaced.map((difficulty, index) => (
                    <div key={index} className="p-3 bg-secondary/30 rounded-md">
                        <p className="font-semibold text-secondary-foreground">Problem:</p>
                        <p className="text-sm pl-2 mb-2">{difficulty.problem}</p>
                        <p className="font-semibold text-secondary-foreground">Solution:</p>
                        <p className="text-sm pl-2">{difficulty.solution}</p>
                    </div>
                ))}
              </div>
            </>
          )}

          <Separator />

          <div className="space-y-2">
            <h3 className="font-semibold text-lg font-headline">Signature</h3>
            {report.signature ? (
              <div className="p-4 border rounded-md bg-background flex justify-center items-center max-w-[300px]">
                <Image src={report.signature} alt="Ranger Signature" width={250} height={125} objectFit="contain" />
              </div>
            ) : (
              <p className="text-muted-foreground text-sm">No signature provided.</p>
            )}
          </div>

        </CardContent>
      </Card>

      <style jsx global>{`
        @media print {
          body {
            background-color: white;
          }
          .print\\:hidden {
            display: none;
          }
          .print\\:shadow-none {
            box-shadow: none;
          }
           .print\\:border-none {
            border: none;
          }
          .print\\:gap-2 {
            gap: 0.5rem;
          }
        }
      `}</style>
    </div>
  );
}
