import assert from "node:assert/strict";
import test from "node:test";
import { Base64BoxError, fileToBase64 } from "../src/index";

test("encodes a Blob to Base64", async () => {
  const file = new Blob(["hello"], { type: "text/plain" });
  assert.equal(await fileToBase64(file), "aGVsbG8=");
});

test("can return a data URI", async () => {
  const file = new Blob(["hello"], { type: "text/plain" });
  assert.equal(await fileToBase64(file, { dataUri: true }), "data:text/plain;base64,aGVsbG8=");
});

test("rejects invalid input", async () => {
  await assert.rejects(() => fileToBase64(undefined as unknown as Blob), Base64BoxError);
});
