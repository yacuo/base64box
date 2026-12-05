import assert from "node:assert/strict";
import test from "node:test";
import { Base64BoxError, imageToBase64 } from "../src/index";

const PNG_1PX =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

const pngBytes = () => Uint8Array.from(atob(PNG_1PX), (char) => char.charCodeAt(0));

test("converts a PNG blob", async () => {
  const file = new Blob([pngBytes()], { type: "image/png" });
  const result = await imageToBase64(file);

  assert.equal(result.mime, "image/png");
  assert.equal(result.base64, PNG_1PX);
  assert.equal(result.dataUri, `data:image/png;base64,${PNG_1PX}`);
  assert.equal(result.size, pngBytes().length);
});

test("rejects non-image files", async () => {
  const file = new Blob(["hello"], { type: "text/plain" });
  await assert.rejects(() => imageToBase64(file), Base64BoxError);
});
