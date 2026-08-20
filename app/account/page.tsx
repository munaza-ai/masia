import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { auth, signOut } from "@/auth";
import { prisma } from "@/lib/prisma";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { MapPin, Calendar, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "My account",
  robots: { index: false },
};

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=/account");

  const savedSearches = await prisma.savedSearch.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    take: 20,
  });

  const initials = (session.user.name ?? session.user.email ?? "?")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="container max-w-3xl py-10">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Avatar className="h-14 w-14">
            <AvatarImage src={session.user.image ?? undefined} alt={session.user.name ?? "User"} />
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-xl font-bold">{session.user.name ?? "Traveler"}</h1>
            <p className="text-sm text-muted-foreground">{session.user.email}</p>
          </div>
          {session.user.role === "admin" && <Badge variant="accent">Admin</Badge>}
        </div>
        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/" });
          }}
        >
          <Button variant="outline" type="submit">
            Log out
          </Button>
        </form>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Saved searches</CardTitle>
          <CardDescription>Your last 20 saved searches across flights, hotels, cars and activities.</CardDescription>
        </CardHeader>
        <CardContent>
          {savedSearches.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              You haven&apos;t saved any searches yet. Run a search and save it to see it here.
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {savedSearches.map((search) => (
                <li key={search.id} className="flex flex-wrap items-center gap-3 py-3 text-sm">
                  <Badge variant="secondary" className="capitalize">
                    {search.category}
                  </Badge>
                  <span className="flex items-center gap-1 font-medium">
                    <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                    {search.origin ? `${search.origin} → ${search.destination}` : search.destination}
                  </span>
                  {search.checkIn && (
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatDate(search.checkIn.toISOString())}
                    </span>
                  )}
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Users className="h-3.5 w-3.5" />
                    {search.guests}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
