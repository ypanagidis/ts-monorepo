import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  CustomerServiceOutlined,
  EditOutlined,
  QuestionCircleOutlined,
} from "@ant-design/icons";

import { BackTop } from "@acme/ui-ant/back-top";
import { FloatButton, FloatButtonGroup } from "@acme/ui-ant/float-button";

import { StoryCanvas, StorySection } from "./story-layout";

const meta = {
  title: "General/Floating Actions",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const FloatButtons: Story = {
  render: () => (
    <StoryCanvas>
      <StorySection title="Float Button group">
        <p className="text-sm text-black/45 dark:text-white/45">
          Floating actions appear at the bottom-right of the canvas.
        </p>
        <FloatButtonGroup>
          <FloatButton icon={<QuestionCircleOutlined />} />
          <FloatButton icon={<CustomerServiceOutlined />} />
          <FloatButton
            variant="primary"
            shape="square"
            icon={<EditOutlined />}
            description="EDIT"
          />
        </FloatButtonGroup>
      </StorySection>
    </StoryCanvas>
  ),
};

export const BackToTop: Story = {
  render: () => (
    <StoryCanvas className="min-h-[900px]">
      <p>Scroll the preview to reveal the BackTop control.</p>
      <BackTop visibilityHeight={100} />
    </StoryCanvas>
  ),
};
