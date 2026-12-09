import { generateMatchToken, hashMatchToken } from "./src/lib/match-token";

let passed = 0;
let failed = 0;

function test(name: string, fn: () => void) {
  try {
    fn();
    console.log(`  ✓ ${name}`);
    passed++;
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.log(`  ✗ ${name}`);
    console.log(`    ${msg}`);
    failed++;
  }
}

function assert(condition: boolean, msg: string): asserts condition {
  if (!condition) throw new Error(msg);
}

console.log("\nMatch token tests\n" + "=".repeat(60));

// ── generateMatchToken: opaque, so the vote stays blind ──

test("token is 32 random bytes in base64url", () => {
  const token = generateMatchToken();
  assert(/^[A-Za-z0-9_-]{43}$/.test(token), `unexpected token format: ${token}`);
  assert(Buffer.from(token, "base64url").length === 32, "expected 32 bytes");
});

test("token holds no separators or readable payload", () => {
  const token = generateMatchToken();
  assert(!token.includes("."), `token should not be a dotted payload: ${token}`);
});

test("tokens are unique", () => {
  const tokens = new Set(Array.from({ length: 1000 }, generateMatchToken));
  assert(tokens.size === 1000, `expected 1000 unique tokens, got ${tokens.size}`);
});

// ── hashMatchToken ──

test("hashMatchToken is deterministic", () => {
  const token = generateMatchToken();
  assert(hashMatchToken(token) === hashMatchToken(token), "same token should produce same hash");
});

test("different tokens produce different hashes", () => {
  const t1 = generateMatchToken();
  const t2 = generateMatchToken();
  assert(hashMatchToken(t1) !== hashMatchToken(t2), "different tokens should have different hashes");
});

test("hash is a 64-char hex string (SHA-256)", () => {
  const hash = hashMatchToken(generateMatchToken());
  assert(hash.length === 64, `expected 64 chars, got ${hash.length}`);
  assert(/^[0-9a-f]{64}$/.test(hash), `not a valid hex string: ${hash}`);
});

console.log("=".repeat(60));
console.log(`\n  ${passed} passed, ${failed} failed\n`);
process.exit(failed > 0 ? 1 : 0);
