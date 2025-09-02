
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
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
import type { Organization, TourGuide } from "@/types";

const tourGuideSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  idOrPpNo: z.string().min(1, "ID/Passport No. is required."),
  organizationId: z.string({ required_error: "Please select an organization." }),
  expiryDate: z.string().min(1, "Expiry date is required."),
  contactNo: z.string().min(1, "Contact number is required."),
  email: z.string().email("Invalid email address."),
});

type TourGuideFormValues = z.infer<typeof tourGuideSchema>;

interface AddTourGuideFormProps {
  organizations: Organization[];
  onAddTourGuide: (newGuide: Omit<TourGuide, "id" | "formNumber">) => void;
  onCancel: () => void;
}

export function AddTourGuideForm({ organizations, onAddTourGuide, onCancel }: AddTourGuideFormProps) {
  const form = useForm<TourGuideFormValues>({
    resolver: zodResolver(tourGuideSchema),
    defaultValues: {
      name: "",
      idOrPpNo: "",
      organizationId: undefined,
      expiryDate: "",
      contactNo: "",
      email: "",
    },
  });

  const onSubmit = (data: TourGuideFormValues) => {
    onAddTourGuide(data);
  };

  return (
    <Card className="mb-8">
       <CardHeader>
        <CardTitle>Add New Tour Guide</CardTitle>
        <CardDescription>Fill in the details below to add a new tour guide.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Amina Ali" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="idOrPpNo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ID/Passport No.</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., A123456" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="organizationId"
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
                        {organizations.map((org) => (
                          <SelectItem key={org.id} value={org.id}>
                            {org.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="expiryDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Expiry Date</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="contactNo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contact Number</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 7771234" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="e.g., amina.ali@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="flex justify-end gap-4">
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
              <Button type="submit">Add Tour Guide</Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
