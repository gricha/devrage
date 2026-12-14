import assert from "node:assert/strict";
import test from "node:test";
import { detect } from "../dist/lib/detector/index.js";

test("repeated letters do not duplicate or shift matches", () => {
  const { matches } = detect("hello fuck shiiit");
  assert.deepEqual(matches.map((match) => match.index), [6, 11]);
});
