import type { Metadata } from "next";
import Link from "next/link";

import { auth, signIn } from "@/auth";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Plane } from "lucide-react";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to masia to save searches and track your favorite travel deals.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: { callbackUrl?: string };
}) {
  const session = await auth();
  if (session?.user) redirect(searchParams.callbackUrl ?? "/account");

  const callbackUrl = searchParams.callbackUrl ?? "/account";
  const emailConfigured = Boolean(process.env.EMAIL_SERVER_HOST && process.env.EMAIL_SERVER_USER);

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-16">
      <Card className="w-full max-w-md">
        <CardHeader className="items-center text-center">
          <Link href="/" className="mb-2 flex items-center gap-2 text-xl font-bold text-primary">
            <Plane className="h-6 w-6" />
            masia
          </Link>
          <CardTitle>Welcome back</CardTitle>
          <CardDescription>Log in with your email to save searches and track deals.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {!emailConfigured && (
            <p className="rounded-lg bg-muted p-4 text-center text-sm text-muted-foreground">
              Login is being set up right now — check back soon.
            </p>
          )}

          {emailConfigured && (
            <form
              action={async (formData: FormData) => {
                "use server";
                await signIn("nodemailer", { email: formData.get("email"), redirectTo: callbackUrl });
              }}
              className="space-y-3"
            >
              <div className="space-y-1.5">
                <Label htmlFor="email">Email address</Label>
                <Input id="email" name="email" type="email" placeholder="you@example.com" required />
              </div>
              <Button type="submit" className="w-full">
                Send magic link
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                We&apos;ll email you a link — no password needed.
              </p>
            </form>
          )}

          {emailConfigured && (
            <p className="text-center text-xs text-muted-foreground">
              By continuing you agree to masia&apos;s Terms of Service and Privacy Policy.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
