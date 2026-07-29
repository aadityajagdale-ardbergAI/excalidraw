const EMOJI_TOOL_PREFIX = "emoji:";

const containsEmoji = /[\p{Extended_Pictographic}\p{Emoji_Presentation}]/u;

export const isValidEmoji = (value: string) => {
  if (!value || /\s/u.test(value) || !containsEmoji.test(value)) {
    return false;
  }

  const segments = new Intl.Segmenter(undefined, {
    granularity: "grapheme",
  }).segment(value);

  return Array.from(segments).length === 1;
};

/** Handoff contract between the emoji picker and canvas placement. */
export const encodeEmojiTool = (emoji: string) =>
  isValidEmoji(emoji) ? `${EMOJI_TOOL_PREFIX}${emoji}` : null;

export const getEmojiFromCustomTool = (customType: string) => {
  if (!customType.startsWith(EMOJI_TOOL_PREFIX)) {
    return null;
  }

  const emoji = customType.slice(EMOJI_TOOL_PREFIX.length);
  return isValidEmoji(emoji) ? emoji : null;
};
