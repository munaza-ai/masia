import type { NextAuthConfig } from "next-auth";

/**
 * Edge-safe auth config (no Prisma adapter, no Nodemailer) - consumed by
 * middleware.ts which runs on the Edge runtime. The full config with the
 * Prisma adapter and Email provider lives in auth.ts.
 */
export default {
  providers: [],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth, request }) {
      const isAdminRoute = request.nextUrl.pathname.startsWith("/admin");
      if (!isAdminRoute) return true;
      return auth?.user?.role === "admin";
    },
  },
} satisfies NextAuthConfig;
