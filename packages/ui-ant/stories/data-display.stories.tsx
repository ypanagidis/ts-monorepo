import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  AntDesignOutlined,
  EditOutlined,
  EllipsisOutlined,
  SettingOutlined,
  UserOutlined,
} from "@ant-design/icons";

import { Avatar, AvatarFallback, AvatarImage } from "@acme/ui-ant/avatar";
import { Badge, BadgeRibbon } from "@acme/ui-ant/badge";
import { Button } from "@acme/ui-ant/button";
import { Calendar } from "@acme/ui-ant/calendar";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@acme/ui-ant/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@acme/ui-ant/carousel";
import {
  Collapse,
  CollapseContent,
  CollapseItem,
  CollapseTrigger,
} from "@acme/ui-ant/collapse";
import { Descriptions } from "@acme/ui-ant/descriptions";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@acme/ui-ant/empty";
import { Image } from "@acme/ui-ant/image";
import {
  List,
  ListItem,
  ListItemMeta,
  ListItemMetaDescription,
  ListItemMetaTitle,
} from "@acme/ui-ant/list";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@acme/ui-ant/popover";
import { Progress, ProgressLabel, ProgressValue } from "@acme/ui-ant/progress";
import { QRCode } from "@acme/ui-ant/qr-code";
import { Segmented } from "@acme/ui-ant/segmented";
import { Statistic } from "@acme/ui-ant/statistic";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@acme/ui-ant/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@acme/ui-ant/tabs";
import { Tag } from "@acme/ui-ant/tag";
import { Timeline } from "@acme/ui-ant/timeline";
import { Tooltip, TooltipContent, TooltipTrigger } from "@acme/ui-ant/tooltip";
import { Tree } from "@acme/ui-ant/tree";

import { StateRow, StoryCanvas, StorySection } from "./story-layout";

