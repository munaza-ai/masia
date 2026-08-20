import { redirect } from "next/navigation";

import { auth } from "@/auth";

export const metadata = {
  title: "Admin dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (session?.user?.role !== "admin") {
    redirect("/login?callbackUrl=/admin");
  }

  return <div className="container py-10">{children}</div>;
}
