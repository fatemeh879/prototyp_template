import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';
import RadioGroup from '@/ui/radio-group/RadioGroup.vue';
import RadioGroupItem from '@/ui/radio-group/RadioGroupItem.vue';
import Label from '@/ui/label/Label.vue';

const meta: Meta<typeof RadioGroup> = {
  title: 'Shadcn/RadioGroup',
  component: RadioGroup,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A styled radio group component for selecting one option from multiple choices.',
      },
    },
  },
  argTypes: {
    modelValue: {
      control: 'text',
      description: 'The selected value',
    },
    defaultValue: {
      control: 'text',
      description: 'Default selected value',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the radio group is disabled',
    },
  },
  args: {
    modelValue: '',
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof RadioGroup>;

export const Default: Story = {
  render: args => ({
    components: { RadioGroup, RadioGroupItem, Label },
    setup() {
      const value = ref(args.modelValue);
      return { args, value };
    },
    template: `
      <RadioGroup v-model="value" v-bind="args">
        <div class="flex items-center space-x-2">
          <RadioGroupItem id="option-one" value="option-one" />
          <Label for="option-one">Option One</Label>
        </div>
        <div class="flex items-center space-x-2">
          <RadioGroupItem id="option-two" value="option-two" />
          <Label for="option-two">Option Two</Label>
        </div>
        <div class="flex items-center space-x-2">
          <RadioGroupItem id="option-three" value="option-three" />
          <Label for="option-three">Option Three</Label>
        </div>
      </RadioGroup>
    `,
  }),
};

export const WithPreselected: Story = {
  render: args => ({
    components: { RadioGroup, RadioGroupItem, Label },
    setup() {
      const value = ref('option-two');
      return { args, value };
    },
    template: `
      <div class="space-y-3">
        <div class="text-sm font-medium">Choose your preferred option:</div>
        <RadioGroup v-model="value" v-bind="args">
          <div class="flex items-center space-x-2">
            <RadioGroupItem id="pre-one" value="option-one" />
            <Label for="pre-one">Option One</Label>
          </div>
          <div class="flex items-center space-x-2">
            <RadioGroupItem id="pre-two" value="option-two" />
            <Label for="pre-two">Option Two (Selected)</Label>
          </div>
          <div class="flex items-center space-x-2">
            <RadioGroupItem id="pre-three" value="option-three" />
            <Label for="pre-three">Option Three</Label>
          </div>
        </RadioGroup>
      </div>
    `,
  }),
};

export const Disabled: Story = {
  render: args => ({
    components: { RadioGroup, RadioGroupItem, Label },
    setup() {
      const value = ref('option-one');
      return { args, value };
    },
    template: `
      <div class="space-y-3">
        <div class="text-sm font-medium">Disabled radio group:</div>
        <RadioGroup v-model="value" v-bind="args" disabled>
          <div class="flex items-center space-x-2">
            <RadioGroupItem id="dis-one" value="option-one" />
            <Label for="dis-one">Option One</Label>
          </div>
          <div class="flex items-center space-x-2">
            <RadioGroupItem id="dis-two" value="option-two" />
            <Label for="dis-two">Option Two</Label>
          </div>
          <div class="flex items-center space-x-2">
            <RadioGroupItem id="dis-three" value="option-three" />
            <Label for="dis-three">Option Three</Label>
          </div>
        </RadioGroup>
      </div>
    `,
  }),
};

export const WithDescriptions: Story = {
  render: args => ({
    components: { RadioGroup, RadioGroupItem, Label },
    setup() {
      const value = ref(args.modelValue);
      return { args, value };
    },
    template: `
      <div class="space-y-3">
        <div class="text-sm font-medium">Choose a subscription plan:</div>
        <RadioGroup v-model="value" v-bind="args" class="space-y-4">
          <div class="flex items-start space-x-3">
            <RadioGroupItem id="basic" value="basic" class="mt-1" />
            <div class="space-y-1">
              <Label for="basic" class="text-sm font-medium">Basic Plan</Label>
              <p class="text-xs text-muted-foreground">Free forever with basic features</p>
            </div>
          </div>
          <div class="flex items-start space-x-3">
            <RadioGroupItem id="pro" value="pro" class="mt-1" />
            <div class="space-y-1">
              <Label for="pro" class="text-sm font-medium">Pro Plan</Label>
              <p class="text-xs text-muted-foreground">$9/month with advanced features</p>
            </div>
          </div>
          <div class="flex items-start space-x-3">
            <RadioGroupItem id="enterprise" value="enterprise" class="mt-1" />
            <div class="space-y-1">
              <Label for="enterprise" class="text-sm font-medium">Enterprise Plan</Label>
              <p class="text-xs text-muted-foreground">$29/month with all features and support</p>
            </div>
          </div>
        </RadioGroup>
      </div>
    `,
  }),
};

export const HorizontalLayout: Story = {
  render: args => ({
    components: { RadioGroup, RadioGroupItem, Label },
    setup() {
      const value = ref(args.modelValue);
      return { args, value };
    },
    template: `
      <div class="space-y-3">
        <div class="text-sm font-medium">Size:</div>
        <RadioGroup v-model="value" v-bind="args" class="flex space-x-6">
          <div class="flex items-center space-x-2">
            <RadioGroupItem id="small" value="small" />
            <Label for="small">Small</Label>
          </div>
          <div class="flex items-center space-x-2">
            <RadioGroupItem id="medium" value="medium" />
            <Label for="medium">Medium</Label>
          </div>
          <div class="flex items-center space-x-2">
            <RadioGroupItem id="large" value="large" />
            <Label for="large">Large</Label>
          </div>
        </RadioGroup>
      </div>
    `,
  }),
};

export const WithError: Story = {
  render: args => ({
    components: { RadioGroup, RadioGroupItem, Label },
    setup() {
      const value = ref(args.modelValue);
      return { args, value };
    },
    template: `
      <div class="space-y-3">
        <div class="text-sm font-medium">Payment method: <span class="text-destructive">*</span></div>
        <RadioGroup v-model="value" v-bind="args">
          <div class="flex items-center space-x-2">
            <RadioGroupItem id="card" value="card" aria-invalid="true" />
            <Label for="card">Credit Card</Label>
          </div>
          <div class="flex items-center space-x-2">
            <RadioGroupItem id="paypal" value="paypal" aria-invalid="true" />
            <Label for="paypal">PayPal</Label>
          </div>
          <div class="flex items-center space-x-2">
            <RadioGroupItem id="bank" value="bank" aria-invalid="true" />
            <Label for="bank">Bank Transfer</Label>
          </div>
        </RadioGroup>
        <p class="text-sm text-destructive">Please select a payment method.</p>
      </div>
    `,
  }),
};
