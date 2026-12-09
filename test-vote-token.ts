/** /api/vote match token regressions: fake DB, no real Postgres. */
import assert from "node:assert/strict";
import Module, { createRequire } from "node:module";
import { generateMatchToken, hashMatchToken } from "./src/lib/match-token";

const require = createRequire(import.meta.url);
function mockModule(id: string, exports: unknown) {
  const resolved = require.resolve(id);
  const replacement = new Module(resolved);
  replacement.exports = exports;
  replacement.loaded = true;
  require.cache[resolved] = replacement;
}

interface Row {
  tokenHash: string;
  sessionId: string;
  providerAId: string;
  providerBId: string;
  issuedAt: Date;
  consumedAt: Date | null;
}
const rows = new Map<string, Row>();
const votes: { sessionId: string; providerAId: string; providerBId: string; winnerId: string | null }[] = [];

const matchToken = {
  findUnique: async ({ where }: { where: { tokenHash: string } }) => rows.get(where.tokenHash) ?? null,
  updateMany: async ({ where, data }: { where: { tokenHash: string }; data: { consumedAt: Date } }) => {
    const row = rows.get(where.tokenHash);
    if (!row || row.consumedAt) return { count: 0 };
    row.consumedAt = data.consumedAt;
    return { count: 1 };
  },
};
const tx = {
  matchToken,
  vote: {
    count: async () => 0,
    create: async ({ data }: { data: (typeof votes)[number] }) => { votes.push(data); return data; },
  },
  session: { findUnique: async () => ({ id: "s" }), create: async () => ({ id: "s" }) },
};
mockModule("./src/lib/db", { prisma: {
  ...tx,
  $transaction: async <T>(fn: (t: typeof tx) => Promise<T>) => fn(tx),
  provider: {
    findUnique: async ({ where }: { where: { id: string } }) =>
      ({ id: where.id, slug: where.id, name: where.id.toUpperCase(), logoUrl: "" }),
  },
} });
mockModule("./src/lib/rate-limit", {
  checkRateLimit: async () => ({ allowed: true, retryAfterMs: 0 }),
  getClientIp: () => "127.0.0.1",
});

function issue(ageMs: number): string {
  const token = generateMatchToken();
  rows.set(hashMatchToken(token), {
    tokenHash: hashMatchToken(token),
    sessionId: "sess1",
    providerAId: "gladia",
    providerBId: "deepgram",
    issuedAt: new Date(Date.now() - ageMs),
    consumedAt: null,
  });
  return token;
}

const request = (body: unknown) => new Request("http://localhost/api/vote", {
  method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
});

async function main() {
  const { POST: vote } = require("./src/app/api/vote/route");

  // Unknown tokens are rejected, including the old readable formats
  for (const token of [
    generateMatchToken(),
    "sess1.gladia.deepgram.1700000000000.forgedSig",
    "sess1.gladia.deepgram.forgedSig",
  ]) {
    assert.equal((await vote(request({ matchToken: token, choice: "a" }))).status, 403);
  }
  assert.equal((await vote(request({ matchToken: { x: 1 }, choice: "a" }))).status, 403);
  assert.equal(votes.length, 0, "rejected tokens must not record a vote");

  // The minimum delay uses the server-side issue time and does not burn the token
  const fresh = issue(0);
  assert.equal((await vote(request({ matchToken: fresh, choice: "a" }))).status, 429);
  assert.equal(rows.get(hashMatchToken(fresh))!.consumedAt, null);

  // A valid token records the pair stored server-side
  const token = issue(60_000);
  const ok = await vote(request({ matchToken: token, choice: "b" }));
  assert.equal(ok.status, 200);
  const body = await ok.json();
  assert.equal(body.providerA.id, "gladia");
  assert.equal(body.providerB.id, "deepgram");
  assert.deepEqual(votes, [
    { sessionId: "sess1", providerAId: "gladia", providerBId: "deepgram", winnerId: "deepgram" },
  ]);

  // Replay is rejected
  assert.equal((await vote(request({ matchToken: token, choice: "a" }))).status, 409);
  assert.equal(votes.length, 1);

  console.log("Vote match token tests: passed");
}
main().catch((err) => { console.error(err); process.exitCode = 1; });
