import { ShieldCheck, BadgePercent, Globe2, Headphones } from "lucide-react";

const POINTS = [
  {
    icon: BadgePercent,
    title: "Real price comparison",
    description: "We check multiple providers for every search so you can see who actually has the best price.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted providers only",
    description: "We only link to established booking partners like Booking.com, Skyscanner and Viator.",
  },
  {
    icon: Globe2,
    title: "Worldwide coverage",
    description: "Flights, hotels, car rentals, buses and activities in destinations across every continent.",
  },
  {
    icon: Headphones,
    title: "You book directly with the provider",
    description: "Your booking, payment and support stay with the provider you choose — we just help you find it.",
  },
];

export function TrustSection() {
  return (
    <section className="container py-16">
      <h2 className="mb-8 text-center text-2xl font-bold tracking-tight sm:text-3xl">Why book with masia</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {POINTS.map(({ icon: Icon, title, description }) => (
          <div key={title} className="flex flex-col items-center gap-2 rounded-xl border border-border p-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="font-semibold">{title}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
