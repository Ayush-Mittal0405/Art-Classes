"use client";

import { CheckCircle2, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ActionState } from "@/lib/schemas";

export function FormStatus({ state }: { state: ActionState }) {
  if (!state.message) return null;

  return (
    <div
      className={
        state.ok
          ? "rounded-lg border border-primary/20 bg-primary/10 p-4 text-sm text-foreground"
          : "rounded-lg border border-destructive/20 bg-destructive/10 p-4 text-sm text-foreground"
      }
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-start gap-2">
          {state.ok ? <CheckCircle2 data-icon="inline-start" /> : null}
          <span>{state.message}</span>
        </div>
        {state.ok && state.whatsappUrl ? (
          <Button asChild>
            <a href={state.whatsappUrl} target="_blank" rel="noreferrer">
              <MessageCircle data-icon="inline-start" />
              Open WhatsApp
            </a>
          </Button>
        ) : null}
      </div>
    </div>
  );
}
