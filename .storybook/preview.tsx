import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import { definePreview } from "@storybook/nextjs-vite";
import locale from "axe-core/locales/ja.json";
import { SbProvider } from "./sb-provider";

// axe-core's types require `fail`, but its locale leaves it out for checks that
// never fail. An empty message keeps axe-core's default
const checks = Object.fromEntries(
  Object.entries(locale.checks).map(([id, messages]) => [
    id,
    { fail: "", ...messages },
  ])
);

export default definePreview({
  tags: ["autodocs"],
  parameters: {
    controls: {
      matchers: {
        color: /(?:background|color)$/iu,
        date: /Date$/iu,
      },
    },
    a11y: {
      config: { locale: { ...locale, checks } },
      // @see https://storybook.js.org/docs/writing-tests/accessibility-testing#configure-accessibility-tests-with-the-test-addon
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: "todo",
    },
  },
  decorators: [
    (Story) => (
      <SbProvider>
        <Story />
      </SbProvider>
    ),
  ],
  addons: [addonA11y(), addonDocs()],
});
