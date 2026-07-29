import { describe, expect, it } from "vitest";

import { filterEmojis } from "./EmojiPicker";

describe("filterEmojis", () => {
  it("matches normalized names and keywords deterministically", () => {
    expect(filterEmojis("  IDEA ", "all").map(({ emoji }) => emoji)).toEqual([
      "💡",
    ]);
  });

  it("filters by category", () => {
    const results = filterEmojis("food", "food");

    expect(results.length).toBeGreaterThan(0);
    expect(results.every(({ category }) => category === "food")).toBe(true);
  });

  it("returns an empty result for an unknown query", () => {
    expect(filterEmojis("not-an-emoji-keyword", "all")).toEqual([]);
  });
});
