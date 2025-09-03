
"use client";

import { useFormState, useFormStatus } from "react-dom";
import { BrainCircuit, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { getSummary } from "../actions";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { DailyReport, DailyReportDifficulty } from "@/types";
import { ScrollArea } from "@/components/ui/scroll-area";

const initialState = {
  message: null,
  errors: null,
  summary: null,
  categories: null,
};

function SubmitButton({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending || disabled} size="lg">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <BrainCircuit className="mr-2 h-4 w-4" />
          Generate Summary
        </>
      )}
    </Button>
  );
}

export function SummaryTool() {
  const { toast } = useToast();
  const [state, formAction] = useFormState(getSummary, initialState);
  const [reports] = useLocalStorage<DailyReport[]>("dailyReports", []);
  const [allDifficulties, setAllDifficulties] = useState<DailyReportDifficulty[]>([]);

  useEffect(() => {
    const difficulties = reports.flatMap(report => report.difficultiesFaced || []);
    setAllDifficulties(difficulties);
  }, [reports]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append('difficulties', JSON.stringify(allDifficulties));
    formAction(formData);
  };

  useEffect(() => {
    if (state.message) {
        if (state.errors || (!state.summary && !state.categories)) {
            toast({
                variant: "destructive",
                title: "Error",
                description: state.message,
            });
        }
    }
  }, [state, toast]);

  return (
    <form onSubmit={handleSubmit}>
      <CardContent className="space-y-6">
        <div className="space-y-2">
            <h3 className="font-semibold">Loaded Difficulties: {allDifficulties.length}</h3>
            <ScrollArea className="h-72 w-full rounded-md border p-4">
                {allDifficulties.length > 0 ? (
                    <div className="space-y-4">
                        {allDifficulties.map((difficulty, index) => (
                            <div key={index} className="p-3 bg-secondary/30 rounded-md text-sm">
                                <p><span className="font-semibold text-secondary-foreground">Problem:</span> {difficulty.problem}</p>
                                <p><span className="font-semibold text-secondary-foreground">Solution:</span> {difficulty.solution}</p>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex items-center justify-center h-full text-muted-foreground">
                        <p>No difficulties found in daily reports.</p>
                    </div>
                )}
            </ScrollArea>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-6 border-t pt-6">
        <SubmitButton disabled={allDifficulties.length === 0} />
        {state.summary && (
          <Alert className="w-full bg-secondary/50 animate-in fade-in">
            <BrainCircuit className="h-4 w-4" />
            <AlertTitle className="font-headline text-lg">AI-Generated Summary</AlertTitle>
            <AlertDescription className="space-y-4">
              <p className="text-base text-foreground leading-relaxed">{state.summary}</p>
              {state.categories && state.categories.length > 0 && (
                <div>
                  <h4 className="font-semibold mb-2">Categories:</h4>
                  <div className="flex flex-wrap gap-2">
                    {state.categories.map((category: string) => (
                      <Badge key={category} variant="secondary" className="text-sm">{category}</Badge>
                    ))}
                  </div>
                </div>
              )}
            </AlertDescription>
          </Alert>
        )}
         {state.errors && (
             <Alert variant="destructive" className="w-full">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>
                   {state.message}
                </AlertDescription>
            </Alert>
         )}
      </CardFooter>
    </form>
  );
}
