import { Card } from "@/components/ui/card";
import { Construction } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function TokenPurchasesPage() {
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
      <Card className="flex flex-col items-center justify-center min-h-[400px] text-center p-8 border-dashed bg-secondary/30">
        <Construction className="h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-headline font-semibold">Under Construction</h2>
        <p className="text-muted-foreground max-w-md">
          This section is currently being developed. You will soon be able to add new token purchases and view sales history.
        </p>
      </Card>
    </div>
  );
}
