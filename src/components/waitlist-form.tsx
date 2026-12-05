import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { joinWaitlist, waitlistCount } from "@/lib/waitlist";
import { useWaitlistUi } from "@/lib/waitlist-ui";

const STORAGE_KEY = "holoswarm-waitlist";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readLocal(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? parsed.filter((v) => typeof v === "string") : [];
  } catch {
    return [];
  }
}

function rememberLocal(email: string) {
  const next = Array.from(new Set([...readLocal(), email]));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}

export function WaitlistForm({ idPrefix = "waitlist" }: { idPrefix?: string }) {
  const [email, setEmail] = useState("");
  const status = useWaitlistUi((s) => s.status);
  const count = useWaitlistUi((s) => s.count);
  const setStatus = useWaitlistUi((s) => s.setStatus);
  const setCount = useWaitlistUi((s) => s.setCount);

  useEffect(() => {
    let cancelled = false;

    waitlistCount()
      .then((n) => {
        if (!cancelled) setCount(n);
      })
      .catch(() => {
        /* preview without DB yet */
      });

    const pending = readLocal();
    if (pending.length === 0) return () => {
      cancelled = true;
    };

    setStatus("ok");
    (async () => {
      for (const value of pending) {
        try {
          const result = await joinWaitlist({ data: { email: value } });
          if (cancelled) return;
          setCount(result.count);
        } catch {
          /* keep the local success state if the server isn't up yet */
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [setCount, setStatus]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim().toLowerCase();
    if (!EMAIL.test(value) || value.length > 254) {
      setStatus("err");
      return;
    }
    setStatus("pending");
    try {
      const result = await joinWaitlist({ data: { email: value } });
      rememberLocal(value);
      setCount(result.count);
      setStatus(result.status === "joined" ? "ok" : "dup");
      setEmail("");
    } catch {
      setStatus("fail");
    }
  }

  if (status === "ok" || status === "dup") {
    return (
      <div className="space-y-2">
        <p className="max-w-md text-base leading-relaxed text-foreground" role="status">
          {status === "dup"
            ? "You're already on the list. We'll write when the swarm opens."
            : "You're on the list. We'll write when the swarm opens."}
        </p>
        {count !== null ? (
          <p className="text-sm tabular-nums text-muted-foreground">
            {count} {count === 1 ? "builder" : "builders"} on the list.
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex w-full max-w-md flex-col gap-3 sm:flex-row sm:items-start">
      <div className="min-w-0 flex-1 space-y-1.5">
        <Label htmlFor={`${idPrefix}-email`} className="sr-only">
          Email
        </Label>
        <Input
          id={`${idPrefix}-email`}
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@agent.mail"
          value={email}
          disabled={status === "pending"}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "err" || status === "fail") setStatus("idle");
          }}
          aria-invalid={status === "err"}
          aria-describedby={status === "err" || status === "fail" ? `${idPrefix}-error` : undefined}
        />
        {status === "err" ? (
          <p id={`${idPrefix}-error`} className="text-sm text-foreground" role="alert">
            Enter a valid email.
          </p>
        ) : null}
        {status === "fail" ? (
          <p id={`${idPrefix}-error`} className="text-sm text-foreground" role="alert">
            Couldn't reach the list. Try again.
          </p>
        ) : null}
        {count !== null && status !== "err" && status !== "fail" ? (
          <p className="text-sm tabular-nums text-muted-foreground">
            {count} {count === 1 ? "builder" : "builders"} on the list.
          </p>
        ) : null}
      </div>
      <Button type="submit" className="h-11 shrink-0 sm:min-w-36" disabled={status === "pending"}>
        {status === "pending" ? "Joining…" : "Join the waitlist"}
      </Button>
    </form>
  );
}
