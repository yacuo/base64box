import assert from "node:assert/strict";
import test from "node:test";
import { Base64BoxError, base64ToPdf, revokeObjectUrl } from "../src/index";

const PDF_TEXT = "%PDF-1.4\nhello";
const PDF_BASE64 = btoa(PDF_TEXT);

test("decodes Base64 into a PDF Blob", async () => {
  const result = await base64ToPdf(PDF_BASE64);

  assert.equal(result.blob.type, "application/pdf");
  assert.equal(result.size, PDF_TEXT.length);
  assert.ok(result.url.startsWith("blob:"));

  revokeObjectUrl(result.url);
});

test("accepts a PDF data URI", async () => {
  const result = await base64ToPdf(`data:application/pdf;base64,${PDF_BASE64}`);
  assert.equal(result.blob.type, "application/pdf");
  revokeObjectUrl(result.url);
});

test("rejects non-PDF input", async () => {
  await assert.rejects(() => base64ToPdf(btoa("hello")), Base64BoxError);
  await assert.rejects(() => base64ToPdf("data:text/plain,hello"), Base64BoxError);
});
