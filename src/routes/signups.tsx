import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { RedirectToSignIn, UserButton } from "@/lib/auth/gates";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { listWaitlist, type WaitlistRow } from "@/lib/waitlist";

export const Route = createFileRoute("/signups")({ component: Signups });

function Signups() {
  const { user, isPending } = useCurrentUserState();
  const [rows, setRows] = useState<WaitlistRow[] | null>(null);
  const [denied, setDenied] = useState(false);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isPending || !user) return;
    let cancelled = false;
    listWaitlist()
      .then((data) => {
        if (!cancelled) {
          setRows(data);
          setDenied(false);
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        const message = err instanceof Error ? err.message : String(err);
        if (message.includes("Forbidden")) setDenied(true);
        else setError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [isPending, user]);

  if (isPending) {
    return (
      <div className="min-h-svh bg-background">
        <SiteHeader />
        <main className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
          <div className="h-10 w-48 animate-pulse rounded-md bg-muted" />
          <div className="mt-8 h-40 animate-pulse rounded-xl bg-muted" />
        </main>
      </div>
    );
  }

  if (!user) return <RedirectToSignIn />;

  if (denied) {
    const email =
      user.primaryEmail && !user.primaryEmail.endsWith("@viewer.grok.invalid")
        ? user.primaryEmail
        : null;
    return (
      <div className="min-h-svh bg-background">
        <SiteHeader />
        <main className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
          <h1 className="font-serif text-4xl tracking-tight text-foreground">Not this account</h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
            The list only opens for the operator.
            {user.displayName || email
              ? ` You're signed in as ${[user.displayName, email].filter(Boolean).join(" · ")}.`
              : null}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <UserButton />
            <Button asChild variant="outline">
              <Link to="/">Back to site</Link>
            </Button>
          </div>
        </main>
      </div>
    );
  }

  async function copyEmails() {
    if (!rows?.length) return;
    await navigator.clipboard.writeText(rows.map((r) => r.email).join("\n"));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="min-h-svh bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Private
        </p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <h1 className="font-serif text-4xl tracking-tight text-foreground sm:text-5xl">
              Waitlist
            </h1>
            <p className="max-w-md text-base leading-relaxed text-muted-foreground">
              {rows
                ? `${rows.length} ${rows.length === 1 ? "builder" : "builders"} on the list.`
                : "Loading the list."}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" onClick={() => void copyEmails()} disabled={!rows?.length}>
              {copied ? "Copied" : "Copy emails"}
            </Button>
            <Button asChild variant="outline">
              <Link to="/">Back to site</Link>
            </Button>
          </div>
        </div>

        {error ? (
          <p className="mt-10 text-base text-foreground" role="alert">
            Couldn't load the list. Sign in again and retry.
          </p>
        ) : null}

        {rows && rows.length === 0 ? (
          <p className="mt-10 text-base text-muted-foreground">Nobody yet. The form on the site is live.</p>
        ) : null}

        {rows && rows.length > 0 ? (
          <ul className="mt-10 divide-y divide-border rounded-xl bg-card shadow-[var(--shadow-border)]">
            {rows.map((row) => (
              <li key={row.email} className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-4">
                <span className="font-medium text-foreground">{row.email}</span>
                <span className="text-sm tabular-nums text-muted-foreground">
                  {row.created_at.slice(0, 10)}
                </span>
              </li>
            ))}
          </ul>
        ) : null}
      </main>
    </div>
  );
}
