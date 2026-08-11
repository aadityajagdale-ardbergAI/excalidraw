import { fireEvent, render, screen } from "@testing-library/react";
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

import { createEmojiTool } from "../emoji";

import { ExcalidrawContainerContext } from "./App";
import { EmojiPicker } from "./EmojiPicker";

import type { AppClassProperties, UIAppState } from "../types";

const createApp = () =>
  ({
    props: { activeTool: null },
    onPointerDownEmitter: { on: vi.fn(() => vi.fn()) },
    setActiveTool: vi.fn(),
  } as unknown as AppClassProperties);

const activeTool = { type: "selection" } as UIAppState["activeTool"];

describe("EmojiPicker interaction", () => {
  beforeAll(() => {
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
  });

  beforeEach(() => {
    localStorage.clear();
  });

  it("opens, searches, selects, and remembers an emoji", () => {
    const app = createApp();

    render(
      <ExcalidrawContainerContext.Provider
        value={{ container: null, id: null }}
      >
        <EmojiPicker app={app} activeTool={activeTool} />
      </ExcalidrawContainerContext.Provider>,
    );

    fireEvent.click(screen.getByTestId("toolbar-emoji"));

    const search = screen.getByRole("searchbox", { name: "Search emoji" });
    expect(search).toBeInTheDocument();

    fireEvent.change(search, { target: { value: "rocket" } });

    const rocket = screen.getByRole("option", { name: "rocket" });
    expect(rocket).toBeInTheDocument();
    fireEvent.click(rocket);

    expect(app.setActiveTool).toHaveBeenCalledWith(createEmojiTool("🚀"));
    expect(
      JSON.parse(localStorage.getItem("excalidraw-recent-emojis")!),
    ).toEqual(["🚀"]);
  });
});
