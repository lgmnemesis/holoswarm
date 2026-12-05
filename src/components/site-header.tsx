import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Wordmark } from "@/components/mark";
import { Button } from "@/components/ui/button";
import { UserButton } from "@/lib/auth/gates";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { getOwnerAccess } from "@/lib/waitlist";

const links = [
  { href: "/#principles", label: "Principles" },
  { href: "/#how", label: "How it works" },
  { href: "/#protocol", label: "Protocol" },
];

function AuthSlot() {
  const { user, isPending } = useCurrentUserState();
  const [owner, setOwner] = useState(false);

  useEffect(() => {
    if (isPending) return;
    if (!user) {
      setOwner(false);
      return;
    }
    let cancelled = false;
    getOwnerAccess()
      .then((result) => {
        if (!cancelled) setOwner(result.owner);
      })
      .catch(() => {
        if (!cancelled) setOwner(false);
      });
    return () => {
      cancelled = true;
    };
  }, [isPending, user]);

  if (isPending) {
    return <div className="h-8 w-8 shrink-0 animate-pulse rounded-full bg-muted" aria-hidden="true" />;
  }
  if (!owner) return null;
  return (
    <div className="flex items-center gap-3">
      <Link
        to="/signups"
        className="text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground"
      >
        List
      </Link>
      <div className="hidden sm:block">
        <UserButton />
      </div>
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-border/80 bg-background/90 backdrop-blur-sm">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-5 py-2 sm:px-8">
        <Link
          to="/"
          className="shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Wordmark />
        </Link>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <AuthSlot />
          <Button asChild size="sm" className="h-11 min-w-11 px-4">
            <a href="/#waitlist">Join waitlist</a>
          </Button>
        </div>
      </div>
    </header>
  );
}
