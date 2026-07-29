import { describe, expect, it } from "vitest";

import {
  EMOJI_CATEGORIES,
  EMOJI_OPTIONS,
  filterEmojiOptions,
} from "./EmojiPicker";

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

  it("finds matching emojis across categories", () => {
    expect(filterEmojiOptions("flower").map(({ emoji }) => emoji)).toEqual(
      expect.arrayContaining(["🌻", "🌹", "🌷", "🌸", "🌼", "🌺"]),
    );
  });

  it("provides the WhatsApp-style category order", () => {
    expect(EMOJI_CATEGORIES.map(({ label }) => label)).toEqual([
      "Smileys & People",
      "Animals & Nature",
      "Food & Drink",
      "Activities",
      "Travel & Places",
      "Objects",
      "Symbols",
      "Flags",
    ]);
  });
});
