import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';
import Textarea from '@/ui/textarea/Textarea.vue';
import Label from '@/ui/label/Label.vue';

const meta: Meta<typeof Textarea> = {
  title: 'Shadcn/Textarea',
  component: Textarea,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A styled textarea component for multi-line text input with auto-sizing and validation support.',
      },
    },
  },
  argTypes: {
    modelValue: {
      control: 'text',
      description: 'The textarea value',
    },
    defaultValue: {
      control: 'text',
      description: 'Default value for the textarea',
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
type Story = StoryObj<typeof Textarea>;

export const Default: Story = {
  render: args => ({
    components: { Textarea },
    setup() {
      const value = ref(args.modelValue);
      return { args, value };
    },
    template: '<Textarea v-model="value" v-bind="args" placeholder="Enter your message..." />',
  }),
};

export const WithLabel: Story = {
  render: args => ({
    components: { Textarea, Label },
    setup() {
      const value = ref(args.modelValue);
      return { args, value };
    },
    template: `
      <div class="space-y-2 min-w-80">
        <Label for="message">Message</Label>
        <Textarea id="message" v-model="value" v-bind="args" placeholder="Type your message here..." />
      </div>
    `,
  }),
};

export const WithError: Story = {
  render: args => ({
    components: { Textarea, Label },
    setup() {
      const value = ref(args.modelValue);
      return { args, value };
    },
    template: `
      <div class="space-y-2 min-w-80">
        <Label for="message-error">Feedback</Label>
        <Textarea 
          id="message-error" 
          v-model="value" 
          v-bind="args" 
          placeholder="Share your feedback..." 
          aria-invalid="true"
        />
        <p class="text-sm text-destructive">Message must be at least 10 characters long.</p>
      </div>
    `,
  }),
};

export const Disabled: Story = {
  render: args => ({
    components: { Textarea, Label },
    setup() {
      const value = ref('This textarea is disabled and cannot be edited.');
      return { args, value };
    },
    template: `
      <div class="space-y-2 min-w-80">
        <Label for="disabled">Disabled Textarea</Label>
        <Textarea id="disabled" v-model="value" v-bind="args" disabled />
      </div>
    `,
  }),
};

export const WithDefaultValue: Story = {
  render: args => ({
    components: { Textarea, Label },
    setup() {
      const value = ref('');
      return { args, value };
    },
    template: `
      <div class="space-y-2 min-w-80">
        <Label for="bio">Bio</Label>
        <Textarea 
          id="bio" 
          v-model="value" 
          v-bind="args" 
          defaultValue="Tell us about yourself..." 
          placeholder="Enter your bio"
        />
      </div>
    `,
  }),
};

export const LongContent: Story = {
  render: args => ({
    components: { Textarea, Label },
    setup() {
      const value =
        ref(`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.`);
      return { args, value };
    },
    template: `
      <div class="space-y-2 min-w-80">
        <Label for="content">Content</Label>
        <Textarea id="content" v-model="value" v-bind="args" />
      </div>
    `,
  }),
};

export const Required: Story = {
  render: args => ({
    components: { Textarea, Label },
    setup() {
      const value = ref(args.modelValue);
      return { args, value };
    },
    template: `
      <div class="space-y-2 min-w-80">
        <Label for="required">Description <span class="text-destructive">*</span></Label>
        <Textarea 
          id="required" 
          v-model="value" 
          v-bind="args" 
          placeholder="This field is required..."
          required
        />
        <p class="text-xs text-muted-foreground">This field is required</p>
      </div>
    `,
  }),
};
