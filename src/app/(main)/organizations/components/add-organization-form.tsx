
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
import type { Organization, OrganizationType } from "@/types";

const organizationSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  type: z.enum(["Resort", "Guest House", "Safari", "Dive Center", "Individual"]),
  contactName: z.string().min(2, "Contact name is required."),
  contactNumber: z.string().min(1, "Contact number is required."),
  email: z.string().email("Invalid email address."),
  tokenQuota: z.coerce.number().int().min(0, "Token quota must be a positive number."),
});

type OrganizationFormValues = z.infer<typeof organizationSchema>;

const organizationTypes: OrganizationType[] = ["Resort", "Guest House", "Safari", "Dive Center", "Individual"];

interface AddOrganizationFormProps {
  onAddOrganization: (newOrg: Omit<Organization, "id">) => void;
  onCancel: () => void;
}

export function AddOrganizationForm({ onAddOrganization, onCancel }: AddOrganizationFormProps) {
  const form = useForm<OrganizationFormValues>({
    resolver: zodResolver(organizationSchema),
    defaultValues: {
      name: "",
      type: undefined,
      contactName: "",
      contactNumber: "",
      email: "",
      tokenQuota: 0,
    },
  });

  const onSubmit = (data: OrganizationFormValues) => {
    onAddOrganization(data);
  };

  return (
    <Card className="mb-8">
       <CardHeader>
        <CardTitle>Add New Organization</CardTitle>
        <CardDescription>Fill in the details below to add a new organization.</CardDescription>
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
                    <FormLabel>Organization Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Awesome Divers" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select an organization type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {organizationTypes.map((type) => (
                          <SelectItem key={type} value={type}>
                            {type}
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
                name="contactName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contact Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., John Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="contactNumber"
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
                      <Input type="email" placeholder="e.g., contact@awesomedivers.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="tokenQuota"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Token Quota</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} />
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
              <Button type="submit">Add Organization</Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
