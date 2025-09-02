import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Construction } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function OrganizationsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-headline font-bold">Organizations</h1>
          <p className="text-muted-foreground">Manage organizations and their token quotas.</p>
        </div>
        <Button disabled>
            <Plus className="mr-2 h-4 w-4" />
            Add New
        </Button>
      </div>
      <Card className="flex flex-col items-center justify-center min-h-[400px] text-center p-8 border-dashed bg-secondary/30">
        <Construction className="h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-headline font-semibold">Under Construction</h2>
        <p className="text-muted-foreground max-w-md">
          This section is currently being developed. You will soon be able to add, edit, and delete organizations and view their token usage.
        </p>
      </Card>
    </div>
  );
}
