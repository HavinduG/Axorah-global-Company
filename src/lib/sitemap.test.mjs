import test from "node:test";
import assert from "node:assert/strict";
import { buildSitemap } from "./sitemap.mjs";
test("only canonical www URLs occur, once each", () => {
  const xml = buildSitemap(["/", "/contact", "/", "/project/sample-1", "/contact"]);
  assert.equal(xml.match(/<loc>/g).length, 3);
  assert.equal(xml.match(/<loc>https:\/\/www\.zenontec\.com\//g).length, 3);
  assert.ok(xml.includes("<loc>https://www.zenontec.com/project/sample-1</loc>"));
  assert.ok(!xml.includes("lastmod"));
});
test("reject missing home, wrong hosts, query strings and technical paths", () => {
  assert.throws(() => buildSitemap([]));
  for (const p of ["https://web.zenontec.com/", "//example.org", "/?id=2",
    "/contact#form", "/../", "/_next/chunks", "/wp-json", "/api/leads",
    "/cgi-bin", "/contact/", "/broken<xml", null]) {
    assert.throws(() => buildSitemap(["/", p]));
  }
});
