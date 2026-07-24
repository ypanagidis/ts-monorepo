import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  CheckCircleFilled,
  InfoCircleFilled,
  WarningFilled,
} from "@ant-design/icons";

import { Alert, AlertDescription, AlertTitle } from "@acme/ui-ant/alert";
import { Button } from "@acme/ui-ant/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@acme/ui-ant/drawer";
import { message } from "@acme/ui-ant/message";
import { Modal } from "@acme/ui-ant/modal";
import { notification } from "@acme/ui-ant/notification";
import { Popconfirm } from "@acme/ui-ant/popconfirm";
import { Result } from "@acme/ui-ant/result";
import { Skeleton } from "@acme/ui-ant/skeleton";
import { Spin } from "@acme/ui-ant/spin";
import { Toaster } from "@acme/ui-ant/toast";
import { Tour } from "@acme/ui-ant/tour";

import { StateRow, StoryCanvas, StorySection } from "./story-layout";

const meta = {
  title: "Feedback/Components",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Alerts: Story = {
  render: () => (
    <StoryCanvas className="grid gap-4">
      <Alert className="border-[#b7eb8f] bg-[#f6ffed]">
        <CheckCircleFilled className="text-[#52c41a]" />
        <AlertTitle>Success Text</AlertTitle>
        <AlertDescription>
          Detailed description and advice about successful copywriting.
        </AlertDescription>
      </Alert>
      <Alert className="border-[#91caff] bg-[#e6f4ff]">
        <InfoCircleFilled className="text-primary" />
        <AlertTitle>Informational Notes</AlertTitle>
        <AlertDescription>
          Additional description and information about copywriting.
        </AlertDescription>
      </Alert>
      <Alert className="border-[#ffe58f] bg-[#fffbe6]">
        <WarningFilled className="text-[#faad14]" />
        <AlertTitle>Warning Text</AlertTitle>
        <AlertDescription>
          There may be consequences if this action continues.
        </AlertDescription>
      </Alert>
      <Alert variant="destructive" className="border-[#ffccc7] bg-[#fff2f0]">
        <AlertTitle>Error Text</AlertTitle>
        <AlertDescription>
          Something went wrong. Review the details and try again.
        </AlertDescription>
      </Alert>
    </StoryCanvas>
  ),
};

export const ModalAndDrawer: Story = {
  render: () => (
    <StoryCanvas className="flex gap-4">
      <Modal
        defaultOpen
        title="Basic Modal"
        footer={
          <>
            <Button variant="outline">Cancel</Button>
            <Button>OK</Button>
          </>
        }
      >
        <p>Some contents…</p>
        <p>Some contents…</p>
      </Modal>
      <Drawer direction="right">
        <DrawerTrigger asChild>
          <Button variant="outline">Open drawer</Button>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Basic Drawer</DrawerTitle>
            <DrawerDescription>
              Review details without leaving the current page.
            </DrawerDescription>
          </DrawerHeader>
          <div className="p-4">Drawer content</div>
          <DrawerFooter>
            <DrawerClose asChild>
              <Button variant="outline">Cancel</Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </StoryCanvas>
  ),
};

export const MessagesAndNotifications: Story = {
  render: () => (
    <StoryCanvas className="space-y-6">
      <Toaster position="top-center" />
      <StateRow label="Message">
        <Button onClick={() => message.success("This is a success message")}>
          Success
        </Button>
        <Button
          variant="outline"
          onClick={() => message.error("This is an error message")}
        >
          Error
        </Button>
        <Button
          variant="outline"
          onClick={() => message.warning("This is a warning message")}
        >
          Warning
        </Button>
      </StateRow>
      <StateRow label="Notification">
        <Button
          onClick={() =>
            notification.info({
              message: "Notification Title",
              description:
                "This is the content of the notification. Designers can inspect longer copy here.",
            })
          }
        >
          Open notification
        </Button>
      </StateRow>
    </StoryCanvas>
  ),
};

export const ConfirmationAndLoading: Story = {
  render: () => (
    <StoryCanvas className="grid grid-cols-2 gap-12">
      <StorySection title="Popconfirm">
        <Popconfirm
          title="Delete the task"
          description="Are you sure you want to delete this task?"
        >
          <Button variant="link">Delete</Button>
        </Popconfirm>
      </StorySection>
      <StorySection title="Spin">
        <Spin spinning tip="Loading">
          <div className="rounded-xl border p-8">
            Content remains visible beneath the loading state.
          </div>
        </Spin>
      </StorySection>
    </StoryCanvas>
  ),
};

export const Results: Story = {
  render: () => (
    <StoryCanvas>
      <Result
        status="success"
        title="Successfully Purchased Cloud Server ECS!"
        subTitle="Order number: 2017182818828182881 Cloud server configuration takes 1–5 minutes."
        extra={
          <>
            <Button>Go Console</Button>
            <Button variant="outline" className="ml-2">
              Buy Again
            </Button>
          </>
        }
      />
    </StoryCanvas>
  ),
};

export const Skeletons: Story = {
  render: () => (
    <StoryCanvas className="space-y-4">
      <div className="flex gap-4">
        <Skeleton className="size-10 rounded-full" />
        <div className="flex-1 space-y-3">
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
        </div>
      </div>
      <Skeleton className="h-40 w-full rounded-xl" />
    </StoryCanvas>
  ),
};

export const ProductTour: Story = {
  render: () => (
    <StoryCanvas>
      <Tour
        open
        steps={[
          {
            title: "Upload File",
            description: "Put your files here.",
          },
          {
            title: "Save",
            description: "Save your changes.",
          },
        ]}
      />
    </StoryCanvas>
  ),
};
