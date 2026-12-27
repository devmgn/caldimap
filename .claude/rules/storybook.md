---
paths:
  - "**/*.stories.tsx"
  - ".storybook/**"
---

# Storybook Rules

## Stack

- **Storybook 11** with `@storybook/nextjs-vite` framework
- Addons: a11y, docs, vitest
- a11y test mode: `"todo"` (shown in test UI only)
- Autodocs enabled via tags: `["autodocs"]`

## Story Pattern

Stories use CSF 4: `preview.meta()` and `meta.story()`, not `Meta` / `StoryObj` and a default export.

```typescript
import { expect, fn, userEvent } from "storybook/test";
import { ComponentName } from "./component-name";
import preview from "../../../.storybook/preview"; // relative to the story file

const meta = preview.meta({
  component: ComponentName,
  args: { onClick: fn() },
});

export const Default = meta.story();
```

## Assertions

A story without a `play` function passes even if it renders the wrong data, so assert on the rendered result. Scope queries to the component (e.g. `within(canvas.getByRole("list", { name: "Stores" }))`) rather than the whole document.

## Agent Skills

Agents work with Storybook through the official Storybook skills in `.claude/skills/` (`component-docs`, `write-stories`, `test-stories`, `ui-review`, `storybook-upgrade`), not through an MCP server.

- The skill files are thin stubs: each one runs `storybook skills <id>`, which prints the instructions from the installed Storybook version
- Story tests from the CLI: `pnpm exec storybook tools test run [files...]` or `--changed`
- **Never hallucinate component properties.** Look them up with `/component-docs` instead of reading props from source or type definitions
- The skills are installed by `mise run skills:update` (Claude Code only), like the other GitHub-sourced skills. `storybookjs/skills` `main` tracks the latest stable Storybook release
- `storybook upgrade` also refreshes the skills. It installs every Storybook skill, including `storybook-init` / `storybook-setup`, and writes `.agents/skills/`. Afterwards, delete `.agents/` and the extra skills

## Key Points

- Import `definePreview` from `@storybook/nextjs-vite` and `defineMain` from `@storybook/nextjs-vite/node` (NOT `@storybook/react`)
- An addon that provides annotations (a11y, docs) goes in `addons` of both `main.ts` and `preview.tsx`
- Import test utils from `storybook/test` (NOT `@storybook/testing-library`)
