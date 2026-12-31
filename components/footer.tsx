import MiniNav from "@/components/mini-nav";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-card">
      <div className="container mx-auto px-4">
        <MiniNav />
        <p className="border-t border-border py-5 text-center text-sm text-muted-foreground">
          &copy; 2026 Charlie Brown. All rights reserved.
        </p>
        <p className="border-t border-border py-5 text-center text-sm text-muted-foreground">
          Built and compiled with self hatred and spite.
        </p>
      </div>
    </footer>
  );
}
