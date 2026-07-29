import { describe, expect, it } from "vitest";

import {
  encodeEmojiTool,
  getEmojiFromCustomTool,
  isValidEmoji,
} from "./emoji";

describe("emoji tool handoff", () => {
  it.each(["😀", "👩‍🚀", "🏳️‍🌈", "👍🏽"])(
    "accepts one emoji grapheme: %s",
    (emoji) => {
      expect(isValidEmoji(emoji)).toBe(true);
      expect(getEmojiFromCustomTool(encodeEmojiTool(emoji)!)).toBe(emoji);
    },
  );

  it.each(["", "hello", "😀 😀", "😀😀"])(
    "rejects invalid placement content: %s",
    (value) => {
      expect(isValidEmoji(value)).toBe(false);
      expect(encodeEmojiTool(value)).toBe(null);
    },
  );

  it("ignores unrelated custom tools", () => {
    expect(getEmojiFromCustomTool("third-party-tool")).toBe(null);
  });
});
