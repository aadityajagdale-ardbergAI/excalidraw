import { describe, expect, it } from "vitest";

import { EMOJI_OPTIONS, filterEmojiOptions } from "./EmojiPicker";

describe("filterEmojiOptions", () => {
  it("returns every emoji for an empty query", () => {
    expect(filterEmojiOptions("   ")).toBe(EMOJI_OPTIONS);
  });

  it("matches labels and keywords without regard to case", () => {
    expect(filterEmojiOptions("IDEA").map(({ emoji }) => emoji)).toContain(
      "💡",
    );
    expect(filterEmojiOptions("tears").map(({ emoji }) => emoji)).toContain(
      "😂",
    );
  });

  it("matches the emoji character itself", () => {
    expect(filterEmojiOptions("🚀").map(({ emoji }) => emoji)).toEqual(["🚀"]);
  });
});
