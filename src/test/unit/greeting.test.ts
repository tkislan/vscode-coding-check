import assert from "node:assert/strict";
import { greeting } from "../../greeting";

describe("greeting", () => {
  it("greets the trimmed name", () => {
    assert.equal(greeting("  Ada Lovelace "), "Hello, Ada Lovelace!");
  });

  it("falls back to a bare greeting for a blank name", () => {
    assert.equal(greeting("   "), "Hello!");
  });
});
