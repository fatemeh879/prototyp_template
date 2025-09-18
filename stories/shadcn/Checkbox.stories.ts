import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';
import Checkbox from '@/ui/checkbox/Checkbox.vue';
import Label from '@/ui/label/Label.vue';

const meta: Meta<typeof Checkbox> = {
  title: 'Shadcn/Checkbox',
  component: Checkbox,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A styled checkbox component for boolean input with support for indeterminate state.',
      },
    },
  },
  argTypes: {
    checked: {
      control: 'boolean',
      description: 'The checked state of the checkbox',
    },
    defaultChecked: {
      control: 'boolean',
      description: 'Default checked state',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the checkbox is disabled',
    },
  },
  args: {
    checked: false,
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {
  render: args => ({
    components: { Checkbox },
    setup() {
      const checked = ref(args.checked);
      return { args, checked };
    },
    template: '<Checkbox v-model:checked="checked" v-bind="args" />',
  }),
};

export const WithLabel: Story = {
  render: args => ({
    components: { Checkbox, Label },
    setup() {
      const checked = ref(args.checked);
      return { args, checked };
    },
    template: `
      <div class="flex items-center space-x-2">
        <Checkbox id="terms" v-model:checked="checked" v-bind="args" />
        <Label for="terms" class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
          Accept terms and conditions
        </Label>
      </div>
    `,
  }),
};

export const Checked: Story = {
  render: args => ({
    components: { Checkbox, Label },
    setup() {
      const checked = ref(true);
      return { args, checked };
    },
    template: `
      <div class="flex items-center space-x-2">
        <Checkbox id="checked" v-model:checked="checked" v-bind="args" />
        <Label for="checked" class="text-sm font-medium">
          This is checked
        </Label>
      </div>
    `,
  }),
};

export const Disabled: Story = {
  render: args => ({
    components: { Checkbox, Label },
    setup() {
      const checked = ref(false);
      return { args, checked };
    },
    template: `
      <div class="flex items-center space-x-2">
        <Checkbox id="disabled" v-model:checked="checked" v-bind="args" disabled />
        <Label for="disabled" class="text-sm font-medium">
          This is disabled
        </Label>
      </div>
    `,
  }),
};

export const DisabledChecked: Story = {
  render: args => ({
    components: { Checkbox, Label },
    setup() {
      const checked = ref(true);
      return { args, checked };
    },
    template: `
      <div class="flex items-center space-x-2">
        <Checkbox id="disabled-checked" v-model:checked="checked" v-bind="args" disabled />
        <Label for="disabled-checked" class="text-sm font-medium">
          This is disabled and checked
        </Label>
      </div>
    `,
  }),
};

export const WithError: Story = {
  render: args => ({
    components: { Checkbox, Label },
    setup() {
      const checked = ref(args.checked);
      return { args, checked };
    },
    template: `
      <div class="space-y-2">
        <div class="flex items-center space-x-2">
          <Checkbox id="error" v-model:checked="checked" v-bind="args" aria-invalid="true" />
          <Label for="error" class="text-sm font-medium">
            I agree to the privacy policy
          </Label>
        </div>
        <p class="text-sm text-destructive">You must accept the privacy policy.</p>
      </div>
    `,
  }),
};

export const CheckboxList: Story = {
  render: args => ({
    components: { Checkbox, Label },
    setup() {
      const items = ref([
        { id: 'item1', label: 'Item 1', checked: false },
        { id: 'item2', label: 'Item 2', checked: true },
        { id: 'item3', label: 'Item 3', checked: false },
        { id: 'item4', label: 'Item 4', checked: true },
      ]);
      return { args, items };
    },
    template: `
      <div class="space-y-4">
        <div class="font-medium text-sm">Select items:</div>
        <div class="space-y-2">
          <div v-for="item in items" :key="item.id" class="flex items-center space-x-2">
            <Checkbox :id="item.id" v-model:checked="item.checked" v-bind="args" />
            <Label :for="item.id" class="text-sm font-medium">
              {{ item.label }}
            </Label>
          </div>
        </div>
      </div>
    `,
  }),
};

export const WithDescription: Story = {
  render: args => ({
    components: { Checkbox, Label },
    setup() {
      const checked = ref(args.checked);
      return { args, checked };
    },
    template: `
      <div class="space-y-2">
        <div class="flex items-start space-x-2">
          <Checkbox id="newsletter" v-model:checked="checked" v-bind="args" class="mt-1" />
          <div class="space-y-1">
            <Label for="newsletter" class="text-sm font-medium">
              Subscribe to newsletter
            </Label>
            <p class="text-xs text-muted-foreground">
              Get updates about new features and promotions.
            </p>
          </div>
        </div>
      </div>
    `,
  }),
};
