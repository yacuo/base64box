import assert from "node:assert/strict";
import test from "node:test";
import { encodeBase64 } from "../src/index";

const bytes = (text: string) => new TextEncoder().encode(text);

test("encodes UTF-8 text", () => {
  assert.equal(encodeBase64(bytes("hello")), "aGVsbG8=");
  assert.equal(encodeBase64(bytes("Hello, 世界!")), "SGVsbG8sIOS4lueVjCE=");
});

test("supports URL-safe alphabet", () => {
  assert.equal(encodeBase64(new Uint8Array([0xfb, 0xff, 0xbf])), "+/+/");
  assert.equal(encodeBase64(new Uint8Array([0xfb, 0xff, 0xbf]), { urlSafe: true }), "-_-_");
});

test("can drop padding", () => {
  assert.equal(encodeBase64(bytes("a")), "YQ==");
  assert.equal(encodeBase64(bytes("a"), { padding: false }), "YQ");
});

test("encodes empty input", () => {
  assert.equal(encodeBase64(new Uint8Array()), "");
});
