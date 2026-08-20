"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Plane, Hotel, Car, Bus, Ticket, Search, ArrowLeftRight } from "lucide-react";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Category = "flights" | "hotels" | "cars" | "bus" | "activities";

const TABS: { value: Category; label: string; icon: React.ElementType }[] = [
  { value: "flights", label: "Flights", icon: Plane },
  { value: "hotels", label: "Hotels", icon: Hotel },
  { value: "cars", label: "Cars", icon: Car },
  { value: "bus", label: "Bus", icon: Bus },
  { value: "activities", label: "Activities", icon: Ticket },
];

function todayISO(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

export function SearchWidget({ defaultCategory = "flights" }: { defaultCategory?: Category }) {
  const router = useRouter();
  const [category, setCategory] = React.useState<Category>(defaultCategory);
  const [origin, setOrigin] = React.useState("");
  const [destination, setDestination] = React.useState("");
  const [departDate, setDepartDate] = React.useState(todayISO(14));
  const [returnDate, setReturnDate] = React.useState(todayISO(21));
  const [guests, setGuests] = React.useState(1);

  const showOrigin = category === "flights" || category === "bus";
  const showReturn = category === "flights" || category === "hotels" || category === "cars";
  const dateLabel = category === "hotels" ? "Check-in" : category === "cars" ? "Pick-up" : "Depart";
  const returnLabel = category === "hotels" ? "Check-out" : category === "cars" ? "Drop-off" : "Return";

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set("destination", destination || "lisbon");
    if (showOrigin && origin) params.set("origin", origin);
    params.set("checkIn", departDate);
    if (showReturn) params.set("checkOut", returnDate);
    params.set("guests", String(guests));
    router.push(`/search/${category}?${params.toString()}`);
  }

  return (
    <div className="w-full max-w-4xl rounded-2xl bg-background/95 p-4 shadow-xl backdrop-blur sm:p-6">
      <Tabs value={category} onValueChange={(v) => setCategory(v as Category)}>
        <TabsList className="mb-4 flex w-full flex-wrap justify-start gap-1 bg-transparent p-0">
          {TABS.map(({ value, label, icon: Icon }) => (
            <TabsTrigger
              key={value}
              value={value}
              className={cn(
                "gap-1.5 rounded-full border border-transparent px-4 data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_auto]">
        {showOrigin && (
          <div className="space-y-1.5">
            <Label htmlFor="origin" className="text-xs text-muted-foreground">
              From
            </Label>
            <div className="relative">
              <Input
                id="origin"
                placeholder="City or airport"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
              />
              <ArrowLeftRight className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            </div>
          </div>
        )}

        <div className="space-y-1.5">
          <Label htmlFor="destination" className="text-xs text-muted-foreground">
            {category === "hotels" ? "Destination" : "To"}
          </Label>
          <Input
            id="destination"
            placeholder="e.g. Lisbon"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            required
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="departDate" className="text-xs text-muted-foreground">
            {dateLabel}
          </Label>
          <Input
            id="departDate"
            type="date"
            value={departDate}
            min={todayISO()}
            onChange={(e) => setDepartDate(e.target.value)}
          />
        </div>

        {showReturn && (
          <div className="space-y-1.5">
            <Label htmlFor="returnDate" className="text-xs text-muted-foreground">
              {returnLabel}
            </Label>
            <Input
              id="returnDate"
              type="date"
              value={returnDate}
              min={departDate}
              onChange={(e) => setReturnDate(e.target.value)}
            />
          </div>
        )}

        <div className="space-y-1.5">
          <Label htmlFor="guests" className="text-xs text-muted-foreground">
            Guests
          </Label>
          <Input
            id="guests"
            type="number"
            min={1}
            max={16}
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
          />
        </div>

        <Button type="submit" size="lg" className="gap-2 self-end lg:col-start-auto">
          <Search className="h-4 w-4" />
          Search
        </Button>
      </form>
    </div>
  );
}
