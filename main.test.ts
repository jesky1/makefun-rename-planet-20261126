import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { LINE } from "./main.ts";

test("entry is exactly one funny line of under 200 characters", () => {
  assert.equal(LINE.split("\n").length, 1, "must be exactly one line");
  assert.ok(LINE.length >= 1 && LINE.length < 200, `length ${LINE.length} must be 1..199`);
  assert.equal(LINE, LINE.trim(), "no leading/trailing whitespace");
  assert.match(LINE, /^Rename Saturn/, "must name Saturn with its new name");
  assert.match(LINE, /Baggage Claim/, "the funny new name");
  assert.match(LINE, /rings/, "the why must lean on Saturn's own trait: its rings");
  assert.match(LINE, /nobody ever collects theirs/i, "punchline must land at the end");
  console.log(`LINE (${LINE.length} chars): ${LINE}`);
});

test("program writes the same line to /output/entry.txt", () => {
  const written = readFileSync("/output/entry.txt", "utf8");
  assert.equal(written, LINE, "entry.txt must hold exactly the line, no trailing newline");
  assert.ok(written.length < 200, `entry.txt is ${written.length} chars`);
});
