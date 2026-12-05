import { getSql } from "@/lib/db";

function envSet(name: string, { lower = false }: { lower?: boolean } = {}): Set<string> {
  return new Set(
    (process.env[name] ?? "")
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean)
      .map((value) => (lower ? value.toLowerCase() : value)),
  );
}

// Owner identity comes from the host environment, never from values in this file.
const OWNER_EMAILS = envSet("OWNER_EMAILS", { lower: true });
const OWNER_ACCOUNT_IDS = envSet("OWNER_ACCOUNT_IDS");

export class ForbiddenError extends Error {
  readonly status = 403;
  constructor() {
    super("Forbidden");
    this.name = "ForbiddenError";
  }
}

function normalize(value: string): string {
  return value.trim().toLowerCase();
}

function pick(row: Record<string, unknown>, ...keys: string[]): string {
  for (const key of keys) {
    const value = row[key];
    if (typeof value === "string" && value) return value;
    if (typeof value === "boolean") return value ? "true" : "false";
  }
  return "";
}

function emailIsOwner(email: string): boolean {
  const value = normalize(email);
  if (!value || value.endsWith("@viewer.grok.invalid")) return false;
  return OWNER_EMAILS.has(value);
}

function accountIsOwner(accountId: string): boolean {
  const id = accountId.trim();
  if (!id) return false;
  if (OWNER_ACCOUNT_IDS.has(id)) return true;
  return [...OWNER_ACCOUNT_IDS].some(
    (ownerId) => id === ownerId || id.endsWith(`:${ownerId}`) || id.endsWith(`|${ownerId}`),
  );
}

export async function userIsOwner(userId: string): Promise<boolean> {
  const sql = await getSql();
  const users = await sql<Record<string, unknown>>`
    select email
    from "user"
    where id = ${userId}
    limit 1
  `;
  const user = users[0];
  const email = user ? pick(user, "email") : "";
  if (emailIsOwner(email)) return true;

  const accounts = await sql<Record<string, unknown>>`
    select "accountId" as account_id, "providerId" as provider_id
    from account
    where "userId" = ${userId}
  `;

  return accounts.some((account) => accountIsOwner(pick(account, "account_id", "accountId")));
}
