import { Card } from "@/components/ui/card";
import { Construction } from "lucide-react";

export default function NewDailyReportPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">New Daily Report</h1>
        <p className="text-muted-foreground">Submit a new observation report for today's patrols.</p>
      </div>
      <Card className="flex flex-col items-center justify-center min-h-[400px] text-center p-8 border-dashed bg-secondary/30">
        <Construction className="h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-headline font-semibold">Under Construction</h2>
        <p className="text-muted-foreground max-w-md">
          The daily report submission form is currently being developed. This will include fields for vessel details, sightings, difficulties, and a signature pad.
        </p>tad.
      </Card>
    </div>
  );
}
