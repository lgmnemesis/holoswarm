import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { authMiddleware } from "@/lib/auth/middleware";
import { getSql } from "@/lib/db";

const JoinInput = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254)
    .email(),
});

export type WaitlistRow = {
  email: string;
  created_at: string;
};

async function currentCount(): Promise<number> {
  const sql = await getSql();
  const rows = await sql<{ n: number }>`select count(*)::int as n from waitlist`;
  return rows[0]?.n ?? 0;
}

export const waitlistCount = createServerFn({ method: "GET" }).handler(async () => {
  return currentCount();
});

export const joinWaitlist = createServerFn({ method: "POST" })
  .validator((input: unknown) => JoinInput.parse(input))
  .handler(async ({ data }) => {
    const sql = await getSql();
    const inserted = await sql<{ email: string }>`
      insert into waitlist (email)
      values (${data.email})
      on conflict (email) do nothing
      returning email
    `;
    return {
      status: inserted.length > 0 ? ("joined" as const) : ("exists" as const),
      count: await currentCount(),
    };
  });

export const getOwnerAccess = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { userIsOwner } = await import("@/lib/owner.server");
    return { owner: await userIsOwner(context.userId) };
  });

export const listWaitlist = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { ForbiddenError, userIsOwner } = await import("@/lib/owner.server");
    if (!(await userIsOwner(context.userId))) throw new ForbiddenError();
    const sql = await getSql();
    return sql<WaitlistRow>`
      select email, created_at::text as created_at
      from waitlist
      order by created_at asc
    `;
  });
