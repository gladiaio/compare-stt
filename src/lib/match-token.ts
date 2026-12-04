import crypto from "crypto";

/**
 * Issues an opaque match token. It carries no data: the session, the
 * provider pair and the issue time live only in the `match_tokens` row,
 * looked up by `hashMatchToken(token)` at vote time. This keeps the vote
 * blind, since the client cannot read which provider is Model A or B.
 */
export function generateMatchToken(): string {
  return crypto.randomBytes(32).toString("base64url");
}

export function hashMatchToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex");
}
