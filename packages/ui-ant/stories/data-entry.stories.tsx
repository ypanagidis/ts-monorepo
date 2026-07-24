import type { Meta, StoryObj } from "@storybook/react-vite";

import { LockOutlined, MailOutlined, UserOutlined } from "@ant-design/icons";

import { AutoComplete } from "@acme/ui-ant/auto-complete";
import { Button } from "@acme/ui-ant/button";
import { Cascader } from "@acme/ui-ant/cascader";
import { Checkbox } from "@acme/ui-ant/checkbox";
import { ColorPicker } from "@acme/ui-ant/color-picker";
import { DatePicker, RangePicker } from "@acme/ui-ant/date-picker";
import { Form, FormItem } from "@acme/ui-ant/form";
import { Input } from "@acme/ui-ant/input";
import { InputNumber } from "@acme/ui-ant/input-number";
import { Mentions } from "@acme/ui-ant/mentions";
import { Radio, RadioItem } from "@acme/ui-ant/radio";
import { Rate } from "@acme/ui-ant/rate";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@acme/ui-ant/select";
import { Slider } from "@acme/ui-ant/slider";
import { Switch } from "@acme/ui-ant/switch";
import { Textarea } from "@acme/ui-ant/textarea";
import { TimePicker } from "@acme/ui-ant/time-picker";
import { Transfer } from "@acme/ui-ant/transfer";
import { TreeSelect } from "@acme/ui-ant/tree-select";
import { Upload, UploadDragger } from "@acme/ui-ant/upload";

import { StateRow, StoryCanvas, StorySection } from "./story-layout";

