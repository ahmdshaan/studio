
"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import SignatureCanvas from "react-signature-canvas";
import { useRef } from "react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useLocalStorage } from "@/hooks/use-local-storage";
import type { DailyReport, Ranger, Organization, TourGuide, Vessel } from "@/types";

const reportSchema = z.object({
  rangerId: z.string({ required_error: "Please select a ranger." }),
  submissionDateTime: z.string().min(1, "Submission date is required."),
  sightings: z.object({
    mantas: z.coerce.number().min(0, "Must be a positive number.").default(0),
    whaleSharks: z.coerce.number().min(0, "Must be a positive number.").default(0),
  }),
  vessels: z.array(z.object({
    vesselName: z.string().min(1, "Vessel name is required."),
    organizationId: z.string({ required_error: "Please select an organization." }),
    tourGuideId: z.string({ required_error: "Please select a tour guide." }),
    localVisitors: z.coerce.number().min(0).default(0),
    foreignVisitors: z.coerce.number().min(0).default(0),
  })).min(1, "Please add at least one vessel."),
  difficultiesFaced: z.array(z.object({
    problem: z.string().min(1, "Problem is required."),
    solution: z.string().min(1, "Solution is required."),
  })).optional(),
  signature: z.string().optional(),
});

type ReportFormValues = z.infer<typeof reportSchema>;

const initialVessels: Vessel[] = [
    { id: "1", name: "Sea-Esta" },
    { id: "2", name: "Manta Magic" },
    { id: "3", name: "Ocean Dream" },
    { id: "4", name: "Coral Cruiser" },
    { id: "5", name: "Reef Runner" },
];

