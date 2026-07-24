import type { Meta, StoryObj } from "@storybook/react-vite";

import { Affix } from "@acme/ui-ant/affix";
import { BorderBeam } from "@acme/ui-ant/border-beam";
import { Button } from "@acme/ui-ant/button";
import { Divider } from "@acme/ui-ant/divider";
import { Flex } from "@acme/ui-ant/flex";
import { Col, Row } from "@acme/ui-ant/grid";
import {
  Layout,
  LayoutContent,
  LayoutFooter,
  LayoutHeader,
  LayoutSider,
} from "@acme/ui-ant/layout";
import { Masonry } from "@acme/ui-ant/masonry";
import { Space, SpaceCompact } from "@acme/ui-ant/space";
import { Splitter, SplitterHandle, SplitterPanel } from "@acme/ui-ant/splitter";
import { Watermark } from "@acme/ui-ant/watermark";

import { StoryCanvas, StorySection } from "./story-layout";

const meta = {
  title: "Layout/Components",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const GridAndFlex: Story = {
  render: () => (
    <StoryCanvas className="space-y-8">
      <StorySection title="24-column grid">
        <Row gutter={[16, 16]}>
          {[6, 6, 6, 6].map((span, index) => (
            <Col key={index} span={span}>
              <div className="bg-primary rounded-lg p-4 text-center text-white">
                col-{span}
              </div>
            </Col>
          ))}
          <Col span={8}>
            <div className="rounded-lg bg-[#4096ff] p-4 text-center text-white">
              col-8
            </div>
          </Col>
          <Col span={16}>
            <div className="bg-primary rounded-lg p-4 text-center text-white">
              col-16
            </div>
          </Col>
        </Row>
      </StorySection>
      <StorySection title="Flex and Space">
        <Flex wrap gap="middle">
          <Button>One</Button>
          <Button>Two</Button>
          <Button>Three</Button>
        </Flex>
        <Space size="middle" split={<Divider orientation="vertical" />}>
          <a href="#grid">Link</a>
          <a href="#flex">Link</a>
          <a href="#space">Link</a>
        </Space>
        <SpaceCompact>
          <Button variant="outline">Left</Button>
          <Button variant="outline">Middle</Button>
          <Button variant="outline">Right</Button>
        </SpaceCompact>
      </StorySection>
    </StoryCanvas>
  ),
};

export const ApplicationLayout: Story = {
  render: () => (
    <StoryCanvas>
      <Layout className="h-96 overflow-hidden rounded-xl">
        <LayoutHeader>Header</LayoutHeader>
        <Layout>
          <LayoutSider className="p-6">Sider</LayoutSider>
          <Layout>
            <LayoutContent className="m-6 grid place-items-center rounded-xl bg-white dark:bg-[#141414]">
              Content
            </LayoutContent>
            <LayoutFooter className="text-center">Footer</LayoutFooter>
          </Layout>
        </Layout>
      </Layout>
    </StoryCanvas>
  ),
};

export const SplitterAndMasonry: Story = {
  render: () => (
    <StoryCanvas className="space-y-8">
      <Splitter
        orientation="horizontal"
        className="h-48 overflow-hidden rounded-xl border"
      >
        <SplitterPanel defaultSize={40}>
          <div className="grid h-full place-items-center bg-black/2">
            Panel 1
          </div>
        </SplitterPanel>
        <SplitterHandle withHandle />
        <SplitterPanel defaultSize={60}>
          <div className="grid h-full place-items-center">Panel 2</div>
        </SplitterPanel>
      </Splitter>
      <Masonry columns={3}>
        {[80, 140, 100, 180, 110, 90].map((height, index) => (
          <div
            key={index}
            className="text-primary grid place-items-center rounded-xl bg-[#e6f4ff]"
            style={{ height }}
          >
            Item {index + 1}
          </div>
        ))}
      </Masonry>
    </StoryCanvas>
  ),
};

export const UtilityLayout: Story = {
  render: () => (
    <StoryCanvas className="space-y-8">
      <Affix offsetTop={16}>
        <Button>Affixed action</Button>
      </Affix>
      <div className="relative overflow-hidden rounded-xl border p-8">
        <BorderBeam />
        Border Beam
      </div>
      <Watermark content="ACME DESIGN">
        <div className="bg-background h-48 rounded-xl border p-8">
          Watermarked review material
        </div>
      </Watermark>
    </StoryCanvas>
  ),
};
