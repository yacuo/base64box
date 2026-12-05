import assert from "node:assert/strict";
import test from "node:test";
import { Base64BoxError, decodeBase64 } from "../src/index";

const text = (bytes: Uint8Array) => new TextDecoder().decode(bytes);

test("decodes standard Base64", () => {
  assert.equal(text(decodeBase64("aGVsbG8=")), "hello");
});

test("decodes URL-safe Base64", () => {
  assert.deepEqual([...decodeBase64("-_-_", { urlSafe: true })], [0xfb, 0xff, 0xbf]);
});

test("allows missing padding by default", () => {
  assert.equal(text(decodeBase64("YQ")), "a");
  assert.throws(() => decodeBase64("YQ", { allowMissingPadding: false }), Base64BoxError);
});

test("rejects invalid input", () => {
  assert.throws(() => decodeBase64("!!!!"), Base64BoxError);
  assert.throws(() => decodeBase64("a"), Base64BoxError);
  assert.throws(() => decodeBase64("YQ="), Base64BoxError);
});

test("decodes empty input", () => {
  assert.equal(decodeBase64("").length, 0);
});
