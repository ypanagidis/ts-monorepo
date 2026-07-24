import type { Meta, StoryObj } from "@storybook/react-vite";

import { CheckCircleFilled } from "@ant-design/icons";

import { Button } from "@acme/ui-ant/button";
import { Divider } from "@acme/ui-ant/divider";
import { Tag } from "@acme/ui-ant/tag";
import { TypographyParagraph, TypographyTitle } from "@acme/ui-ant/typography";

import { StoryCanvas } from "./story-layout";

const meta = {
  title: "Introduction/Designer Guide",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Designer-facing catalog for UI Ant, pinned to Ant Design 6.5.2.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Welcome: Story = {
  render: () => (
    <StoryCanvas className="mx-auto max-w-4xl space-y-8">
      <div>
        <Tag color="processing">Ant Design 6.5.2 reference</Tag>
        <TypographyTitle className="mt-4">
          Ant visuals. Base UI behavior.
        </TypographyTitle>
        <TypographyParagraph className="max-w-2xl text-base text-black/65 dark:text-white/65">
          This catalog is the shared review surface for product designers and
          engineers. Components are source-owned, use Base UI primitives where
          available, and do not ship the Ant Design runtime.
        </TypographyParagraph>
      </div>
      <Divider />
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          ["Pinned appearance", "Primary target is Ant Design 6.5.2."],
          [
            "Accessible behavior",
            "Keyboard and focus behavior remain explicit.",
          ],
          [
            "Inspectable states",
            "Stories include disabled, error, and open states.",
          ],
        ].map(([title, copy]) => (
          <div
            key={title}
            className="rounded-xl border border-black/6 p-5 dark:border-white/12"
          >
            <CheckCircleFilled className="mb-3 text-xl text-[#52c41a]" />
            <h3 className="m-0 text-base font-semibold">{title}</h3>
            <p className="m-0 mt-1 text-sm text-black/45 dark:text-white/45">
              {copy}
            </p>
          </div>
        ))}
      </div>
      <div className="flex gap-3">
        <Button>Primary action</Button>
        <Button variant="outline">Secondary action</Button>
      </div>
    </StoryCanvas>
  ),
};
