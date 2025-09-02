import { Card } from "@/components/ui/card";
import { Construction } from "lucide-react";

export default function AdvancedReportsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">Advanced Reports</h1>
        <p className="text-muted-foreground">Generate and print custom reports on visitor totals, token sales, and incidents.</p>
      </div>
      <Card className="flex flex-col items-center justify-center min-h-[400px] text-center p-8 border-dashed bg-secondary/30">
        <Construction className="h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-headline font-semibold">Under Construction</h2>
        <p className="text-muted-foreground max-w-md">
          The advanced reporting dashboard is currently being developed. Soon you will be able to generate detailed, filterable reports with custom date ranges.
        </p>
      </Card>
    </div>
  );
}
