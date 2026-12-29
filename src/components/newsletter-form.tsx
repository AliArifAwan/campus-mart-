"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";

type State = { message?: string; error?: string };

async function subscribe(_prev: State, formData: FormData): Promise<State> {
  await new Promise((r) => setTimeout(r, 800));
  const email = String(formData.get("email") ?? "").trim();
  if (!email.endsWith(".edu.pk")) {
    return { error: "Please use your university email (.edu.pk)." };
  }
  return { message: `Subscribed ${email} to weekly deals!` };
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      disabled={pending}
      className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50"
    >
      {pending ? "Subscribing..." : "Subscribe"}
    </button>
  );
}

export function NewsletterForm() {
  const [state, formAction] = useActionState(subscribe, {});

  return (
    <form
      action={formAction}
      className="mx-auto flex max-w-md flex-col gap-2 sm:flex-row sm:items-start"
    >
      <div className="flex-1 text-left">
        <label htmlFor="newsletter-email" className="sr-only">
          Email
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          placeholder="you@umt.edu.pk"
          className="h-10 w-full rounded-md border border-border bg-card px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        {state.error && (
          <p role="alert" className="mt-1 text-xs text-red-600">
            {state.error}
          </p>
        )}
        {state.message && (
          <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">
            {state.message}
          </p>
        )}
      </div>
      <SubmitButton />
    </form>
  );
}
