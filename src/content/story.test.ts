import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const storySource = readFileSync(new URL("./story.ts", import.meta.url), "utf8").replace(/^import .*$/gm, "");

test("the love story is addressed to Shahzado", () => {
  expect(storySource).toMatch(/beloved:\s*"Shahzado"/);
  expect(storySource).not.toMatch(/\b(?:Moiza|Zeeshan)\b/);
});

test("the site copy has no birthday theme or calendar dates", () => {
  expect(storySource).not.toMatch(/\bbirthday\b/i);
  expect(storySource).not.toMatch(/\b(?:\d{1,2}[/-]\d{1,2}(?:[/-]\d{2,4})?|\d{4}|January|February|March|April|May|June|July|August|September|October|November|December)\b/i);
});