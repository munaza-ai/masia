import Link from "next/link";
import { Plane } from "lucide-react";

const FOOTER_LINKS = [
  {
    heading: "Explore",
    links: [
      { href: "/search/flights", label: "Flights" },
      { href: "/search/hotels", label: "Hotels" },
      { href: "/search/cars", label: "Car rentals" },
      { href: "/search/activities", label: "Activities" },
    ],
  },
  {
    heading: "Destinations",
    links: [
      { href: "/destinations", label: "All destinations" },
      { href: "/destinations/lisbon", label: "Lisbon" },
      { href: "/destinations/new-york", label: "New York" },
      { href: "/destinations/dubai", label: "Dubai" },
      { href: "/destinations/sydney", label: "Sydney" },
    ],
  },
  {
    heading: "Company",
    links: [
      { href: "/account", label: "My account" },
      { href: "/login", label: "Log in" },
      { href: "/reviews/new", label: "Leave a review" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="container grid gap-10 py-12 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary">
            <Plane className="h-6 w-6" />
            masia
          </Link>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            Compare flights, hotels, car rentals and activities across trusted travel providers
            worldwide, in one search.
          </p>
        </div>
        {FOOTER_LINKS.map((group) => (
          <div key={group.heading}>
            <h3 className="mb-3 text-sm font-semibold">{group.heading}</h3>
            <ul className="space-y-2">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border py-6">
        <div className="container flex flex-col items-center justify-between gap-2 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} masia. All rights reserved.</p>
          <p>masia may earn a commission when you book through links on this site.</p>
        </div>
      </div>
    </footer>
  );
}
