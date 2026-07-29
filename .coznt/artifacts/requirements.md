# Requirements

## Project Overview

This feature introduces an **Emoji Tool** to Excalidraw. The tool enables users to select an emoji from the toolbar and place it anywhere on the canvas. The implementation should integrate with Excalidraw's existing drawing workflow while maintaining compatibility with selection, movement, undo/redo, persistence, export, and collaboration features.

---

# Purpose

Provide users with a simple way to place emojis directly onto the Excalidraw canvas as visual annotations without requiring image imports or manual text editing.

---

# Problem Statement

Excalidraw currently supports drawing shapes, text, arrows, and images but does not provide a dedicated mechanism for inserting emojis as visual elements. Users must rely on text editing or external image assets, resulting in an inconsistent and slower workflow.

---

# Goals

- Add an Emoji Tool to the toolbar.
- Allow users to choose an emoji.
- Allow placement of emojis anywhere on the canvas.
- Ensure emojis behave consistently with existing drawable elements.
- Reuse Excalidraw's existing architecture wherever possible.

---

# Scope

Implement a toolbar-based Emoji Tool that inserts emojis into the scene using the existing rendering and interaction model.

---

# In Scope

- Toolbar icon for Emoji Tool.
- Emoji picker interface.
- Tool activation.
- Canvas click placement.
- Correct scene coordinate placement.
- Selection.
- Movement.
- Copy/Paste.
- Undo/Redo.
- Save/Load.
- Export.
- Desktop and Mobile toolbar support.

---

# Out of Scope

- Animated emojis.
- Emoji search.
- Custom emoji uploads.
- Emoji categories synchronization.
- Collaborative emoji reactions.
- Emoji resizing beyond existing text scaling behavior.
- Rich emoji editing interface.

---

# Users and Roles

### End User

Creates diagrams and places emojis on the canvas.

### Developer

Maintains and extends the Emoji Tool implementation.

---

# Functional Requirements

### FR-1 Toolbar Integration

The application shall display an Emoji Tool in the toolbar.

### FR-2 Emoji Selection

The application shall allow the user to choose an emoji before placement.

### FR-3 Tool Activation

Selecting the Emoji Tool shall activate emoji placement mode.

### FR-4 Canvas Placement

Clicking the canvas shall insert the selected emoji at the clicked scene coordinates.

### FR-5 Rendering

The inserted emoji shall be rendered using the existing rendering pipeline.

### FR-6 Selection

The inserted emoji shall be selectable using existing selection behavior.

### FR-7 Movement

Users shall be able to move the emoji like existing drawable elements.

### FR-8 Persistence

Emoji elements shall be saved and restored with Excalidraw scenes.

### FR-9 Undo / Redo

Emoji placement shall participate in the existing undo/redo history.

### FR-10 Copy / Paste

Emoji elements shall support copy and paste operations.

### FR-11 Export

Emoji elements shall appear correctly in exported PNG and SVG outputs.

### FR-12 Mobile Support

The Emoji Tool shall be available in the mobile toolbar.

---

# Non-Functional Requirements and Acceptance Criteria

Emoji Tool is displayed in the toolbar.
Users can activate the Emoji Tool.
Users can select and place emojis on the canvas.
Emojis render correctly without noticeable delay.
Emoji elements can be selected and moved.
Copy and Paste work correctly.
Undo and Redo function correctly.
Emoji elements are saved and restored with scenes.
Exported diagrams include emoji elements.
The feature works on both desktop and mobile.
Existing Excalidraw functionality remains unaffected.
The implementation is maintainable and compatible with the existing Excalidraw architecture.
The user experience is consistent with other drawing tools.
---

# Assumptions

- Unicode emoji rendering is supported by the user's operating system and browser.
- Existing text rendering infrastructure can display emojis correctly.
- Existing pointer coordinate handling will be reused.

---

# Constraints

- The implementation must integrate with the current Excalidraw architecture.
- Existing scene formats must remain backward compatible.
- Existing drawing tools must continue functioning without regression.

---

# Dependencies

- Toolbar infrastructure.
- Active Tool state management.
- Pointer event handling.
- Scene coordinate conversion.
- Existing text rendering pipeline.
- Scene serialization.
- Undo/Redo history.

---

# Risks

- Emoji rendering may vary between operating systems.
- Different browsers may render emojis differently.
- Exported graphics may differ depending on font availability.

---

# Open Questions

- Which emoji picker library or component should be used?
- Should the Emoji Tool remain active after placing an emoji, or automatically switch back to the Selection Tool?
- Should placed emojis be editable as text after insertion?
- Should recently used emojis be remembered?
- Should keyboard shortcuts be provided for activating the Emoji Tool?