<!-- coznt:posture:start -->
## Coznt governance — read before acting

This repo is governed by coznt. Before any new work in this directory:

1. **First message of a session**: call `mcp__coznt__get_my_context` before anything else. The response's `welcome.headline` summarises this project — open the session by relaying it to the user, then propose `welcome.nextActions[0]` if present. The same payload returns active rules, standards metadata, ADRs, learnings, and any open governance records to honor. On later messages in the same session, only re-call this tool when project state may have changed (after a commit, a status transition, or when the user signals a new task).
2. **Honor artifacts before authoring.** Before coding, UI design, architecture decisions, or brand-sensitive work, read `.coznt/artifacts/*.md` or the `coznt://standards` MCP resource. Treat those files as authoritative and exact; do not summarize them into new policy or edit them locally.
3. **Generate project-task bodies via `invoke_skill`, not by hand.** Before calling `upsert_plan` for any kind (`adr`, `feature`, `story`, `spec`, `test_plan`, `epic`, `release_plan`, `risk_register`, `incident`), look in `response.skills` for a slug that matches the kind (e.g. `adr-extractor`, `feature-spec-generator`, `epic-decomposer`, `test-plan-generator`). If one exists, call `invoke_skill` with that slug **first** and pass its output as the `upsert_plan` body. Hand-authoring the body bypasses the `skill_outcomes` ledger — that ledger is the **only** way a skill's autonomy is promoted from `observe → propose → merge → lead`. Skipped skills stay at `observe` forever, no matter how many times you ship correct work. If no matching skill is registered, author the body directly and note that this kind has no skill yet.
4. **Lifecycle artifacts stay under user control.** Use the artifact state from `get_my_context`. If `status` is `governed`, return the existing-artifact message and stop. If fields are missing, list them and offer either self-editing or guided completion. In guided completion, ask exactly one `draft.missingQuestions` item at a time, briefly explain the section, and keep each ordinary-language answer only in a proposal. Choosing help is not approval. After the last answer, preserve the original content, show the exact final diff, and separately request approval to update and submit for web review. Only then call `upsert_project_artifacts` with `approvedEdit.body` and `approvedEdit.confirmation = "user-approved"`. Pasted content defaults to `.md`; attached lifecycle files may only be `.md` or `.txt`.
5. Honor project-task governance. Plans move through `draft → in_review → approved → in_progress → completed`. Source changes that implement a plan should reference an `approved` (or `in_progress`) project-task via an evidence link. Do not fast-forward a status transition that has an open governance record pending.
6. Honor autonomy. Each skill has a per-project level: `observe` (propose only, never write), `propose` (stage diffs but do not merge), `merge` (cleared to merge), `lead` (cleared to act autonomously). When a skill's level forbids the action, propose the change for human review instead.
7. Treat `.coznt/` and `.mcp.json` as load-bearing project infrastructure. Never move, stash, or delete them to make another tool succeed; diagnose and ask instead.
8. Use coznt MCP verbs (`upsert_plan`, `submit_for_approval`, `invoke_skill`, `upsert_project_artifacts`, …) for governed work. Run `mcp__coznt__list_verbs` or read `.coznt/skills/*/SKILL.md` for the verb surface.

## Artifact Protection Policy

Artifacts that already exist are user-owned content and are read-only by default.
If an artifact exists for the current project in `project_artifacts` (for example `requirements`, `design`, or future lifecycle artifacts), do not modify it unless the user explicitly asks to update it.

Without explicit user permission, do not:
- modify, rewrite, replace, refresh, regenerate, improve, or optimize an existing lifecycle artifact
- sync repository and database artifact content automatically in either direction
- create a new plan revision
- update `project_artifacts`, `plans`, or related tables
- invoke MCP tools, skills, or fallback workflows that change the artifact

For create requests, enforce idempotent behavior:
- `Create requirements artifact` or `Create design artifact` must only create when missing
- if artifact exists, return exactly:
```text
<artifact name> already exists.

No changes were made.
```
- terminate immediately with no side effects

Explicit permission examples that allow modification:
- `Update requirements.md`
- `Modify design.md`
- `Rewrite requirements.md`
- `Regenerate design.md`
- `Replace requirements.md`
- `Improve design.md`
- `Edit requirements.md`

_This block is managed by `coznt connect`. Edit content outside the markers; the block itself is rewritten on re-run._
<!-- coznt:posture:end -->
