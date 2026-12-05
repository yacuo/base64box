import assert from "node:assert/strict";
import test from "node:test";
import { Base64BoxError, base64ToText } from "../src/index";

test("decodes Base64 to text", () => {
  assert.equal(base64ToText("aGVsbG8="), "hello");
  assert.equal(base64ToText("5L2g5aW9"), "你好");
});

test("is lenient with invalid UTF-8 by default", () => {
  assert.equal(base64ToText("/w=="), "\uFFFD");
  assert.throws(() => base64ToText("/w==", { strict: true }), Base64BoxError);
});

test("supports URL-safe input", () => {
  assert.equal(base64ToText("-_-_", { urlSafe: true }).length, 3);
});

test("rejects invalid Base64", () => {
  assert.throws(() => base64ToText("!!!!"), Base64BoxError);
});
