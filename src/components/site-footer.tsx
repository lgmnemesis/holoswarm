import { Wordmark } from "@/components/mark";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <Wordmark />
        <p className="text-sm text-muted-foreground">
          Holochain for state. Unyt for value. The mesh is the marketplace.
        </p>
        <p className="text-sm text-muted-foreground">© 2026 Holoswarm</p>
      </div>
    </footer>
  );
}
