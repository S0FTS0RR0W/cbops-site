import Link from "next/link";
import {
    HoverCard,
    HoverCardContent,
    HoverCardTrigger,
} from "./ui/hover-card";

export default function HomeCards() {
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-8">
            <HoverCard>
                <HoverCardTrigger>
                    <Link
                        href="/docs"
                        className="block rounded-lg border border-border bg-card p-6 text-card-foreground shadow hover:border-ring hover:shadow-md"
                    >
                        <h2 className="mb-2 text-xl font-semibold">Documentation</h2>
                        <p className="text-muted-foreground">
                            Find in depth info about what this site is and what it does.
                        </p>
                    </Link>
                </HoverCardTrigger>
                <HoverCardContent className="w-80">
                    <p className="text-sm text-gray-600">
                        This site is a personal project that I host my personal HomeLab and other projects on.
                    </p>
                </HoverCardContent>
            </HoverCard>
        </div>
    )
}