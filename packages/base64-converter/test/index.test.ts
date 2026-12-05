import assert from "node:assert/strict";
import test from "node:test";
import { Base64BoxError, convertBase64, detectBase64Variant } from "../src/index";

test("converts between alphabets", () => {
  assert.equal(convertBase64("+/+/", { target: "url-safe" }), "-_-_");
  assert.equal(convertBase64("-_-_", { target: "standard" }), "+/+/");
});

test("adds and removes padding", () => {
  assert.equal(convertBase64("aGVsbG8", { target: "standard" }), "aGVsbG8=");
  assert.equal(convertBase64("aGVsbG8=", { target: "standard", padding: false }), "aGVsbG8");
});

test("detects variants", () => {
  assert.deepEqual(detectBase64Variant("aGVsbG8="), { variant: "standard", padding: true });
  assert.deepEqual(detectBase64Variant("-_-_"), { variant: "url-safe", padding: false });
  assert.deepEqual(detectBase64Variant("+/__"), { variant: "unknown", padding: false });
});

test("rejects invalid input", () => {
  assert.throws(() => convertBase64("!!!!", { target: "standard" }), Base64BoxError);
  assert.throws(() => convertBase64("a", { target: "standard" }), Base64BoxError);
});
