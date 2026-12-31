import Link from "next/link";

export default function MiniNav() {
  return (
    <nav aria-label="Footer navigation" className="py-5">
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <Link href="/" className="font-semibold hover:text-muted-foreground">
          Charlie Brown
        </Link>
        <div className="flex items-center gap-5 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground">
            Home
          </Link>
          <Link href="/docs" className="hover:text-foreground">
            Docs
          </Link>
        </div>
      </div>
    </nav>
  );
}