const meta = {
  title: "Data Display/Components",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const AvatarBadgeTag: Story = {
  render: () => (
    <StoryCanvas className="space-y-8">
      <StateRow label="Avatar">
        <Avatar>
          <AvatarImage src="https://i.pravatar.cc/64?img=12" alt="User" />
          <AvatarFallback>YP</AvatarFallback>
        </Avatar>
        <Avatar size="lg">
          <AvatarFallback>
            <UserOutlined />
          </AvatarFallback>
        </Avatar>
        <Avatar size="sm">
          <AvatarFallback>A</AvatarFallback>
        </Avatar>
      </StateRow>
      <StateRow label="Badge">
        <Badge count={5}>
          <Avatar>
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        </Badge>
        <Badge count={120} overflowCount={99}>
          <Button variant="outline">Inbox</Button>
        </Badge>
        <Badge status="success" text="Success" />
        <Badge status="processing" text="Processing" />
        <Badge dot>
          <AntDesignOutlined className="text-2xl" />
        </Badge>
      </StateRow>
      <StateRow label="Tag">
        <Tag>Default</Tag>
        <Tag color="blue">Blue</Tag>
        <Tag color="success">Success</Tag>
        <Tag color="warning">Warning</Tag>
        <Tag color="error">Error</Tag>
      </StateRow>
    </StoryCanvas>
  ),
};

export const Cards: Story = {
  render: () => (
    <StoryCanvas className="grid grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Default card</CardTitle>
          <CardDescription>Card description</CardDescription>
          <CardAction>
            <Button variant="link">More</Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          A card contains content and actions about a single subject.
        </CardContent>
        <CardFooter className="bg-background justify-around">
          <SettingOutlined />
          <EditOutlined />
          <EllipsisOutlined />
        </CardFooter>
      </Card>
      <BadgeRibbon text="Hippies" color="#722ed1">
        <Card>
          <CardHeader>
            <CardTitle>Card with ribbon</CardTitle>
          </CardHeader>
          <CardContent>Ribbon content</CardContent>
        </Card>
      </BadgeRibbon>
    </StoryCanvas>
  ),
};

export const CollapseAndTabs: Story = {
  render: () => (
    <StoryCanvas className="grid grid-cols-2 gap-8">
      <Collapse defaultValue={["1"]}>
        <CollapseItem value="1">
          <CollapseTrigger>What is UI Ant?</CollapseTrigger>
          <CollapseContent>
            Ant Design visuals implemented with source-owned components.
          </CollapseContent>
        </CollapseItem>
        <CollapseItem value="2">
          <CollapseTrigger>Does it include Ant?</CollapseTrigger>
          <CollapseContent>No runtime dependency on antd.</CollapseContent>
        </CollapseItem>
      </Collapse>
      <Tabs defaultValue="one">
        <TabsList variant="line">
          <TabsTrigger value="one">Tab 1</TabsTrigger>
          <TabsTrigger value="two">Tab 2</TabsTrigger>
          <TabsTrigger value="three">Tab 3</TabsTrigger>
        </TabsList>
        <TabsContent value="one" className="p-4">
          Content of Tab Pane 1
        </TabsContent>
        <TabsContent value="two" className="p-4">
          Content of Tab Pane 2
        </TabsContent>
        <TabsContent value="three" className="p-4">
          Content of Tab Pane 3
        </TabsContent>
      </Tabs>
    </StoryCanvas>
  ),
};

export const CalendarAndCarousel: Story = {
  render: () => (
    <StoryCanvas className="grid grid-cols-2 gap-16">
      <Calendar mode="single" />
      <Carousel className="mx-12">
        <CarouselContent>
          {[1, 2, 3, 4].map((item) => (
            <CarouselItem key={item}>
              <div className="bg-primary grid h-56 place-items-center rounded-xl text-5xl text-white">
                {item}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </StoryCanvas>
  ),
};

export const DescriptionsAndList: Story = {
  render: () => {
    const people = ["Ant Design", "Base UI", "Storybook"];
    return (
      <StoryCanvas className="space-y-10">
        <Descriptions
          title="User Info"
          bordered
          column={2}
          items={[
            { key: "product", label: "Product", children: "Cloud Database" },
            { key: "billing", label: "Billing Mode", children: "Prepaid" },
            { key: "time", label: "Automatic Renewal", children: "YES" },
            {
              key: "status",
              label: "Status",
              children: <Badge status="processing" text="Running" />,
            },
          ]}
        />
        <List
          bordered
          header={<strong>Component foundations</strong>}
          dataSource={people}
          renderItem={(person) => (
            <ListItem>
              <ListItemMeta>
                <Avatar>
                  <AvatarFallback>{person[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <ListItemMetaTitle>{person}</ListItemMetaTitle>
                  <ListItemMetaDescription>
                    Supporting technology for UI Ant
                  </ListItemMetaDescription>
                </div>
              </ListItemMeta>
              <Button variant="link">View</Button>
            </ListItem>
          )}
        />
      </StoryCanvas>
    );
  },
};

export const TableAndTree: Story = {
  render: () => (
    <StoryCanvas className="grid grid-cols-[2fr_1fr] gap-10">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Age</TableHead>
            <TableHead>Address</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {[
            ["John Brown", "32", "New York No. 1 Lake Park"],
            ["Jim Green", "42", "London No. 1 Lake Park"],
            ["Joe Black", "32", "Sydney No. 1 Lake Park"],
          ].map((row) => (
            <TableRow key={row[0]}>
              {row.map((cell) => (
                <TableCell key={cell}>{cell}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Tree
        checkable
        showLine
        defaultExpandedKeys={["0", "0-0"]}
        treeData={[
          {
            key: "0",
            title: "parent 1",
            children: [
              {
                key: "0-0",
                title: "parent 1-0",
                children: [
                  { key: "0-0-0", title: "leaf" },
                  { key: "0-0-1", title: "leaf" },
                ],
              },
              { key: "0-1", title: "parent 1-1" },
            ],
          },
        ]}
      />
    </StoryCanvas>
  ),
};

export const StatisticsAndProgress: Story = {
  render: () => (
    <StoryCanvas className="space-y-8">
      <div className="grid grid-cols-3 gap-8">
        <Statistic title="Active Users" value={112893} />
        <Statistic
          title="Account Balance"
          value={1128.93}
          precision={2}
          prefix="$"
        />
        <Statistic title="Feedback" value={11.28} precision={2} suffix="%" />
      </div>
      <div className="grid gap-4">
        <Progress value={30}>
          <ProgressLabel>Design review</ProgressLabel>
          <ProgressValue />
        </Progress>
        <Progress value={68}>
          <ProgressLabel>Implementation</ProgressLabel>
          <ProgressValue />
        </Progress>
      </div>
    </StoryCanvas>
  ),
};

export const Overlays: Story = {
  render: () => (
    <StoryCanvas className="flex gap-6">
      <Popover>
        <PopoverTrigger render={<Button variant="outline" />}>
          Open popover
        </PopoverTrigger>
        <PopoverContent>
          <PopoverHeader>
            <PopoverTitle>Title</PopoverTitle>
            <PopoverDescription>Content for the popover.</PopoverDescription>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" />}>
          Hover me
        </TooltipTrigger>
        <TooltipContent>Ant tooltip</TooltipContent>
      </Tooltip>
    </StoryCanvas>
  ),
};

export const MediaAndEmpty: Story = {
  render: () => (
    <StoryCanvas className="grid grid-cols-3 gap-8">
      <Image
        src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600"
        alt="Mountain landscape"
        className="h-48 w-full rounded-xl object-cover"
      />
      <QRCode value="https://ant.design/" />
      <Empty>
        <EmptyHeader>
          <EmptyMedia className="text-5xl">∅</EmptyMedia>
          <EmptyTitle>No data</EmptyTitle>
          <EmptyDescription>There is nothing here yet.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    </StoryCanvas>
  ),
};

export const SegmentsAndTimeline: Story = {
  render: () => (
    <StoryCanvas className="grid grid-cols-2 gap-12">
      <StorySection title="Segmented">
        <Segmented
          options={["Daily", "Weekly", "Monthly", "Quarterly", "Yearly"]}
        />
      </StorySection>
      <StorySection title="Timeline">
        <Timeline
          items={[
            { children: "Create a services site 2015-09-01", color: "green" },
            { children: "Solve initial network problems 2015-09-01" },
            { children: "Technical testing 2015-09-01", color: "red" },
            { children: "Network problems being solved", color: "gray" },
          ]}
        />
      </StorySection>
    </StoryCanvas>
  ),
};
