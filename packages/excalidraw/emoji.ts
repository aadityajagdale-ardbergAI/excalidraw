import type { ActiveTool } from "./types";

const EMOJI_TOOL_PREFIX = "emoji:";
const EMOJI_CHARACTER = /[\p{Extended_Pictographic}\p{Emoji_Presentation}]/u;
const EMOJI_SEQUENCE =
  /^[\p{Extended_Pictographic}\p{Emoji_Presentation}\p{Emoji_Modifier}\p{Emoji_Component}\u200D\uFE0F\u20E3]+$/u;

/**
 * Returns whether a value is safe to use as the payload of the emoji tool.
 *
 * Emoji sequences may contain variation selectors, skin-tone modifiers, zero
 * width joiners, and regional indicators, so validation deliberately avoids
 * treating a sequence as a single code point. The length limit prevents the
 * custom-tool payload from being used as an arbitrary text insertion channel.
 */
export const isValidEmoji = (value: string): boolean => {
  return (
    value.length > 0 &&
    value === value.trim() &&
    Array.from(value).length <= 16 &&
    EMOJI_CHARACTER.test(value) &&
    EMOJI_SEQUENCE.test(value)
  );
};

/** Stable interface shared by emoji pickers and the canvas integration. */
export const createEmojiTool = (emoji: string): ActiveTool => {
  if (!isValidEmoji(emoji)) {
    throw new Error("Invalid emoji tool payload");
  }

  return {
    type: "custom",
    customType: `${EMOJI_TOOL_PREFIX}${emoji}`,
  };
};

export const getEmojiFromTool = (tool: {
  type: string;
  customType?: string | null;
}): string | null => {
  if (
    tool.type !== "custom" ||
    typeof tool.customType !== "string" ||
    !tool.customType.startsWith(EMOJI_TOOL_PREFIX)
  ) {
    return null;
  }

  const emoji = tool.customType.slice(EMOJI_TOOL_PREFIX.length);
  return isValidEmoji(emoji) ? emoji : null;
};
