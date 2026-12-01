import assert from "node:assert/strict";
import { createServer, type IncomingMessage } from "node:http";
import type { AddressInfo } from "node:net";
import { transcribeWithYoob } from "./src/lib/providers/yoob";
import { PROVIDERS } from "./src/lib/providers";

let passed = 0;
let failed = 0;

async function test(name: string, fn: () => Promise<void> | void) {
  try {
    await fn();
    passed++;
    console.log(`  ok  ${name}`);
  } catch (err) {
    failed++;
    console.error(`  FAIL ${name}:`, err);
  }
}

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve) => {
    const chunks: Buffer[] = [];
    req.on("data", (c: Buffer) => chunks.push(c));
    req.on("end", () => resolve(Buffer.concat(chunks).toString("latin1")));
  });
}

async function withServer(
  handler: (req: IncomingMessage, body: string) => { status: number; body: string },
  fn: (baseUrl: string) => Promise<void>
) {
  const server = createServer(async (req, res) => {
    const body = await readBody(req);
    const out = handler(req, body);
    res.writeHead(out.status, { "Content-Type": "application/json" });
    res.end(out.body);
  });
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const { port } = server.address() as AddressInfo;
  try {
    await fn(`http://127.0.0.1:${port}/v1`);
  } finally {
    server.close();
  }
}

async function main() {
  await test("provider metadata", () => {
    const p = PROVIDERS.find((x) => x.slug === "yoob");
    assert.ok(p);
    assert.equal(p.logoUrl, "/providers/yoob.svg");
    assert.equal(p.model, "Yoob-ASR-Pro v1");
  });

  await test("missing key throws a not-set error", async () => {
    delete process.env.YOOB_API_KEY;
    await assert.rejects(transcribeWithYoob(Buffer.from("x"), "audio/wav"), /YOOB_API_KEY not set/);
  });

  await test("posts multipart audio and parses the transcript", async () => {
    let seen: { url?: string; auth?: string; body?: string } = {};
    await withServer(
      (req, body) => {
        seen = { url: req.url, auth: req.headers.authorization, body };
        return { status: 200, body: JSON.stringify({ text: "  hello world " }) };
      },
      async (baseUrl) => {
        process.env.YOOB_API_KEY = "test-key";
        process.env.YOOB_API_BASE_URL = baseUrl + "/";
        const out = await transcribeWithYoob(Buffer.from("RIFFdata"), "audio/wav");
        assert.equal(out.transcript, "hello world");
        assert.deepEqual(out.words, []);
        assert.ok(out.durationMs >= 0);
      }
    );
    assert.equal(seen.url, "/v1/audio/transcriptions");
    assert.equal(seen.auth, "Bearer test-key");
    assert.match(seen.body ?? "", /name="model"\r\n\r\nyoob-asr-pro-v1/);
    assert.match(seen.body ?? "", /name="response_format"\r\n\r\njson/);
    assert.match(seen.body ?? "", /filename="audio\.wav"/);
  });

  await test("HTTP errors carry the status for retry handling", async () => {
    await withServer(
      () => ({ status: 401, body: JSON.stringify({ error: "invalid key" }) }),
      async (baseUrl) => {
        process.env.YOOB_API_KEY = "bad";
        process.env.YOOB_API_BASE_URL = baseUrl;
        await assert.rejects(transcribeWithYoob(Buffer.from("x"), "audio/webm"), /Yoob HTTP 401: .*invalid key/);
      }
    );
  });

  console.log(`\n${passed} passed, ${failed} failed\n`);
  if (failed > 0) process.exit(1);
}

main();
