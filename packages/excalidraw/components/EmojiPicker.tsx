import { useEffect, useMemo, useRef, useState } from "react";

import { Popover } from "radix-ui";

import { trackEvent } from "../analytics";
import { createEmojiTool, getEmojiFromTool } from "../emoji";

import { useExcalidrawContainer } from "./App";
import { IconButton } from "./IconButton";
import { emojiToolIcon } from "./icons";

import "./EmojiPicker.scss";

import type { AppClassProperties, UIAppState } from "../types";

type EmojiOption = {
  emoji: string;
  label: string;
  keywords: readonly string[];
};

type EmojiCategory = {
  id: string;
  label: string;
  icon: string;
  emojis: readonly EmojiOption[];
};

const option = (emoji: string, label: string, keywords: string[] = []) => ({
  emoji,
  label,
  keywords,
});

export const EMOJI_CATEGORIES: readonly EmojiCategory[] = [
  {
    id: "smileys-people",
    label: "Smileys & People",
    icon: "😀",
    emojis: [
      option("😀", "grinning face", ["happy", "smile"]),
      option("😃", "grinning face with big eyes", ["happy", "smile"]),
      option("😄", "grinning squinting face", ["happy", "laugh"]),
      option("😁", "beaming face", ["happy", "grin"]),
      option("😂", "face with tears of joy", ["laugh", "funny"]),
      option("🤣", "rolling on the floor laughing", ["laugh", "funny"]),
      option("😊", "smiling face", ["happy", "blush"]),
      option("😍", "heart eyes", ["love", "heart"]),
      option("🥰", "smiling face with hearts", ["love"]),
      option("😘", "face blowing a kiss", ["love", "kiss"]),
      option("🤔", "thinking face", ["think", "question"]),
      option("😎", "face with sunglasses", ["cool", "sun"]),
      option("😢", "crying face", ["sad", "tear"]),
      option("😭", "loudly crying face", ["sad", "tear"]),
      option("😡", "angry face", ["mad", "rage"]),
      option("👍", "thumbs up", ["yes", "approve", "like"]),
      option("👎", "thumbs down", ["no", "disapprove", "dislike"]),
      option("👏", "clapping hands", ["applause", "congratulations"]),
      option("🙏", "folded hands", ["please", "thanks", "pray"]),
      option("👋", "waving hand", ["hello", "bye"]),
    ],
  },
  {
    id: "animals-nature",
    label: "Animals & Nature",
    icon: "🐻",
    emojis: [
      option("🐶", "dog face", ["pet", "animal"]),
      option("🐱", "cat face", ["pet", "animal"]),
      option("🐭", "mouse face", ["animal"]),
      option("🐰", "rabbit face", ["bunny", "animal"]),
      option("🦊", "fox", ["animal"]),
      option("🐻", "bear", ["animal"]),
      option("🐼", "panda", ["animal"]),
      option("🐨", "koala", ["animal"]),
      option("🦁", "lion", ["animal"]),
      option("🐸", "frog", ["animal"]),
      option("🐵", "monkey face", ["animal"]),
      option("🦋", "butterfly", ["insect", "nature"]),
      option("🌵", "cactus", ["plant", "nature"]),
      option("🌲", "evergreen tree", ["plant", "nature"]),
      option("🌻", "sunflower", ["flower", "nature", "yellow"]),
      option("🌹", "rose", ["flower", "love", "red"]),
      option("🌷", "tulip", ["flower", "nature"]),
      option("🌸", "cherry blossom", ["flower", "nature", "pink"]),
      option("🌼", "blossom", ["flower", "nature"]),
      option("🌺", "hibiscus", ["flower", "nature"]),
    ],
  },
  {
    id: "food-drink",
    label: "Food & Drink",
    icon: "🍔",
    emojis: [
      option("🍎", "red apple", ["fruit", "food"]),
      option("🍌", "banana", ["fruit", "food"]),
      option("🍇", "grapes", ["fruit", "food"]),
      option("🍓", "strawberry", ["fruit", "food"]),
      option("🍉", "watermelon", ["fruit", "food"]),
      option("🥑", "avocado", ["vegetable", "food"]),
      option("🍕", "pizza", ["food"]),
      option("🍔", "hamburger", ["burger", "food"]),
      option("🍟", "french fries", ["food"]),
      option("🌮", "taco", ["food"]),
      option("🍿", "popcorn", ["food", "movie"]),
      option("🍩", "doughnut", ["donut", "sweet"]),
      option("🎂", "birthday cake", ["cake", "party"]),
      option("🍫", "chocolate bar", ["sweet", "food"]),
      option("☕", "hot beverage", ["coffee", "drink"]),
      option("🍵", "teacup", ["tea", "drink"]),
      option("🥤", "cup with straw", ["soda", "drink"]),
      option("🍺", "beer mug", ["drink"]),
    ],
  },
  {
    id: "activities",
    label: "Activities",
    icon: "⚽",
    emojis: [
      option("⚽", "soccer ball", ["football", "sport"]),
      option("🏀", "basketball", ["sport"]),
      option("🏈", "american football", ["sport"]),
      option("⚾", "baseball", ["sport"]),
      option("🎾", "tennis", ["sport"]),
      option("🏐", "volleyball", ["sport"]),
      option("🏆", "trophy", ["winner", "award"]),
      option("🥇", "gold medal", ["winner", "award"]),
      option("🎯", "bullseye", ["target", "goal"]),
      option("🎮", "video game", ["gaming", "controller"]),
      option("🎨", "artist palette", ["art", "paint"]),
      option("🎸", "guitar", ["music", "instrument"]),
      option("🎉", "party popper", ["celebrate", "success"]),
      option("🎁", "wrapped gift", ["present", "birthday"]),
    ],
  },
  {
    id: "travel-places",
    label: "Travel & Places",
    icon: "🚗",
    emojis: [
      option("🚗", "car", ["vehicle", "travel"]),
      option("🚕", "taxi", ["vehicle", "travel"]),
      option("🚌", "bus", ["vehicle", "travel"]),
      option("🚲", "bicycle", ["bike", "travel"]),
      option("✈️", "airplane", ["flight", "travel"]),
      option("🚀", "rocket", ["launch", "space"]),
      option("🚢", "ship", ["boat", "travel"]),
      option("🏠", "house", ["home", "building"]),
      option("🏢", "office building", ["work", "city"]),
      option("🏖️", "beach", ["vacation", "travel"]),
      option("🏔️", "snow mountain", ["nature", "travel"]),
      option("🌍", "globe", ["earth", "world"]),
      option("☀️", "sun", ["weather", "hot"]),
      option("🌙", "crescent moon", ["night", "weather"]),
      option("🌈", "rainbow", ["weather", "color"]),
    ],
  },
  {
    id: "objects",
    label: "Objects",
    icon: "💡",
    emojis: [
      option("💡", "light bulb", ["idea", "insight"]),
      option("📱", "mobile phone", ["smartphone", "technology"]),
      option("💻", "laptop", ["computer", "technology"]),
      option("⌚", "watch", ["time", "clock"]),
      option("📷", "camera", ["photo", "picture"]),
      option("📌", "pushpin", ["pin", "important"]),
      option("📅", "calendar", ["date", "schedule"]),
      option("⏰", "alarm clock", ["time", "deadline"]),
      option("🔒", "locked", ["secure", "private"]),
      option("🔗", "link", ["url", "connection"]),
      option("✏️", "pencil", ["write", "edit"]),
      option("📝", "memo", ["note", "write"]),
      option("📚", "books", ["read", "education"]),
      option("🔍", "magnifying glass", ["search", "find"]),
    ],
  },
  {
    id: "symbols",
    label: "Symbols",
    icon: "❤️",
    emojis: [
      option("❤️", "red heart", ["love", "like"]),
      option("🧡", "orange heart", ["love"]),
      option("💛", "yellow heart", ["love"]),
      option("💚", "green heart", ["love"]),
      option("💙", "blue heart", ["love"]),
      option("💜", "purple heart", ["love"]),
      option("✅", "check mark button", ["done", "complete", "yes"]),
      option("❌", "cross mark", ["wrong", "no", "cancel"]),
      option("⚠️", "warning", ["alert", "caution"]),
      option("⭐", "star", ["favorite", "rating"]),
      option("🔥", "fire", ["hot", "popular"]),
      option("💯", "hundred points", ["perfect", "score"]),
      option("❓", "question mark", ["help", "question"]),
      option("❗", "exclamation mark", ["important", "alert"]),
    ],
  },
  {
    id: "flags",
    label: "Flags",
    icon: "🏳️",
    emojis: [
      option("🏳️", "white flag", ["flag"]),
      option("🏴", "black flag", ["flag"]),
      option("🏁", "chequered flag", ["race", "finish"]),
      option("🚩", "triangular flag", ["marker", "warning"]),
      option("🇮🇳", "India flag", ["country", "flag"]),
      option("🇺🇸", "United States flag", ["usa", "country", "flag"]),
      option("🇬🇧", "United Kingdom flag", ["uk", "country", "flag"]),
      option("🇨🇦", "Canada flag", ["country", "flag"]),
      option("🇯🇵", "Japan flag", ["country", "flag"]),
      option("🇩🇪", "Germany flag", ["country", "flag"]),
      option("🇫🇷", "France flag", ["country", "flag"]),
      option("🇧🇷", "Brazil flag", ["country", "flag"]),
    ],
  },
] as const;

