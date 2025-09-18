import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';
import Select from '@/ui/select/Select.vue';
import SelectContent from '@/ui/select/SelectContent.vue';
import SelectItem from '@/ui/select/SelectItem.vue';
import SelectTrigger from '@/ui/select/SelectTrigger.vue';
import SelectValue from '@/ui/select/SelectValue.vue';
import Label from '@/ui/label/Label.vue';

const meta: Meta<typeof Select> = {
  title: 'Shadcn/Select',
  component: Select,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A styled select dropdown component for choosing from a list of options.',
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
  },
  args: {
    modelValue: '',
  },
};

export default meta;
type Story = StoryObj<typeof Select>;

export const Default: Story = {
  render: args => ({
    components: { Select, SelectContent, SelectItem, SelectTrigger, SelectValue },
    setup() {
      const value = ref(args.modelValue);
      return { args, value };
    },
    template: `
      <Select v-model="value" v-bind="args">
        <SelectTrigger class="w-48">
          <SelectValue placeholder="Select a fruit" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="cherry">Cherry</SelectItem>
          <SelectItem value="grape">Grape</SelectItem>
          <SelectItem value="orange">Orange</SelectItem>
        </SelectContent>
      </Select>
    `,
  }),
};

export const WithLabel: Story = {
  render: args => ({
    components: { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Label },
    setup() {
      const value = ref(args.modelValue);
      return { args, value };
    },
    template: `
      <div class="space-y-2">
        <Label for="fruit-select">Choose a fruit</Label>
        <Select v-model="value" v-bind="args">
          <SelectTrigger id="fruit-select" class="w-48">
            <SelectValue placeholder="Select a fruit" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="apple">Apple</SelectItem>
            <SelectItem value="banana">Banana</SelectItem>
            <SelectItem value="cherry">Cherry</SelectItem>
            <SelectItem value="grape">Grape</SelectItem>
            <SelectItem value="orange">Orange</SelectItem>
          </SelectContent>
        </Select>
      </div>
    `,
  }),
};

export const WithError: Story = {
  render: args => ({
    components: { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Label },
    setup() {
      const value = ref(args.modelValue);
      return { args, value };
    },
    template: `
      <div class="space-y-2">
        <Label for="fruit-error">Choose a fruit</Label>
        <Select v-model="value" v-bind="args">
          <SelectTrigger id="fruit-error" class="w-48" aria-invalid="true">
            <SelectValue placeholder="Select a fruit" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="apple">Apple</SelectItem>
            <SelectItem value="banana">Banana</SelectItem>
            <SelectItem value="cherry">Cherry</SelectItem>
          </SelectContent>
        </Select>
        <p class="text-sm text-destructive">Please select a fruit.</p>
      </div>
    `,
  }),
};

export const Disabled: Story = {
  render: args => ({
    components: { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Label },
    setup() {
      const value = ref('apple');
      return { args, value };
    },
    template: `
      <div class="space-y-2">
        <Label for="fruit-disabled">Fruit (Disabled)</Label>
        <Select v-model="value" v-bind="args" disabled>
          <SelectTrigger id="fruit-disabled" class="w-48">
            <SelectValue placeholder="Select a fruit" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="apple">Apple</SelectItem>
            <SelectItem value="banana">Banana</SelectItem>
            <SelectItem value="cherry">Cherry</SelectItem>
          </SelectContent>
        </Select>
      </div>
    `,
  }),
};

export const WithDefaultValue: Story = {
  render: args => ({
    components: { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Label },
    setup() {
      const value = ref('');
      return { args, value };
    },
    template: `
      <div class="space-y-2">
        <Label for="fruit-default">Favorite fruit</Label>
        <Select v-model="value" v-bind="args" defaultValue="banana">
          <SelectTrigger id="fruit-default" class="w-48">
            <SelectValue placeholder="Select a fruit" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="apple">Apple</SelectItem>
            <SelectItem value="banana">Banana</SelectItem>
            <SelectItem value="cherry">Cherry</SelectItem>
            <SelectItem value="grape">Grape</SelectItem>
            <SelectItem value="orange">Orange</SelectItem>
          </SelectContent>
        </Select>
      </div>
    `,
  }),
};

export const SmallSize: Story = {
  render: args => ({
    components: { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Label },
    setup() {
      const value = ref(args.modelValue);
      return { args, value };
    },
    template: `
      <div class="space-y-2">
        <Label for="fruit-sm">Size (Small)</Label>
        <Select v-model="value" v-bind="args">
          <SelectTrigger id="fruit-sm" class="w-40" size="sm">
            <SelectValue placeholder="Select..." />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="xs">Extra Small</SelectItem>
            <SelectItem value="sm">Small</SelectItem>
            <SelectItem value="md">Medium</SelectItem>
            <SelectItem value="lg">Large</SelectItem>
            <SelectItem value="xl">Extra Large</SelectItem>
          </SelectContent>
        </Select>
      </div>
    `,
  }),
};

export const ManyOptions: Story = {
  render: args => ({
    components: { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Label },
    setup() {
      const value = ref(args.modelValue);
      const countries = [
        'United States',
        'Canada',
        'Mexico',
        'Brazil',
        'Argentina',
        'Chile',
        'United Kingdom',
        'Germany',
        'France',
        'Italy',
        'Spain',
        'Netherlands',
        'China',
        'Japan',
        'South Korea',
        'India',
        'Australia',
        'New Zealand',
      ];
      return { args, value, countries };
    },
    template: `
      <div class="space-y-2">
        <Label for="country">Country</Label>
        <Select v-model="value" v-bind="args">
          <SelectTrigger id="country" class="w-64">
            <SelectValue placeholder="Select a country" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem 
              v-for="country in countries" 
              :key="country" 
              :value="country.toLowerCase().replace(/\\s+/g, '-')"
            >
              {{ country }}
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
    `,
  }),
};