const meta = {
  title: "Data Entry/Components",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Inputs: Story = {
  render: () => (
    <StoryCanvas className="space-y-5">
      <StateRow label="Text">
        <Input className="w-60" placeholder="Basic usage" />
        <Input className="w-60" value="Filled value" readOnly />
        <Input className="w-60" placeholder="Disabled" disabled />
      </StateRow>
      <StateRow label="Validation">
        <Input className="w-60" aria-invalid defaultValue="Invalid value" />
        <Input className="w-60" type="password" placeholder="Password" />
      </StateRow>
      <StateRow label="Number">
        <InputNumber defaultValue={3} min={0} max={10} />
        <InputNumber defaultValue={1000} step={100} />
      </StateRow>
      <StateRow label="Text area">
        <Textarea className="w-96" placeholder="Autosizing description" />
      </StateRow>
    </StoryCanvas>
  ),
};

export const SelectionControls: Story = {
  render: () => (
    <StoryCanvas className="space-y-6">
      <StateRow label="Checkbox">
        <label htmlFor="checkbox-checked" className="flex items-center gap-2">
          <Checkbox id="checkbox-checked" defaultChecked />
          Checked
        </label>
        <label htmlFor="checkbox-unchecked" className="flex items-center gap-2">
          <Checkbox id="checkbox-unchecked" />
          Unchecked
        </label>
        <label htmlFor="checkbox-disabled" className="flex items-center gap-2">
          <Checkbox id="checkbox-disabled" disabled />
          Disabled
        </label>
      </StateRow>
      <StateRow label="Radio">
        <Radio defaultValue="a" className="flex w-auto gap-4">
          <label htmlFor="radio-a" className="flex items-center gap-2">
            <RadioItem id="radio-a" value="a" />
            Option A
          </label>
          <label htmlFor="radio-b" className="flex items-center gap-2">
            <RadioItem id="radio-b" value="b" />
            Option B
          </label>
        </Radio>
      </StateRow>
      <StateRow label="Switch">
        <Switch defaultChecked />
        <Switch />
        <Switch disabled />
      </StateRow>
      <StateRow label="Slider">
        <Slider className="w-80" defaultValue={[35]} />
      </StateRow>
      <StateRow label="Rate">
        <Rate defaultValue={3} />
        <Rate defaultValue={2.5} allowHalf />
      </StateRow>
    </StoryCanvas>
  ),
};

export const Selectors: Story = {
  render: () => (
    <StoryCanvas className="space-y-6">
      <StateRow label="Select">
        <Select defaultValue="lucy">
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="jack">Jack</SelectItem>
            <SelectItem value="lucy">Lucy</SelectItem>
            <SelectItem value="disabled" disabled>
              Disabled
            </SelectItem>
          </SelectContent>
        </Select>
      </StateRow>
      <StateRow label="Autocomplete">
        <AutoComplete
          placeholder="Type a fruit"
          options={[
            { value: "Apple" },
            { value: "Apricot" },
            { value: "Banana" },
            { value: "Blueberry" },
          ]}
        />
      </StateRow>
      <StateRow label="Cascader">
        <Cascader
          options={[
            {
              value: "zhejiang",
              label: "Zhejiang",
              children: [
                {
                  value: "hangzhou",
                  label: "Hangzhou",
                  children: [
                    { value: "xihu", label: "West Lake" },
                    { value: "xiaoshan", label: "Xiaoshan" },
                  ],
                },
              ],
            },
            {
              value: "jiangsu",
              label: "Jiangsu",
              children: [{ value: "nanjing", label: "Nanjing" }],
            },
          ]}
        />
      </StateRow>
      <StateRow label="Tree select">
        <TreeSelect
          treeData={[
            {
              key: "parent",
              title: "Parent node",
              children: [
                { key: "child-1", title: "Child node 1" },
                { key: "child-2", title: "Child node 2" },
              ],
            },
          ]}
        />
      </StateRow>
    </StoryCanvas>
  ),
};

export const Pickers: Story = {
  render: () => (
    <StoryCanvas className="space-y-6">
      <StateRow label="Date">
        <DatePicker />
        <RangePicker />
      </StateRow>
      <StateRow label="Time">
        <TimePicker />
        <TimePicker step={900} />
      </StateRow>
      <StateRow label="Color">
        <ColorPicker showText defaultValue="#1677ff" />
        <ColorPicker showText defaultValue="#52c41a" />
      </StateRow>
    </StoryCanvas>
  ),
};

function FormDemo() {
  return (
    <Form className="max-w-xl">
      <FormItem label="Email" htmlFor="email" required>
        <div className="relative">
          <MailOutlined className="absolute top-1/2 left-3 -translate-y-1/2 text-black/25" />
          <Input id="email" className="pl-9" placeholder="you@example.com" />
        </div>
      </FormItem>
      <FormItem
        label="Username"
        htmlFor="username"
        validateStatus="error"
        help="This username is already taken."
      >
        <div className="relative">
          <UserOutlined className="absolute top-1/2 left-3 -translate-y-1/2 text-black/25" />
          <Input
            id="username"
            className="pl-9"
            aria-invalid
            defaultValue="admin"
          />
        </div>
      </FormItem>
      <FormItem
        label="Password"
        htmlFor="password"
        extra="Use at least 12 characters."
      >
        <div className="relative">
          <LockOutlined className="absolute top-1/2 left-3 -translate-y-1/2 text-black/25" />
          <Input id="password" type="password" className="pl-9" />
        </div>
      </FormItem>
      <FormItem>
        <Button>Submit</Button>
      </FormItem>
    </Form>
  );
}

export const FormsAndMentions: Story = {
  render: () => (
    <StoryCanvas className="space-y-10">
      <StorySection title="Form">
        <FormDemo />
      </StorySection>
      <StorySection title="Mentions">
        <Mentions
          placeholder="Type @ to mention someone"
          options={[
            { value: "afc163" },
            { value: "zombieJ" },
            { value: "yesmeck" },
          ]}
        />
      </StorySection>
    </StoryCanvas>
  ),
};

export const TransferLists: Story = {
  render: () => (
    <StoryCanvas>
      <Transfer
        showSearch
        defaultTargetKeys={["2", "4"]}
        dataSource={Array.from({ length: 8 }, (_, index) => ({
          key: String(index + 1),
          title: `Content ${index + 1}`,
          disabled: index === 5,
        }))}
      />
    </StoryCanvas>
  ),
};

export const Uploaders: Story = {
  render: () => (
    <StoryCanvas className="grid grid-cols-2 gap-8">
      <StorySection title="Button upload">
        <Upload multiple />
      </StorySection>
      <StorySection title="Drag and drop">
        <UploadDragger multiple />
      </StorySection>
    </StoryCanvas>
  ),
};
