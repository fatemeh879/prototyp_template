import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';
import Input from '@/ui/input/Input.vue';
import Label from '@/ui/label/Label.vue';

const meta: Meta<typeof Input> = {
  title: 'Shadcn/Input',
  component: Input,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A styled input component for form data entry with various states and validation support.',
      },
    },
  },
  argTypes: {
    modelValue: {
      control: 'text',
      description: 'The input value',
    },
    defaultValue: {
      control: 'text',
      description: 'Default value for the input',
    },
    class: {
      control: 'text',
      description: 'Additional CSS classes',
    },
  },
  args: {
    modelValue: '',
    defaultValue: '',
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  render: args => ({
    components: { Input },
    setup() {
      const value = ref(args.modelValue);
      return { args, value };
    },
    template: '<Input v-model="value" v-bind="args" placeholder="Enter text..." />',
  }),
};

export const WithLabel: Story = {
  render: args => ({
    components: { Input, Label },
    setup() {
      const value = ref(args.modelValue);
      return { args, value };
    },
    template: `
      <div class="space-y-2">
        <Label for="email">Email</Label>
        <Input id="email" v-model="value" v-bind="args" placeholder="Enter your email" />
      </div>
    `,
  }),
};

export const WithError: Story = {
  render: args => ({
    components: { Input, Label },
    setup() {
      const value = ref(args.modelValue);
      return { args, value };
    },
    template: `
      <div class="space-y-2">
        <Label for="email-error">Email</Label>
        <Input 
          id="email-error" 
          v-model="value" 
          v-bind="args" 
          placeholder="Enter your email" 
          aria-invalid="true"
        />
        <p class="text-sm text-destructive">Please enter a valid email address.</p>
      </div>
    `,
  }),
};

export const Disabled: Story = {
  render: args => ({
    components: { Input, Label },
    setup() {
      const value = ref('Disabled input');
      return { args, value };
    },
    template: `
      <div class="space-y-2">
        <Label for="disabled">Disabled Input</Label>
        <Input id="disabled" v-model="value" v-bind="args" disabled />
      </div>
    `,
  }),
};

export const WithDefaultValue: Story = {
  render: args => ({
    components: { Input, Label },
    setup() {
      const value = ref('');
      return { args, value };
    },
    template: `
      <div class="space-y-2">
        <Label for="default">Username</Label>
        <Input 
          id="default" 
          v-model="value" 
          v-bind="args" 
          defaultValue="johndoe" 
          placeholder="Enter username"
        />
      </div>
    `,
  }),
};

export const FileInput: Story = {
  render: args => ({
    components: { Input, Label },
    setup() {
      return { args };
    },
    template: `
      <div class="space-y-2">
        <Label for="file">Upload File</Label>
        <Input id="file" v-bind="args" type="file" />
      </div>
    `,
  }),
};

export const PasswordInput: Story = {
  render: args => ({
    components: { Input, Label },
    setup() {
      const value = ref('');
      return { args, value };
    },
    template: `
      <div class="space-y-2">
        <Label for="password">Password</Label>
        <Input 
          id="password" 
          v-model="value" 
          v-bind="args" 
          type="password" 
          placeholder="Enter password"
        />
      </div>
    `,
  }),
};

export const NumberInput: Story = {
  render: args => ({
    components: { Input, Label },
    setup() {
      const value = ref(0);
      return { args, value };
    },
    template: `
      <div class="space-y-2">
        <Label for="number">Amount</Label>
        <Input 
          id="number" 
          v-model="value" 
          v-bind="args" 
          type="number" 
          placeholder="Enter amount"
        />
      </div>
    `,
  }),
};
