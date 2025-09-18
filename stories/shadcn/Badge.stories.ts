import type { Meta, StoryObj } from '@storybook/vue3';
import { CheckCircle, XCircle, Clock, AlertTriangle, Star } from 'lucide-vue-next';
import Badge from '@/ui/badge/Badge.vue';

const meta: Meta<typeof Badge> = {
  title: 'Shadcn/Badge',
  component: Badge,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A styled badge component for displaying status, categories, or small pieces of information.',
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'destructive', 'outline'],
      description: 'The visual style variant',
    },
    as: {
      control: 'text',
      description: 'The element type to render as',
    },
  },
  args: {
    variant: 'default',
    as: 'div',
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  render: args => ({
    components: { Badge },
    setup() {
      return { args };
    },
    template: '<Badge v-bind="args">Default</Badge>',
  }),
};

export const Secondary: Story = {
  render: args => ({
    components: { Badge },
    setup() {
      return { args };
    },
    template: '<Badge v-bind="args" variant="secondary">Secondary</Badge>',
  }),
};

export const Destructive: Story = {
  render: args => ({
    components: { Badge },
    setup() {
      return { args };
    },
    template: '<Badge v-bind="args" variant="destructive">Destructive</Badge>',
  }),
};

export const Outline: Story = {
  render: args => ({
    components: { Badge },
    setup() {
      return { args };
    },
    template: '<Badge v-bind="args" variant="outline">Outline</Badge>',
  }),
};

export const AllVariants: Story = {
  render: args => ({
    components: { Badge },
    setup() {
      return { args };
    },
    template: `
      <div class="flex flex-wrap gap-2">
        <Badge v-bind="args" variant="default">Default</Badge>
        <Badge v-bind="args" variant="secondary">Secondary</Badge>
        <Badge v-bind="args" variant="destructive">Destructive</Badge>
        <Badge v-bind="args" variant="outline">Outline</Badge>
      </div>
    `,
  }),
};

export const WithIcons: Story = {
  render: args => ({
    components: { Badge, CheckCircle, XCircle, Clock, AlertTriangle },
    setup() {
      return { args, CheckCircle, XCircle, Clock, AlertTriangle };
    },
    template: `
      <div class="flex flex-wrap gap-2">
        <Badge v-bind="args" variant="default" class="text-white">
          <CheckCircle />
          Completed
        </Badge>
        <Badge v-bind="args" variant="destructive">
          <XCircle />
          Failed
        </Badge>
        <Badge v-bind="args" variant="secondary">
          <Clock />
          Pending
        </Badge>
        <Badge v-bind="args" variant="outline">
          <AlertTriangle />
          Warning
        </Badge>
      </div>
    `,
  }),
};

export const StatusBadges: Story = {
  render: args => ({
    components: { Badge, CheckCircle, XCircle, Clock, AlertTriangle },
    setup() {
      return { args, CheckCircle, XCircle, Clock, AlertTriangle };
    },
    template: `
      <div class="space-y-4">
        <div>
          <h3 class="text-sm font-medium mb-2">Order Status</h3>
          <div class="flex flex-wrap gap-2">
            <Badge v-bind="args" variant="outline">
              <Clock />
              Processing
            </Badge>
            <Badge v-bind="args" variant="secondary">
              <Clock />
              Shipped
            </Badge>
            <Badge v-bind="args" variant="default" class="text-white">
              <CheckCircle />
              Delivered
            </Badge>
            <Badge v-bind="args" variant="destructive">
              <XCircle />
              Cancelled
            </Badge>
          </div>
        </div>
        <div>
          <h3 class="text-sm font-medium mb-2">User Roles</h3>
          <div class="flex flex-wrap gap-2">
            <Badge v-bind="args" variant="default">Admin</Badge>
            <Badge v-bind="args" variant="secondary">Editor</Badge>
            <Badge v-bind="args" variant="outline">Viewer</Badge>
          </div>
        </div>
      </div>
    `,
  }),
};

export const Interactive: Story = {
  render: args => ({
    components: { Badge },
    setup() {
      return { args };
    },
    template: `
      <div class="flex flex-wrap gap-2">
        <Badge v-bind="args" as="button" variant="default">
          Clickable
        </Badge>
        <Badge v-bind="args" as="a" href="#" variant="secondary">
          Link Badge
        </Badge>
        <Badge v-bind="args" as="button" variant="outline">
          Button Badge
        </Badge>
      </div>
    `,
  }),
};

export const WithCounts: Story = {
  render: args => ({
    components: { Badge, Star },
    setup() {
      return { args, Star };
    },
    template: `
      <div class="space-y-4">
        <div class="flex flex-wrap gap-2">
          <Badge v-bind="args" variant="destructive">99+</Badge>
          <Badge v-bind="args" variant="default">42</Badge>
          <Badge v-bind="args" variant="secondary">7</Badge>
        </div>
        <div class="flex flex-wrap gap-2">
          <Badge v-bind="args" variant="outline">
            <Star />
            4.8
          </Badge>
          <Badge v-bind="args" variant="secondary">New</Badge>
          <Badge v-bind="args" variant="default">Hot</Badge>
        </div>
      </div>
    `,
  }),
};

export const TagsExample: Story = {
  render: args => ({
    components: { Badge },
    setup() {
      const tags = ['React', 'Vue', 'TypeScript', 'Tailwind', 'Storybook'];
      return { args, tags };
    },
    template: `
      <div class="space-y-2">
        <div class="text-sm font-medium">Technologies:</div>
        <div class="flex flex-wrap gap-2">
          <Badge v-for="tag in tags" :key="tag" v-bind="args" variant="secondary">
            {{ tag }}
          </Badge>
        </div>
      </div>
    `,
  }),
};
