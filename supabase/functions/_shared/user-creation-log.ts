// Records who created an account, from where, and through which Edara path.
// The database already logs every new account as "api"; these helpers complete
// the entry for accounts created through Edara itself.

export type UserCreationSource = "app" | "guest_invite";

/** The caller's public IP: the first address in the forwarding chain. */
export function clientIpFromHeaders(get: (name: string) => string | null): string | null {
  const forwarded = (get("x-forwarded-for") || "").split(",")[0].trim();
  const ip = forwarded || (get("cf-connecting-ip") || "").trim() || (get("x-real-ip") || "").trim();
  return ip || null;
}

export async function recordUserCreation(
  // deno-lint-ignore no-explicit-any
  admin: any,
  req: Request,
  entry: {
    userId: string;
    email: string | null;
    source: UserCreationSource;
    channel: string;
    createdBy?: string | null;
  },
): Promise<void> {
  try {
    let createdByName: string | null = null;
    if (entry.createdBy) {
      const { data } = await admin
        .from("profiles")
        .select("user_name, email")
        .eq("user_id", entry.createdBy)
        .maybeSingle();
      createdByName = data?.user_name || data?.email || null;
    }
    const { error } = await admin.from("user_creation_logs").upsert(
      {
        user_id: entry.userId,
        email: entry.email,
        source: entry.source,
        channel: entry.channel,
        created_by: entry.createdBy ?? null,
        created_by_name: createdByName,
        ip_address: clientIpFromHeaders((name) => req.headers.get(name)),
        user_agent: req.headers.get("user-agent"),
      },
      { onConflict: "user_id" },
    );
    if (error) console.error("user creation log failed:", error.message);
  } catch (e) {
    console.error("user creation log failed:", (e as Error).message);
  }
}