export default function NewDailyReportPage() {
  const router = useRouter();
  const { toast } = useToast();
  const sigCanvas = useRef<SignatureCanvas>(null);
  
  const [reports, setReports] = useLocalStorage<DailyReport[]>("dailyReports", []);
  const [rangers] = useLocalStorage<Ranger[]>("rangers", []);
  const [organizations] = useLocalStorage<Organization[]>("organizations", []);
  const [tourGuides] = useLocalStorage<TourGuide[]>("tourGuides", []);
  const [vessels] = useLocalStorage<Vessel[]>("vessels", initialVessels);

  const form = useForm<ReportFormValues>({
    resolver: zodResolver(reportSchema),
    defaultValues: {
      submissionDateTime: new Date().toISOString().split("T")[0],
      sightings: { mantas: 0, whaleSharks: 0 },
      vessels: [{ vesselName: "", organizationId: "", tourGuideId: "", localVisitors: 0, foreignVisitors: 0 }],
      difficultiesFaced: [],
    },
  });

  const { fields: vesselFields, append: appendVessel, remove: removeVessel } = useFieldArray({
    control: form.control,
    name: "vessels",
  });

  const { fields: difficultyFields, append: appendDifficulty, remove: removeDifficulty } = useFieldArray({
    control: form.control,
    name: "difficultiesFaced",
  });

  const onSubmit = (data: ReportFormValues) => {
    const signature = sigCanvas.current?.getTrimmedCanvas().toDataURL("image/png");

    if (sigCanvas.current?.isEmpty()) {
        toast({
            variant: "destructive",
            title: "Signature Required",
            description: "Please provide a signature before submitting.",
        });
        return;
    }

    const newReport: DailyReport = {
      id: Date.now().toString(),
      reportNo: `DR-${(reports.length + 1).toString().padStart(3, '0')}`,
      ...data,
      signature: signature || "",
    };

    setReports((prev) => [...prev, newReport]);
    toast({
      title: "Report Submitted",
      description: `Report ${newReport.reportNo} has been successfully submitted.`,
    });
    router.push("/daily-reports");
  };
  
  const clearSignature = () => {
    sigCanvas.current?.clear();
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">New Daily Report</h1>
        <p className="text-muted-foreground">Submit a new observation report for today's patrols.</p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Report Details</CardTitle>
                    <CardDescription>Basic information for this daily report.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="rangerId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Ranger</FormLabel>
                           <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a ranger" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {rangers.map(ranger => (
                                <SelectItem key={ranger.id} value={ranger.id}>{ranger.name}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="submissionDateTime"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Submission Date</FormLabel>
                          <FormControl>
                            <Input type="date" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                </CardContent>
            </Card>
            
            <Card>
                <CardHeader>
                    <CardTitle>Sightings</CardTitle>
                    <CardDescription>Record the number of key species sighted.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="sightings.mantas"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Manta Rays</FormLabel>
                          <FormControl>
                            <Input type="number" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                     <FormField
                      control={form.control}
                      name="sightings.whaleSharks"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Whale Sharks</FormLabel>
                          <FormControl>
                            <Input type="number" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Vessel Details</CardTitle>
                    <CardDescription>Add all vessels that were present in the area.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {vesselFields.map((field, index) => (
                        <div key={field.id} className="p-4 border rounded-lg space-y-4 relative bg-secondary/20">
                             <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="absolute top-2 right-2 text-muted-foreground hover:text-destructive h-8 w-8"
                                onClick={() => removeVessel(index)}
                              >
                                <Trash2 className="h-4 w-4" />
                                <span className="sr-only">Remove vessel</span>
                              </Button>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <FormField
                                  control={form.control}
                                  name={`vessels.${index}.vesselName`}
                                  render={({ field }) => (
                                    <FormItem>
                                      <FormLabel>Vessel Name</FormLabel>
                                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                          <SelectTrigger>
                                            <SelectValue placeholder="Select a vessel" />
                                          </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                          {vessels.map(vessel => (
                                            <SelectItem key={vessel.id} value={vessel.name}>{vessel.name}</SelectItem>
                                          ))}
                                        </SelectContent>
                                      </Select>
                                      <FormMessage />
                                    </FormItem>
                                  )}
                                />
                                <FormField
                                  control={form.control}
                                  name={`vessels.${index}.organizationId`}
                                  render={({ field }) => (
                                    <FormItem>
                                      <FormLabel>Organization</FormLabel>
                                       <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select an organization" />
                                            </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                            {organizations.map(org => (
                                                <SelectItem key={org.id} value={org.id}>{org.name}</SelectItem>
                                            ))}
                                            </SelectContent>
                                        </Select>
                                      <FormMessage />
                                    </FormItem>
                                  )}
                                />
                                <FormField
                                  control={form.control}
                                  name={`vessels.${index}.tourGuideId`}
                                  render={({ field }) => (
                                    <FormItem>
                                      <FormLabel>Tour Guide</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select a tour guide" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {tourGuides.map(guide => (
                                                    <SelectItem key={guide.id} value={guide.id}>{guide.name}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                      <FormMessage />
                                    </FormItem>
                                  )}
                                />
                            </div>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                               <FormField
                                  control={form.control}
                                  name={`vessels.${index}.localVisitors`}
                                  render={({ field }) => (
                                    <FormItem>
                                      <FormLabel>Local Visitors</FormLabel>
                                      <FormControl>
                                        <Input type="number" {...field} />
                                      </FormControl>
                                      <FormMessage />
                                    </FormItem>
                                  )}
                                />
                                <FormField
                                  control={form.control}
                                  name={`vessels.${index}.foreignVisitors`}
                                  render={({ field }) => (
                                    <FormItem>
                                      <FormLabel>Foreign Visitors</FormLabel>
                                      <FormControl>
                                        <Input type="number" {...field} />
                                      </FormControl>
                                      <FormMessage />
                                    </FormItem>
                                  )}
                                />
                            </div>
                        </div>
                    ))}
                    <Button type="button" variant="outline" onClick={() => appendVessel({ vesselName: "", organizationId: "", tourGuideId: "", localVisitors: 0, foreignVisitors: 0 })}>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Vessel
                    </Button>
                    <FormMessage>{form.formState.errors.vessels?.message}</FormMessage>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Difficulties Faced</CardTitle>
                    <CardDescription>Record any problems encountered and the solutions applied.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {difficultyFields.map((field, index) => (
                        <div key={field.id} className="p-4 border rounded-lg space-y-4 relative bg-secondary/20">
                             <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="absolute top-2 right-2 text-muted-foreground hover:text-destructive h-8 w-8"
                                onClick={() => removeDifficulty(index)}
                              >
                                <Trash2 className="h-4 w-4" />
                                <span className="sr-only">Remove difficulty</span>
                              </Button>
                            <FormField
                            control={form.control}
                            name={`difficultiesFaced.${index}.problem`}
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Problem</FormLabel>
                                <FormControl>
                                    <Textarea placeholder="Describe the problem encountered..." {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                            />
                             <FormField
                            control={form.control}
                            name={`difficultiesFaced.${index}.solution`}
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Solution</FormLabel>
                                <FormControl>
                                    <Textarea placeholder="Describe the solution applied..." {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                            />
                        </div>
                    ))}
                    <Button type="button" variant="outline" onClick={() => appendDifficulty({ problem: "", solution: "" })}>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Difficulty
                    </Button>
                </CardContent>
            </Card>
            
            <Card>
                <CardHeader>
                    <CardTitle>Signature</CardTitle>
                    <CardDescription>Please sign below to confirm the report's accuracy.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="w-full h-[200px] border rounded-md bg-background">
                         <SignatureCanvas 
                            ref={sigCanvas}
                            penColor='black'
                            canvasProps={{className: 'w-full h-full'}}
                        />
                    </div>
                    <Button type="button" variant="outline" size="sm" onClick={clearSignature} className="mt-2">Clear</Button>
                </CardContent>
            </Card>

            <div className="flex justify-end gap-4">
                <Button type="button" variant="outline" size="lg" onClick={() => router.back()}>Cancel</Button>
                <Button type="submit" size="lg">Submit Report</Button>
            </div>

        </form>
      </Form>
    </div>
  );
}

    