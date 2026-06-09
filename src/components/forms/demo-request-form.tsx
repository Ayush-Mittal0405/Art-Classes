"use client";

import { useActionState } from "react";
import { Send } from "lucide-react";
import { FormStatus } from "@/components/forms/form-status";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { submitDemoRequest } from "@/lib/actions";
import { emptyActionState } from "@/lib/schemas";
import type { ArtClass, Batch } from "@/lib/types";

export function DemoRequestForm({
  artClasses,
  batches,
}: {
  artClasses: ArtClass[];
  batches: Batch[];
}) {
  const [state, action, pending] = useActionState(submitDemoRequest, emptyActionState);

  return (
    <Card className="bg-card/90 backdrop-blur">
      <CardHeader>
        <CardTitle>Book a demo class</CardTitle>
        <CardDescription>
          Share the student details. After saving, continue to WhatsApp with a ready message.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={action} className="flex flex-col gap-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="artClassId">Art class</Label>
              <Select id="artClassId" name="artClassId" required>
                <option value="">Select class</option>
                {artClasses.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title}
                  </option>
                ))}
              </Select>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="batchId">Preferred batch</Label>
              <Select id="batchId" name="batchId" required>
                <option value="">Select batch</option>
                {batches.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title} - {item.timing}
                  </option>
                ))}
              </Select>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="studentName">Student name</Label>
              <Input id="studentName" name="studentName" required />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="guardianName">Parent / guardian name</Label>
              <Input id="guardianName" name="guardianName" required />
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="flex flex-col gap-2">
              <Label htmlFor="studentAge">Student age</Label>
              <Input id="studentAge" name="studentAge" type="number" min="3" max="99" required />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" name="phone" required />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="message">Notes</Label>
            <Textarea id="message" name="message" placeholder="Preferred timing, questions, or learning goals" />
          </div>
          <Button type="submit" disabled={pending}>
            <Send data-icon="inline-start" />
            {pending ? "Saving..." : "Submit demo request"}
          </Button>
          <FormStatus state={state} />
        </form>
      </CardContent>
    </Card>
  );
}
