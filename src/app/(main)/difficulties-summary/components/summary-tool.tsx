"use client";

import { useFieldArray, useForm } from "react-hook-form";
import { useFormState, useFormStatus } from "react-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { BrainCircuit, Loader2, Plus, Trash2 } from "lucide-react";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { CardContent, CardFooter } from "@/components/ui/card";
import { Separator } from "@/componentsui/separator";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { getSummary } from "../actions";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const difficultiesSchema = z.object({
  difficulties: z.array(
    z.object({
      problem: z.string().min(10, { message: "Problem must be at least 10 characters." }),
      solution: z.string().min(10, { message: "Solution must be at least 10 characters." }),
    })
  ).min(1, "Please add at least one difficulty report."),
});

type DifficultiesFormValues = z.infer<typeof difficultiesSchema>;

const initialState = {
  message: null,
  errors: null,
  summary: null,
  categories: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} size="lg" className="w-full sm:w-auto">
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

  const form = useForm<DifficultiesFormValues>({
    resolver: zodResolver(difficultiesSchema),
    defaultValues: {
      difficulties: [{ problem: "", solution: "" }],
    },
    mode: "onChange"
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "difficulties",
  });

  const onSubmit = (data: DifficultiesFormValues) => {
    const formData = new FormData();
    formData.append('difficulties', JSON.stringify(data.difficulties));
    formAction(formData);
  };

  useEffect(() => {
    if (state.message && state.errors) {
      toast({
        variant: "destructive",
        title: "Validation Error",
        description: state.message,
      });
    } else if (state.message && !state.summary) {
      toast({
        variant: "destructive",
        title: "Error",
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            {fields.map((field, index) => (
              <div key={field.id} className="p-4 border rounded-lg space-y-4 relative bg-background hover:border-primary/50 transition-colors">
                <FormField
                  control={form.control}
                  name={`difficulties.${index}.problem`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-semibold">Problem #{index + 1}</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., Vessel speeding in the protected area." {...field} rows={3} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name={`difficulties.${index}.solution`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-semibold">Solution #{index + 1}</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., Issued a verbal warning and documented the incident." {...field} rows={3} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {fields.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute top-2 right-2 text-muted-foreground hover:text-destructive h-8 w-8"
                    onClick={() => remove(index)}
                  >
                    <Trash2 className="h-4 w-4" />
                    <span className="sr-only">Remove difficulty</span>
                  </Button>
                )}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between">
            <Button
              type="button"
              variant="outline"
              onClick={() => append({ problem: "", solution: "" })}
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Difficulty
            </Button>
            {form.formState.errors.difficulties?.root?.message && (
              <p className="text-sm font-medium text-destructive">{form.formState.errors.difficulties.root.message}</p>
            )}
          </div>
        </CardContent>
        <CardFooter className="flex flex-col items-start gap-6 border-t pt-6">
          <SubmitButton />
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
        </CardFooter>
      </form>
    </Form>
  );
}
