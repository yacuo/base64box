import assert from "node:assert/strict";
import test from "node:test";
import { Base64BoxError, decodeBase32 } from "../src/index";

const text = (bytes: Uint8Array) => new TextDecoder().decode(bytes);

test("decodes RFC 4648 examples", () => {
  assert.equal(text(decodeBase32("NBSWY3DP")), "hello");
  assert.equal(text(decodeBase32("MFRGG===")), "abc");
});

test("is case-insensitive and ignores whitespace", () => {
  assert.equal(text(decodeBase32("nbsw y3dp")), "hello");
});

test("rejects invalid input", () => {
  assert.throws(() => decodeBase32("MFRGG=AA"), Base64BoxError);
  assert.throws(() => decodeBase32("A"), Base64BoxError);
  assert.throws(() => decodeBase32("MFRG1==="), Base64BoxError);
});
