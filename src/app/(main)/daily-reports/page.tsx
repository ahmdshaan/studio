import { Card } from "@/components/ui/card";
import { Construction } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Plus } from "lucide-react";

export default function DailyReportsPage() {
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
      <Card className="flex flex-col items-center justify-center min-h-[400px] text-center p-8 border-dashed bg-secondary/30">
        <Construction className="h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-headline font-semibold">Under Construction</h2>
        <p className="text-muted-foreground max-w-md">
          The daily report summary table is currently being developed. You can proceed to create a new report, but the full list and filtering capabilities are not yet available.
        </p>
      </Card>
    </div>
  );
}
