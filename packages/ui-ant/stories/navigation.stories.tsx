import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  AppstoreOutlined,
  MailOutlined,
  SettingOutlined,
  UserOutlined,
} from "@ant-design/icons";

import { Anchor } from "@acme/ui-ant/anchor";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@acme/ui-ant/breadcrumb";
import { Button } from "@acme/ui-ant/button";
import {
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownSeparator,
  DropdownTrigger,
} from "@acme/ui-ant/dropdown";
import { Menu } from "@acme/ui-ant/menu";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@acme/ui-ant/pagination";
import { Steps } from "@acme/ui-ant/steps";

import { StoryCanvas, StorySection } from "./story-layout";

const meta = {
  title: "Navigation/Components",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const MenuVariants: Story = {
  render: () => {
    const items = [
      { key: "mail", label: "Navigation One", icon: <MailOutlined /> },
      {
        key: "apps",
        label: "Navigation Two",
        icon: <AppstoreOutlined />,
        children: [
          { key: "team", label: "Team" },
          { key: "profile", label: "Profile", icon: <UserOutlined /> },
        ],
      },
      {
        key: "settings",
        label: "Settings",
        icon: <SettingOutlined />,
      },
      { key: "disabled", label: "Disabled", disabled: true },
    ];
    return (
      <StoryCanvas className="grid grid-cols-2 gap-8">
        <StorySection title="Inline">
          <Menu mode="inline" items={items} defaultSelectedKeys={["mail"]} />
        </StorySection>
        <StorySection title="Dark">
          <Menu
            mode="inline"
            theme="dark"
            items={items}
            defaultSelectedKeys={["mail"]}
          />
        </StorySection>
        <StorySection title="Horizontal">
          <Menu
            className="col-span-2"
            mode="horizontal"
            items={items.slice(0, 3)}
            defaultSelectedKeys={["mail"]}
          />
        </StorySection>
      </StoryCanvas>
    );
  },
};

export const BreadcrumbAndDropdown: Story = {
  render: () => (
    <StoryCanvas className="space-y-8">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Application Center</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Application</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <Dropdown>
        <DropdownTrigger render={<Button variant="outline" />}>
          Open dropdown
        </DropdownTrigger>
        <DropdownContent>
          <DropdownItem>1st menu item</DropdownItem>
          <DropdownItem>2nd menu item</DropdownItem>
          <DropdownSeparator />
          <DropdownItem variant="destructive">Danger item</DropdownItem>
        </DropdownContent>
      </Dropdown>
    </StoryCanvas>
  ),
};

export const PaginationStates: Story = {
  render: () => (
    <StoryCanvas className="space-y-8">
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" isActive>
              1
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">2</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">3</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </StoryCanvas>
  ),
};

export const WorkflowSteps: Story = {
  render: () => (
    <StoryCanvas className="space-y-12">
      <Steps
        current={1}
        items={[
          { title: "Finished", description: "Account details" },
          { title: "In Progress", description: "Verification" },
          { title: "Waiting", description: "Confirmation" },
        ]}
      />
      <Steps
        direction="vertical"
        current={1}
        items={[
          { title: "Finished", description: "This is a description." },
          { title: "In Progress", description: "This is a description." },
          { title: "Waiting", description: "This is a description." },
        ]}
      />
    </StoryCanvas>
  ),
};

export const InPageAnchor: Story = {
  render: () => (
    <StoryCanvas>
      <Anchor
        activeHref="#components"
        items={[
          { href: "#foundations", title: "Foundations" },
          {
            href: "#components",
            title: "Components",
            children: [
              { href: "#data-entry", title: "Data Entry" },
              { href: "#feedback", title: "Feedback" },
            ],
          },
          { href: "#patterns", title: "Patterns" },
        ]}
      />
    </StoryCanvas>
  ),
};