export const EMOJI_OPTIONS = EMOJI_CATEGORIES.flatMap(({ emojis }) => emojis);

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

const RECENT_EMOJI_KEY = "excalidraw-recent-emojis";
const MAX_RECENT_EMOJIS = 18;

const readRecentEmojis = (): string[] => {
  try {
    const value = JSON.parse(localStorage.getItem(RECENT_EMOJI_KEY) ?? "[]");
    return Array.isArray(value)
      ? value.filter((emoji) =>
          EMOJI_OPTIONS.some((option) => option.emoji === emoji),
        )
      : [];
  } catch {
    return [];
  }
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
  const [recentEmojis, setRecentEmojis] = useState(readRecentEmojis);
  const activeEmoji = getEmojiFromTool(activeTool);
  const [selectedEmoji, setSelectedEmoji] = useState(
    activeEmoji ?? EMOJI_OPTIONS[0].emoji,
  );
  const searchRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { container } = useExcalidrawContainer();
  const filteredOptions = useMemo(() => filterEmojiOptions(query), [query]);
  const isActive = activeEmoji !== null;
  const isDisabled =
    app.props.activeTool != null &&
    getEmojiFromTool(app.props.activeTool) === null;

  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => searchRef.current?.focus());
    } else {
      setQuery("");
    }
  }, [isOpen]);

  useEffect(() => {
    if (activeEmoji) {
      setSelectedEmoji(activeEmoji);
    }
  }, [activeEmoji]);

  useEffect(() => app.onPointerDownEmitter.on(() => setIsOpen(false)), [app]);

  const selectEmoji = (emoji: string) => {
    setSelectedEmoji(emoji);
    setRecentEmojis((current) => {
      const next = [emoji, ...current.filter((item) => item !== emoji)].slice(
        0,
        MAX_RECENT_EMOJIS,
      );
      try {
        localStorage.setItem(RECENT_EMOJI_KEY, JSON.stringify(next));
      } catch {
        // Storage may be unavailable in privacy-restricted environments.
      }
      return next;
    });
    app.props.onEmojiSelect?.(emoji);
    app.setActiveTool(createEmojiTool(emoji));
    trackEvent("toolbar", "emoji", "ui");
    setIsOpen(false);
  };

  const jumpToCategory = (categoryId: string) => {
    setQuery("");
    requestAnimationFrame(() => {
      scrollRef.current
        ?.querySelector<HTMLElement>(`[data-category="${categoryId}"]`)
        ?.scrollIntoView({ block: "start" });
    });
  };

  const renderOption = ({ emoji, label }: EmojiOption) => (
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
  );

  const hasQuery = query.trim().length > 0;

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
            className="emoji-picker__category-nav"
            aria-label="Emoji categories"
          >
            {recentEmojis.length > 0 && (
              <button
                type="button"
                title="Recent"
                aria-label="Recent"
                onClick={() => jumpToCategory("recent")}
              >
                🕘
              </button>
            )}
            {EMOJI_CATEGORIES.map(({ id, label, icon }) => (
              <button
                type="button"
                title={label}
                aria-label={label}
                key={id}
                onClick={() => jumpToCategory(id)}
              >
                {icon}
              </button>
            ))}
          </div>
          <div
            ref={scrollRef}
            className="emoji-picker__scroll"
            role="listbox"
            aria-label="Emojis"
          >
            {hasQuery ? (
              <section className="emoji-picker__section">
                <h3>Search results</h3>
                <div className="emoji-picker__grid">
                  {filteredOptions.map(renderOption)}
                </div>
                {!filteredOptions.length && (
                  <div className="emoji-picker__empty">No emoji found</div>
                )}
              </section>
            ) : (
              <>
                {recentEmojis.length > 0 && (
                  <section
                    className="emoji-picker__section"
                    data-category="recent"
                  >
                    <h3>Recent</h3>
                    <div className="emoji-picker__grid">
                      {recentEmojis
                        .map((emoji) =>
                          EMOJI_OPTIONS.find((item) => item.emoji === emoji),
                        )
                        .filter((item): item is EmojiOption => Boolean(item))
                        .map(renderOption)}
                    </div>
                  </section>
                )}
                {EMOJI_CATEGORIES.map(({ id, label, emojis }) => (
                  <section
                    className="emoji-picker__section"
                    data-category={id}
                    key={id}
                  >
                    <h3>{label}</h3>
                    <div className="emoji-picker__grid">
                      {emojis.map(renderOption)}
                    </div>
                  </section>
                ))}
              </>
            )}
          </div>
          <Popover.Arrow className="emoji-picker__arrow" />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
};
