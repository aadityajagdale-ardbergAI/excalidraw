import { useMemo, useState } from "react";

import { t } from "../i18n";

import { Dialog } from "./Dialog";

import "./EmojiPicker.scss";

export type EmojiEntry = {
  emoji: string;
  name: string;
  keywords: readonly string[];
  category: "people" | "nature" | "food" | "activities" | "objects";
};

export const EMOJIS: readonly EmojiEntry[] = [
  {
    emoji: "😀",
    name: "grinning face",
    keywords: ["happy", "smile"],
    category: "people",
  },
  {
    emoji: "😂",
    name: "face with tears of joy",
    keywords: ["laugh", "funny"],
    category: "people",
  },
  {
    emoji: "😍",
    name: "smiling face with heart eyes",
    keywords: ["love", "heart"],
    category: "people",
  },
  {
    emoji: "🤔",
    name: "thinking face",
    keywords: ["question", "hmm"],
    category: "people",
  },
  {
    emoji: "👍",
    name: "thumbs up",
    keywords: ["yes", "approve"],
    category: "people",
  },
  {
    emoji: "👏",
    name: "clapping hands",
    keywords: ["applause", "congrats"],
    category: "people",
  },
  {
    emoji: "🎉",
    name: "party popper",
    keywords: ["celebrate", "confetti"],
    category: "activities",
  },
  {
    emoji: "⚽",
    name: "soccer ball",
    keywords: ["football", "sport"],
    category: "activities",
  },
  {
    emoji: "🏆",
    name: "trophy",
    keywords: ["winner", "award"],
    category: "activities",
  },
  {
    emoji: "🎯",
    name: "bullseye",
    keywords: ["target", "goal"],
    category: "activities",
  },
  {
    emoji: "❤️",
    name: "red heart",
    keywords: ["love", "like"],
    category: "people",
  },
  { emoji: "🔥", name: "fire", keywords: ["hot", "flame"], category: "nature" },
  {
    emoji: "⭐",
    name: "star",
    keywords: ["favorite", "rating"],
    category: "nature",
  },
  {
    emoji: "☀️",
    name: "sun",
    keywords: ["weather", "bright"],
    category: "nature",
  },
  {
    emoji: "🌈",
    name: "rainbow",
    keywords: ["weather", "color"],
    category: "nature",
  },
  {
    emoji: "🌱",
    name: "seedling",
    keywords: ["plant", "grow"],
    category: "nature",
  },
  {
    emoji: "🐶",
    name: "dog face",
    keywords: ["pet", "animal"],
    category: "nature",
  },
  {
    emoji: "🐱",
    name: "cat face",
    keywords: ["pet", "animal"],
    category: "nature",
  },
  {
    emoji: "🍎",
    name: "red apple",
    keywords: ["fruit", "food"],
    category: "food",
  },
  { emoji: "🍕", name: "pizza", keywords: ["food", "slice"], category: "food" },
  {
    emoji: "☕",
    name: "hot beverage",
    keywords: ["coffee", "drink"],
    category: "food",
  },
  {
    emoji: "🎂",
    name: "birthday cake",
    keywords: ["food", "celebrate"],
    category: "food",
  },
  {
    emoji: "💡",
    name: "light bulb",
    keywords: ["idea", "insight"],
    category: "objects",
  },
  {
    emoji: "✅",
    name: "check mark button",
    keywords: ["done", "complete"],
    category: "objects",
  },
  {
    emoji: "❌",
    name: "cross mark",
    keywords: ["no", "cancel"],
    category: "objects",
  },
  {
    emoji: "⚠️",
    name: "warning",
    keywords: ["alert", "caution"],
    category: "objects",
  },
  {
    emoji: "🚀",
    name: "rocket",
    keywords: ["launch", "space"],
    category: "objects",
  },
  {
    emoji: "📌",
    name: "pushpin",
    keywords: ["pin", "location"],
    category: "objects",
  },
] as const;

export const filterEmojis = (
  query: string,
  category: EmojiEntry["category"] | "all",
) => {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  return EMOJIS.filter((entry) => {
    const inCategory = category === "all" || entry.category === category;
    const searchable = `${entry.name} ${entry.keywords.join(" ")}`;
    return inCategory && searchable.includes(normalizedQuery);
  });
};

export const EmojiPicker = ({
  onSelect,
  onCancel,
}: {
  onSelect: (emoji: string) => void;
  onCancel: () => void;
}) => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<EmojiEntry["category"] | "all">(
    "all",
  );
  const results = useMemo(
    () => filterEmojis(query, category),
    [query, category],
  );
  const categories = [
    "all",
    "people",
    "nature",
    "food",
    "activities",
    "objects",
  ] as const;

  return (
    <Dialog
      title={t("emojiPicker.title")}
      size="small"
      onCloseRequest={onCancel}
    >
      <div className="EmojiPicker">
        <label
          className="EmojiPicker__search-label"
          htmlFor="emoji-picker-search"
        >
          {t("emojiPicker.searchLabel")}
        </label>
        <input
          id="emoji-picker-search"
          className="EmojiPicker__search"
          type="search"
          value={query}
          placeholder={t("emojiPicker.searchPlaceholder")}
          onChange={(event) => setQuery(event.target.value)}
        />
        <div
          className="EmojiPicker__categories"
          role="tablist"
          aria-label={t("emojiPicker.categories")}
        >
          {categories.map((item) => (
            <button
              type="button"
              role="tab"
              aria-selected={category === item}
              key={item}
              onClick={() => setCategory(item)}
            >
              {item[0].toUpperCase() + item.slice(1)}
            </button>
          ))}
        </div>
        {results.length ? (
          <div
            className="EmojiPicker__grid"
            role="grid"
            aria-label={t("emojiPicker.results")}
          >
            {results.map((entry) => (
              <button
                className="EmojiPicker__emoji"
                type="button"
                role="gridcell"
                key={entry.name}
                aria-label={entry.name}
                title={entry.name}
                onClick={() => onSelect(entry.emoji)}
              >
                {entry.emoji}
              </button>
            ))}
          </div>
        ) : (
          <p className="EmojiPicker__empty" role="status">
            {t("emojiPicker.empty")}
          </p>
        )}
      </div>
    </Dialog>
  );
};
