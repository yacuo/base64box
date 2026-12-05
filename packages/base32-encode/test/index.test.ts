import assert from "node:assert/strict";
import test from "node:test";
import { encodeBase32 } from "../src/index";

const bytes = (text: string) => new TextEncoder().encode(text);

test("encodes RFC 4648 examples", () => {
  assert.equal(encodeBase32(bytes("hello")), "NBSWY3DP");
  assert.equal(encodeBase32(bytes("abc")), "MFRGG===");
});

test("can drop padding", () => {
  assert.equal(encodeBase32(bytes("abc"), { padding: false }), "MFRGG");
});

test("handles empty input", () => {
  assert.equal(encodeBase32(new Uint8Array()), "");
});
