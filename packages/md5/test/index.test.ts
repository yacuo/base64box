import assert from "node:assert/strict";
import test from "node:test";
import { md5, md5Hex } from "../src/index";

test("matches known MD5 vectors", () => {
  assert.equal(md5Hex(""), "d41d8cd98f00b204e9800998ecf8427e");
  assert.equal(md5Hex("abc"), "900150983cd24fb0d6963f7d28e17f72");
  assert.equal(md5Hex("hello"), "5d41402abc4b2a76b9719d911017c592");
});

test("accepts bytes", () => {
  const bytes = new TextEncoder().encode("abc");
  assert.equal(md5Hex(bytes), "900150983cd24fb0d6963f7d28e17f72");
  assert.equal(md5(bytes).length, 16);
});
