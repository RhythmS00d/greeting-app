"use client";
import { useActionState } from "react";
import { processGreeting } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useFormStatus } from "react-dom";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Submitting..." : "Submit"}
    </Button>
  );
}

export function GreetingForm() {
  const initialState: { message: string } = { message: "" };
  const [state, formAction, pending] = useActionState(
    processGreeting,
    initialState
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Enter Your Name</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <div className="space-y-2">
            <Input
              type="text"
              name="name"
              placeholder="Your name"
              required
              className="w-full"
              disabled={pending}
            />
          </div>
          <div className="flex items-center justify-between">
            <SubmitButton />
            {state && state.message && (
              <div className="text-lg font-medium" aria-live="polite">
                {state.message}
              </div>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
