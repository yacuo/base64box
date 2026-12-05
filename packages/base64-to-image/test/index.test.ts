import assert from "node:assert/strict";
import test from "node:test";
import { Base64BoxError, base64ToImage, revokeObjectUrl } from "../src/index";

const PNG_1PX =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

test("decodes a data URI into a Blob", async () => {
  const result = await base64ToImage(`data:image/png;base64,${PNG_1PX}`);

  assert.equal(result.mime, "image/png");
  assert.equal(result.blob.type, "image/png");
  assert.ok(result.size > 0);
  assert.ok(result.url.startsWith("blob:"));

  revokeObjectUrl(result.url);
});

test("detects a raw Base64 PNG", async () => {
  const result = await base64ToImage(PNG_1PX);
  assert.equal(result.mime, "image/png");
  revokeObjectUrl(result.url);
});

test("rejects non-base64 data URIs", async () => {
  await assert.rejects(() => base64ToImage("data:text/plain,hello"), Base64BoxError);
});
