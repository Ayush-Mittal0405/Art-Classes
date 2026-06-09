"use client";

import { useActionState } from "react";
import Image from "next/image";
import { Upload } from "lucide-react";
import { FormStatus } from "@/components/forms/form-status";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { submitWorkshopRegistration } from "@/lib/actions";
import { emptyActionState } from "@/lib/schemas";
import type { Settings, Workshop } from "@/lib/types";

export function WorkshopRegistrationForm({
  workshops,
  settings,
}: {
  workshops: Workshop[];
  settings: Settings;
}) {
  const [state, action, pending] = useActionState(submitWorkshopRegistration, emptyActionState);

  return (
    <Card className="bg-card/90 backdrop-blur">
      <CardHeader>
        <CardTitle>Register for a workshop</CardTitle>
        <CardDescription>
          Complete payment first, upload the screenshot, then continue on WhatsApp after submission.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-6 grid gap-4 rounded-lg bg-secondary p-4 md:grid-cols-[1fr_160px]">
          <div className="flex flex-col gap-2">
            <p className="font-semibold">UPI payment</p>
            <p className="text-sm leading-6 text-muted-foreground">{settings.payment_instructions}</p>
            <p className="text-sm font-semibold">UPI ID: {settings.upi_id}</p>
          </div>
          <div className="relative aspect-square overflow-hidden rounded-lg bg-background">
            <Image src={settings.qr_image_url} alt="Payment QR" fill className="object-cover" />
          </div>
        </div>

        <form action={action} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="workshopId">Workshop</Label>
            <Select id="workshopId" name="workshopId" required>
              <option value="">Select workshop</option>
              {workshops.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title}
                </option>
              ))}
            </Select>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="name">Participant name</Label>
              <Input id="name" name="name" required />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="participantAge">Age</Label>
              <Input id="participantAge" name="participantAge" type="number" min="6" max="99" required />
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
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
            <Label htmlFor="paymentScreenshot">Payment screenshot</Label>
            <Input id="paymentScreenshot" name="paymentScreenshot" type="file" accept="image/*" required />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea id="notes" name="notes" placeholder="Any questions or special requests" />
          </div>
          <Button type="submit" disabled={pending}>
            <Upload data-icon="inline-start" />
            {pending ? "Submitting..." : "Submit registration"}
          </Button>
          <FormStatus state={state} />
        </form>
      </CardContent>
    </Card>
  );
}
