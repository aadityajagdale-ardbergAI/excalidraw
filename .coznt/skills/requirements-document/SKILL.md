---
name: requirements-document
description: Create the project's Requirements artifact using the canonical section set. Ask only for missing information, never invent content, then save through upsert_project_artifacts.
version: 1
plan_kind: story
tags: [platform, requirements, documentation, sdlc]
allowed-tools:
  - mcp__coznt__get_my_context
  - mcp__coznt__get_project_standards
  - mcp__coznt__upsert_project_artifacts
coznt:
  version: 1.0.0
  triggers:
    - User asks to create a requirements artifact or requirements document
    - Project is in the Requirements phase and the requirements artifact is missing
    - Stakeholders need the first formal requirements baseline for the project
  required_verbs:
    - get_my_context
    - upsert_project_artifacts
  min_autonomy: propose
---

# Requirements Document Workflow

Follow this skill manually. Do not use `invoke_skill` for this workflow because the process is interactive and must pause for user answers when information is missing.

## Goal

Create one project Requirements artifact in `project_artifacts` using the existing artifact flow. The document must be complete before saving.

## Required structure

Generate the artifact with these sections. Their order and numeric prefixes are optional; their names and user-provided content are not:

```md
# Requirements Document

## Project Overview
### Purpose
### Problem Statement
### Goals

## Scope
### In Scope
### Out of Scope

## Users and Roles

## Functional Requirements

## Non-Functional Requirements and Acceptance Criteria

## Open Questions
```

## Workflow

### 1. Load context

Call `get_my_context`.

Read `requirementsArtifact` from the response. This field is resolved by the centralized Requirements artifact lifecycle helper and is the routing source for this workflow.

### 2. Route by Requirements artifact state

Use `requirementsArtifact.status`:

If `status = "governed"`:
- stop
- tell the user it already exists
- do not regenerate it unless the user explicitly asks to update it

If `status = "local-unpublished"`:
- treat `requirements.md` or `requirements.txt` as an unpublished local draft, not an existing governed artifact
- list the missing sections and offer either self-editing or guided completion
- if the user chooses guided completion, ask exactly one `requirementsArtifact.draft.missingQuestions` item at a time in order; briefly explain what that section captures and why it matters before asking
- accept ordinary-language answers, clarifying only the current item when needed; keep answers in a proposed document and do not modify the file or call `upsert_project_artifacts` between questions
- treat choosing help and answering questions as input, not approval
- after the last answer, preserve all existing content, show the exact final diff, and separately ask whether the user approves the update and submission for web review
- only after that final approval, call `upsert_project_artifacts` with `approvedEdit.body` and `approvedEdit.confirmation = "user-approved"`

If `status = "missing"`:
- create a new Requirements artifact through the normal governed project artifact flow

### 3. Inspect required information

Check whether each required section has enough user-provided information:

- `Purpose`
- `Problem Statement`
- `Goals`
- `In Scope`
- `Out of Scope`
- `Users and Roles`
- `Functional Requirements`
- `Non-Functional Requirements and Acceptance Criteria`

### 4. Ask only the missing questions

Rules:

- ask only for sections that are missing
- wait for the user's answers before continuing
- ground proposed inferences in existing evidence and require user approval; never add unsupported or hallucinated information
- if some sections are already known, do not ask for them again
- keep questions short and grouped only when it helps the user answer efficiently

### 5. Generate the artifact body

Once every required section has enough information, write the document in the exact structure above.

Rules:

- numeric prefixes and section order are optional
- do not omit any required section
- do not save a partial draft
- preserve supplied files exactly unless the user approves the exact proposed diff; never add unsupported or hallucinated content

### 6. Save through the existing artifact flow

Call `upsert_project_artifacts` and save the Requirements artifact through the existing project artifact path.

Requirements for the save call:

- use the developer-selected artifact configuration values dynamically
- do not hardcode the artifact name
- do not hardcode the file type
- do not hardcode a database table name
- keep the artifact in the existing `project_artifacts` storage flow
- preserve the existing version/update behavior for the project

The payload must identify the artifact as the Requirements lifecycle artifact by kind, and must send the generated document body as the artifact content.

Use the attached `.md` or `.txt` extension as the stored type. When content is pasted or newly generated without a file, store it as `.md`. No other lifecycle artifact formats are supported.

### 7. Final validation before save

Before saving, verify the body contains all of these sections:

- `Project Overview`
- `Scope`
- `Users and Roles`
- `Functional Requirements`
- `Non-Functional Requirements and Acceptance Criteria`
- `Open Questions`

If any required section is missing, stop and ask for the missing information instead of saving.

## Constraints

- Never create arbitrary requirements content.
- Never silently skip missing sections.
- Never store a partial Requirements artifact.
- Never bypass `upsert_project_artifacts`.
- Reuse the existing artifact storage architecture.
