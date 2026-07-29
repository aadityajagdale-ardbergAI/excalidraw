# Architecture

## Overview

The Emoji Tool extends Excalidraw by introducing a new drawing tool that allows users to place emojis directly on the canvas. The feature is designed to integrate with the existing Excalidraw architecture while preserving current drawing workflows, rendering behavior, scene persistence, and editor performance.

The implementation follows Excalidraw's modular architecture and reuses existing systems wherever possible to minimize complexity and maintain compatibility.

---

# High-Level Architecture

The Emoji Tool integrates with the existing editor architecture without introducing a new rendering engine or storage mechanism.

```
+----------------------+
|      User            |
+----------+-----------+
           |
           v
+----------------------+
|    Toolbar UI        |
+----------+-----------+
           |
           v
+----------------------+
|    Emoji Picker      |
+----------+-----------+
           |
           v
+----------------------+
| Active Tool Manager  |
+----------+-----------+
           |
           v
+----------------------+
| Pointer Event System |
+----------+-----------+
           |
           v
+----------------------+
| Element Creation     |
+----------+-----------+
           |
           v
+----------------------+
| Scene Management     |
+----------+-----------+
           |
           +------------------+
           |                  |
           v                  v
+------------------+   +------------------+
| Rendering Engine |   | History Manager  |
+------------------+   +------------------+
           |
           v
+----------------------+
| Serialization Layer  |
+----------------------+
```

The architecture leverages Excalidraw's existing rendering, history, and serialization systems, ensuring that emoji elements participate in the same lifecycle as other drawable elements.

---

# Repository Structure

The feature is implemented within the existing Excalidraw repository structure.

Primary areas involved include:

```
packages/
└── excalidraw/
    ├── components/
    │   ├── Toolbar
    │   ├── Tools
    │   ├── MobileToolbar
    │   └── Icons
    │
    ├── renderer/
    │
    ├── data/
    │
    ├── locales/
    │
    └── types/

packages/
└── element/
    ├── newElement
    ├── renderElement
    ├── Scene
    └── types
```

This structure allows the Emoji Tool to integrate with existing UI components, rendering logic, and scene management.

---

# Components

## Toolbar Component

Responsible for displaying the Emoji Tool and activating emoji placement mode.

### Responsibilities

- Display toolbar button
- Update active tool
- Launch Emoji Picker

---

## Emoji Picker Component

Provides the interface for selecting an emoji.

### Responsibilities

- Display available emojis
- Return selected emoji
- Close after selection

---

## Tool State Manager

Maintains the currently active drawing tool.

### Responsibilities

- Activate Emoji Tool
- Preserve selected emoji
- Coordinate tool switching

---

## Pointer Event Handler

Handles user interaction with the canvas.

### Responsibilities

- Capture pointer events
- Convert viewport coordinates into scene coordinates
- Trigger emoji placement

---

## Element Creation

Creates the emoji element using the existing text element infrastructure.

### Responsibilities

- Create new emoji element
- Initialize element properties
- Insert into scene

---

## Rendering Engine

Responsible for rendering emoji elements.

### Responsibilities

- Draw emoji on canvas
- Maintain rendering consistency
- Support exports

---

## Scene Manager

Maintains the collection of drawable elements.

### Responsibilities

- Add emoji elements
- Update scene
- Support selection and movement

---

## History Manager

Maintains undo and redo history.

### Responsibilities

- Record insertion
- Restore deleted elements
- Support undo/redo

---

## Serialization Layer

Persists scene data.

### Responsibilities

- Save emoji elements
- Restore emoji elements
- Preserve compatibility with existing scene files

---

# Data Flow

The Emoji Tool follows the existing Excalidraw interaction flow.

```
User
    │
    ▼
Toolbar
    │
    ▼
Emoji Tool Selected
    │
    ▼
Emoji Picker
    │
    ▼
Emoji Selected
    │
    ▼
Canvas Click
    │
    ▼
Pointer Events
    │
    ▼
Scene Coordinates
    │
    ▼
Create Emoji Element
    │
    ▼
Insert Into Scene
    │
    ├────────────► History
    │
    ├────────────► Rendering
    │
    └────────────► Serialization
```

This flow ensures that emoji elements participate in the same lifecycle as existing Excalidraw elements.

---

# Security

The Emoji Tool introduces no additional backend services or network communication.

Security considerations include:

- Accept only valid Unicode emoji characters.
- Do not execute user-provided content.
- Do not load external assets during emoji placement.
- Preserve existing application security boundaries.
- Continue using the existing client-side rendering model.

---

# Deployment

The Emoji Tool is deployed as part of the standard Excalidraw application.

No additional services, APIs, databases, or infrastructure components are required.

Deployment characteristics:

- Included in the frontend application bundle.
- Compatible with existing build and deployment processes.
- No additional runtime dependencies.
- No configuration changes required.

---

# Scalability & Reliability

The design reuses existing editor infrastructure to maintain scalability.

### Scalability

- No additional rendering engine.
- Minimal memory overhead.
- Existing scene management reused.
- Existing rendering optimizations retained.

### Reliability

- Existing undo/redo mechanisms remain unchanged.
- Existing serialization format preserved.
- Existing export functionality reused.
- Existing drawing tools continue to operate without modification.

---

# Architectural Decisions

## AD-1 Reuse Existing Architecture

The feature shall integrate with the existing Excalidraw architecture rather than introducing new subsystems.

---

## AD-2 Reuse Text Rendering

Emoji rendering shall leverage the existing text rendering capabilities to reduce implementation complexity and maximize compatibility.

---

## AD-3 Preserve Scene Format

The existing scene serialization format shall remain compatible to avoid breaking previously saved drawings.

---

## AD-4 Reuse Pointer Infrastructure

The existing pointer event handling and coordinate conversion mechanisms shall be reused for emoji placement.

---

## AD-5 Integrate with Existing History

Emoji insertion shall participate in the current undo and redo infrastructure without introducing a separate history mechanism.

---

## AD-6 Maintain UI Consistency

The Emoji Tool shall follow Excalidraw's existing design language, interaction patterns, and accessibility guidelines to provide a seamless user experience.