import assert from "node:assert/strict";
import test from "node:test";
import { textToBase64 } from "../src/index";

test("encodes UTF-8 text", () => {
  assert.equal(textToBase64("hello"), "aGVsbG8=");
  assert.equal(textToBase64("你好，Base64"), "5L2g5aW977yMQmFzZTY0");
});

test("supports URL-safe and no padding", () => {
  assert.equal(textToBase64("??", { urlSafe: true, padding: false }), "Pz8");
  assert.equal(textToBase64("a", { padding: false }), "YQ");
});
