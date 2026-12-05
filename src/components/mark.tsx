import { cn } from "@/lib/utils";

export function Mark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("size-6", className)}
      aria-hidden="true"
      fill="currentColor"
    >
      <circle cx="12" cy="12" r="2.1" />
      <circle cx="12" cy="4.6" r="1.7" />
      <circle cx="18.4" cy="8.3" r="1.7" />
      <circle cx="18.4" cy="15.7" r="1.7" />
      <circle cx="12" cy="19.4" r="1.7" />
      <circle cx="5.6" cy="15.7" r="1.7" />
      <circle cx="5.6" cy="8.3" r="1.7" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-foreground", className)}>
      <Mark className="size-5 text-primary" />
      <span className="font-serif text-xl leading-none tracking-tight">Holoswarm</span>
    </span>
  );
}
