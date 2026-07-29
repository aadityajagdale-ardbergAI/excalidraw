import { useEffect, useMemo, useRef, useState } from "react";

import { Popover } from "radix-ui";

import { trackEvent } from "../analytics";

import { useExcalidrawContainer } from "./App";
import { IconButton } from "./IconButton";
import { emojiToolIcon } from "./icons";

import "./EmojiPicker.scss";

import type { AppClassProperties, UIAppState } from "../types";

export const EMOJI_TOOL_CUSTOM_TYPE = "emoji";

type EmojiOption = {
  emoji: string;
  label: string;
  keywords: readonly string[];
};

export const EMOJI_OPTIONS: readonly EmojiOption[] = [
  { emoji: "😀", label: "grinning face", keywords: ["happy", "smile"] },
  {
    emoji: "😂",
    label: "face with tears of joy",
    keywords: ["laugh", "funny"],
  },
  {
    emoji: "😍",
    label: "smiling face with heart eyes",
    keywords: ["love", "heart"],
  },
  { emoji: "🤔", label: "thinking face", keywords: ["think", "question"] },
  { emoji: "😢", label: "crying face", keywords: ["sad", "tear"] },
  {
    emoji: "😎",
    label: "smiling face with sunglasses",
    keywords: ["cool", "sun"],
  },
  { emoji: "👍", label: "thumbs up", keywords: ["yes", "approve", "like"] },
  {
    emoji: "👎",
    label: "thumbs down",
    keywords: ["no", "disapprove", "dislike"],
  },
  {
    emoji: "👏",
    label: "clapping hands",
    keywords: ["applause", "congratulations"],
  },
  {
    emoji: "🙏",
    label: "folded hands",
    keywords: ["please", "thanks", "pray"],
  },
  { emoji: "❤️", label: "red heart", keywords: ["love", "like"] },
  { emoji: "💡", label: "light bulb", keywords: ["idea", "insight"] },
  {
    emoji: "✅",
    label: "check mark button",
    keywords: ["done", "complete", "yes"],
  },
  { emoji: "❌", label: "cross mark", keywords: ["wrong", "no", "cancel"] },
  { emoji: "⚠️", label: "warning", keywords: ["alert", "caution"] },
  { emoji: "⭐", label: "star", keywords: ["favorite", "rating"] },
  { emoji: "🔥", label: "fire", keywords: ["hot", "popular"] },
  { emoji: "🎉", label: "party popper", keywords: ["celebrate", "success"] },
  { emoji: "🚀", label: "rocket", keywords: ["launch", "fast"] },
  { emoji: "📌", label: "pushpin", keywords: ["pin", "important"] },
  { emoji: "📅", label: "calendar", keywords: ["date", "schedule"] },
  { emoji: "⏰", label: "alarm clock", keywords: ["time", "deadline"] },
  { emoji: "🔒", label: "locked", keywords: ["secure", "private"] },
  { emoji: "🔗", label: "link", keywords: ["url", "connection"] },
] as const;

export const filterEmojiOptions = (query: string) => {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  if (!normalizedQuery) {
    return EMOJI_OPTIONS;
  }
  return EMOJI_OPTIONS.filter(({ emoji, label, keywords }) =>
    [emoji, label, ...keywords].some((term) =>
      term.toLocaleLowerCase().includes(normalizedQuery),
    ),
  );
};

export const EmojiPicker = ({
  app,
  activeTool,
}: {
  app: AppClassProperties;
  activeTool: UIAppState["activeTool"];
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedEmoji, setSelectedEmoji] = useState(EMOJI_OPTIONS[0].emoji);
  const searchRef = useRef<HTMLInputElement>(null);
  const { container } = useExcalidrawContainer();
  const filteredOptions = useMemo(() => filterEmojiOptions(query), [query]);
  const isActive =
    activeTool.type === "custom" &&
    activeTool.customType === EMOJI_TOOL_CUSTOM_TYPE;
  const isDisabled =
    app.props.activeTool != null &&
    !(
      app.props.activeTool.type === "custom" &&
      app.props.activeTool.customType === EMOJI_TOOL_CUSTOM_TYPE
    );

  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => searchRef.current?.focus());
    } else {
      setQuery("");
    }
  }, [isOpen]);

  useEffect(() => app.onPointerDownEmitter.on(() => setIsOpen(false)), [app]);

  const selectEmoji = (emoji: string) => {
    setSelectedEmoji(emoji);
    app.props.onEmojiSelect?.(emoji);
    app.setActiveTool({ type: "custom", customType: EMOJI_TOOL_CUSTOM_TYPE });
    trackEvent("toolbar", "emoji", "ui");
    setIsOpen(false);
  };

  return (
    <Popover.Root open={isOpen} onOpenChange={setIsOpen}>
      <Popover.Trigger asChild>
        <IconButton
          type="toggle"
          icon={
            isActive ? <span aria-hidden>{selectedEmoji}</span> : emojiToolIcon
          }
          checked={isActive}
          disabled={isDisabled}
          title="Emoji"
          aria-label="Emoji"
          data-testid="toolbar-emoji"
          onSelect={() => setIsOpen((open) => !open)}
        />
      </Popover.Trigger>
      <Popover.Portal container={container ?? undefined}>
        <Popover.Content
          className="emoji-picker"
          sideOffset={16}
          collisionBoundary={container ?? undefined}
          aria-label="Emoji picker"
        >
          <input
            ref={searchRef}
            className="emoji-picker__search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search emoji"
            aria-label="Search emoji"
          />
          <div
            className="emoji-picker__grid"
            role="listbox"
            aria-label="Emojis"
          >
            {filteredOptions.map(({ emoji, label }) => (
              <button
                className="emoji-picker__option"
                type="button"
                role="option"
                aria-label={label}
                aria-selected={selectedEmoji === emoji}
                key={emoji}
                onClick={() => selectEmoji(emoji)}
              >
                {emoji}
              </button>
            ))}
            {!filteredOptions.length && (
              <div className="emoji-picker__empty">No emoji found</div>
            )}
          </div>
          <Popover.Arrow className="emoji-picker__arrow" />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
};
