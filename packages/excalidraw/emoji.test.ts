import { createEmojiTool, getEmojiFromTool, isValidEmoji } from "./emoji";

describe("emoji tool contract", () => {
  it.each(["😀", "👍🏽", "👨‍👩‍👧‍👦", "❤️", "🇮🇳"])(
    "accepts the emoji sequence %s",
    (emoji) => {
      expect(isValidEmoji(emoji)).toBe(true);
      expect(getEmojiFromTool(createEmojiTool(emoji))).toBe(emoji);
    },
  );

  it.each(["", " hello ", "plain text", "hello😀"])("rejects %j", (value) => {
    expect(isValidEmoji(value)).toBe(false);
    expect(() => createEmojiTool(value)).toThrow("Invalid emoji tool payload");
  });

  it("ignores unrelated and malformed custom tools", () => {
    expect(
      getEmojiFromTool({ type: "custom", customType: "comment" }),
    ).toBeNull();
    expect(
      getEmojiFromTool({ type: "custom", customType: "emoji:plain text" }),
    ).toBeNull();
  });
});
