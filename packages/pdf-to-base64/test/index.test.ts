import assert from "node:assert/strict";
import test from "node:test";
import { Base64BoxError, pdfToBase64 } from "../src/index";

test("converts a PDF blob", async () => {
  const file = new Blob(["%PDF-1.4\nhello"], { type: "application/pdf" });
  const result = await pdfToBase64(file);

  assert.ok(result.base64.startsWith("JVBERi0"));
  assert.equal(result.dataUri, `data:application/pdf;base64,${result.base64}`);
  assert.equal(result.size, 14);
});

test("rejects non-PDF input", async () => {
  const file = new Blob(["not a pdf"], { type: "text/plain" });
  await assert.rejects(() => pdfToBase64(file), Base64BoxError);
});
