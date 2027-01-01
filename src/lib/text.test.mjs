import test from "node:test";
import assert from "node:assert/strict";
import { plainText, summary } from "./text.mjs";
test("strips tags and decodes entities once", () => {
  assert.equal(plainText("<b>A &amp; B</b>&nbsp;&#8211; C&#x27;s &unknown; &amp;lt;"), "A & B – C's &unknown; &lt;");
  assert.equal(plainText(undefined), "");
});
test("summary skips short lead lines and cuts at a word", () => {
  const long = "word ".repeat(60).trim();
  const out = summary(`<p><a href="#">Click here</a></p><p>${long}</p>`);
  assert.ok(out.length <= 160 && out.endsWith("word…"));
  assert.equal(summary("Plain copy"), "Plain copy");
  assert.equal(summary(null), "");
});
