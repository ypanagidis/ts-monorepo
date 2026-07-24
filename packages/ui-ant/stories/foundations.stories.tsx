import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  CheckOutlined,
  DeleteOutlined,
  DownloadOutlined,
  SearchOutlined,
} from "@ant-design/icons";

import { Button } from "@acme/ui-ant/button";
import { Tag } from "@acme/ui-ant/tag";
import {
  TypographyLink,
  TypographyParagraph,
  TypographyText,
  TypographyTitle,
} from "@acme/ui-ant/typography";

import { StateRow, StoryCanvas, StorySection } from "./story-layout";

const meta = {
  title: "Foundations/Visual Language",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Tokens: Story = {
  render: () => {
    const colors = [
      ["Primary", "#1677ff"],
      ["Hover", "#4096ff"],
      ["Active", "#0958d9"],
      ["Success", "#52c41a"],
      ["Warning", "#faad14"],
      ["Error", "#ff4d4f"],
      ["Text", "rgb(0 0 0 / 88%)"],
      ["Border", "#d9d9d9"],
    ];
    return (
      <StoryCanvas>
        <StorySection
          title="Color tokens"
          description="Pinned values from Ant Design 6's default algorithm."
        >
          <div className="grid grid-cols-4 gap-4">
            {colors.map(([name, color]) => (
              <div key={name} className="overflow-hidden rounded-xl border">
                <div className="h-20" style={{ background: color }} />
                <div className="p-3">
                  <div className="font-medium">{name}</div>
                  <code className="text-xs text-black/45 dark:text-white/45">
                    {color}
                  </code>
                </div>
              </div>
            ))}
          </div>
        </StorySection>
      </StoryCanvas>
    );
  },
};

export const Typography: Story = {
  render: () => (
    <StoryCanvas className="space-y-8">
      <StorySection title="Title scale">
        <div>
          <TypographyTitle level={1}>Ant Design H1</TypographyTitle>
          <TypographyTitle level={2}>Ant Design H2</TypographyTitle>
          <TypographyTitle level={3}>Ant Design H3</TypographyTitle>
          <TypographyTitle level={4}>Ant Design H4</TypographyTitle>
          <TypographyTitle level={5}>Ant Design H5</TypographyTitle>
        </div>
      </StorySection>
      <StorySection title="Inline treatments">
        <div className="flex flex-wrap gap-4">
          <TypographyText>Default</TypographyText>
          <TypographyText type="secondary">Secondary</TypographyText>
          <TypographyText type="success">Success</TypographyText>
          <TypographyText type="warning">Warning</TypographyText>
          <TypographyText type="danger">Danger</TypographyText>
          <TypographyText strong>Strong</TypographyText>
          <TypographyText code>const ant = true</TypographyText>
          <TypographyLink href="#">Interactive link</TypographyLink>
        </div>
        <TypographyParagraph>
          Ant uses a 14px system font with a 1.5714 default line height for
          dense, readable product interfaces.
        </TypographyParagraph>
      </StorySection>
    </StoryCanvas>
  ),
};

export const Buttons: Story = {
  render: () => (
    <StoryCanvas className="space-y-5">
      <StateRow label="Variants">
        <Button>Primary</Button>
        <Button variant="outline">Default</Button>
        <Button variant="secondary">Filled</Button>
        <Button variant="ghost">Text</Button>
        <Button variant="link">Link</Button>
        <Button variant="destructive">Danger</Button>
      </StateRow>
      <StateRow label="Sizes">
        <Button size="sm">Small</Button>
        <Button>Middle</Button>
        <Button size="lg">Large</Button>
      </StateRow>
      <StateRow label="Icons">
        <Button>
          <DownloadOutlined />
          Download
        </Button>
        <Button variant="outline">
          <SearchOutlined />
          Search
        </Button>
        <Button size="icon" aria-label="Delete">
          <DeleteOutlined />
        </Button>
      </StateRow>
      <StateRow label="Disabled">
        <Button disabled>Primary</Button>
        <Button disabled variant="outline">
          Default
        </Button>
      </StateRow>
      <StateRow label="Tags">
        <Tag color="success" icon={<CheckOutlined />}>
          Complete
        </Tag>
        <Tag color="processing">Processing</Tag>
        <Tag color="warning">Warning</Tag>
        <Tag color="error" closable>
          Failed
        </Tag>
      </StateRow>
    </StoryCanvas>
  ),
};
