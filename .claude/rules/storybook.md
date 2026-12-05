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

```typescript
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn, userEvent } from "storybook/test";
import { ComponentName } from "./component-name";

const meta = {
  component: ComponentName,
  args: { onClick: fn() },
} satisfies Meta<typeof ComponentName>;

export default meta; // default export allowed only in story files
type Story = StoryObj<typeof ComponentName>;

export const Default: Story = {};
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

- Import types from `@storybook/nextjs-vite` (NOT `@storybook/react`)
- Import test utils from `storybook/test` (NOT `@storybook/testing-library`)
