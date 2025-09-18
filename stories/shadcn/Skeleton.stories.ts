import type { Meta, StoryObj } from '@storybook/vue3';
import Skeleton from '@/ui/skeleton/Skeleton.vue';

const meta: Meta<typeof Skeleton> = {
  title: 'Shadcn/Skeleton',
  component: Skeleton,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A styled skeleton component for showing loading placeholders with animated pulse effect.',
      },
    },
  },
  argTypes: {
    class: {
      control: 'text',
      description: 'Additional CSS classes',
    },
  },
  args: {
    class: '',
  },
};

export default meta;
type Story = StoryObj<typeof Skeleton>;

export const Default: Story = {
  render: args => ({
    components: { Skeleton },
    setup() {
      return { args };
    },
    template: '<Skeleton v-bind="args" class="w-64 h-4" />',
  }),
};

export const DifferentSizes: Story = {
  render: args => ({
    components: { Skeleton },
    setup() {
      return { args };
    },
    template: `
      <div class="space-y-4">
        <div class="space-y-2">
          <div class="text-sm text-muted-foreground">Small</div>
          <Skeleton v-bind="args" class="w-32 h-3" />
        </div>
        <div class="space-y-2">
          <div class="text-sm text-muted-foreground">Medium</div>
          <Skeleton v-bind="args" class="w-48 h-4" />
        </div>
        <div class="space-y-2">
          <div class="text-sm text-muted-foreground">Large</div>
          <Skeleton v-bind="args" class="w-64 h-5" />
        </div>
        <div class="space-y-2">
          <div class="text-sm text-muted-foreground">Block</div>
          <Skeleton v-bind="args" class="w-80 h-32" />
        </div>
      </div>
    `,
  }),
};

export const CardSkeleton: Story = {
  render: args => ({
    components: { Skeleton },
    setup() {
      return { args };
    },
    template: `
      <div class="space-y-4 w-80">
        <div class="border rounded-lg p-4 space-y-4">
          <div class="flex items-center space-x-4">
            <Skeleton v-bind="args" class="h-10 w-10 rounded-full" />
            <div class="space-y-2 flex-1">
              <Skeleton v-bind="args" class="h-4 w-32" />
              <Skeleton v-bind="args" class="h-3 w-24" />
            </div>
          </div>
          <Skeleton v-bind="args" class="h-32 w-full rounded-md" />
          <div class="space-y-2">
            <Skeleton v-bind="args" class="h-4 w-full" />
            <Skeleton v-bind="args" class="h-4 w-3/4" />
            <Skeleton v-bind="args" class="h-4 w-1/2" />
          </div>
          <div class="flex space-x-2">
            <Skeleton v-bind="args" class="h-8 w-16" />
            <Skeleton v-bind="args" class="h-8 w-20" />
          </div>
        </div>
      </div>
    `,
  }),
};

export const ProfileSkeleton: Story = {
  render: args => ({
    components: { Skeleton },
    setup() {
      return { args };
    },
    template: `
      <div class="space-y-6 w-80">
        <!-- Header -->
        <div class="flex items-center space-x-4">
          <Skeleton v-bind="args" class="h-16 w-16 rounded-full" />
          <div class="space-y-2 flex-1">
            <Skeleton v-bind="args" class="h-5 w-40" />
            <Skeleton v-bind="args" class="h-4 w-32" />
            <Skeleton v-bind="args" class="h-3 w-28" />
          </div>
        </div>
        
        <!-- Stats -->
        <div class="grid grid-cols-3 gap-4">
          <div class="space-y-2 text-center">
            <Skeleton v-bind="args" class="h-8 w-12 mx-auto" />
            <Skeleton v-bind="args" class="h-3 w-16 mx-auto" />
          </div>
          <div class="space-y-2 text-center">
            <Skeleton v-bind="args" class="h-8 w-12 mx-auto" />
            <Skeleton v-bind="args" class="h-3 w-16 mx-auto" />
          </div>
          <div class="space-y-2 text-center">
            <Skeleton v-bind="args" class="h-8 w-12 mx-auto" />
            <Skeleton v-bind="args" class="h-3 w-16 mx-auto" />
          </div>
        </div>
        
        <!-- Bio -->
        <div class="space-y-2">
          <Skeleton v-bind="args" class="h-4 w-full" />
          <Skeleton v-bind="args" class="h-4 w-5/6" />
          <Skeleton v-bind="args" class="h-4 w-3/4" />
        </div>
        
        <!-- Action buttons -->
        <div class="flex space-x-2">
          <Skeleton v-bind="args" class="h-9 w-24" />
          <Skeleton v-bind="args" class="h-9 w-20" />
        </div>
      </div>
    `,
  }),
};

export const TableSkeleton: Story = {
  render: args => ({
    components: { Skeleton },
    setup() {
      return { args };
    },
    template: `
      <div class="space-y-4 w-full max-w-4xl">
        <!-- Table header -->
        <div class="grid grid-cols-5 gap-4 p-4">
          <Skeleton v-bind="args" class="h-4 w-20" />
          <Skeleton v-bind="args" class="h-4 w-24" />
          <Skeleton v-bind="args" class="h-4 w-16" />
          <Skeleton v-bind="args" class="h-4 w-20" />
          <Skeleton v-bind="args" class="h-4 w-14" />
        </div>
        
        <!-- Table rows -->
        <div v-for="i in 5" :key="i" class="grid grid-cols-5 gap-4 p-4 border-t">
          <div class="flex items-center space-x-2">
            <Skeleton v-bind="args" class="h-8 w-8 rounded-full" />
            <Skeleton v-bind="args" class="h-4 w-24" />
          </div>
          <Skeleton v-bind="args" class="h-4 w-32" />
          <Skeleton v-bind="args" class="h-5 w-16 rounded-full" />
          <Skeleton v-bind="args" class="h-4 w-20" />
          <div class="flex space-x-1">
            <Skeleton v-bind="args" class="h-6 w-6 rounded" />
            <Skeleton v-bind="args" class="h-6 w-6 rounded" />
            <Skeleton v-bind="args" class="h-6 w-6 rounded" />
          </div>
        </div>
      </div>
    `,
  }),
};

export const ArticleList: Story = {
  render: args => ({
    components: { Skeleton },
    setup() {
      return { args };
    },
    template: `
      <div class="space-y-6 w-full max-w-2xl">
        <div v-for="i in 3" :key="i" class="space-y-3 p-4 border rounded-lg">
          <!-- Article header -->
          <div class="flex items-center space-x-2">
            <Skeleton v-bind="args" class="h-6 w-6 rounded-full" />
            <Skeleton v-bind="args" class="h-3 w-24" />
            <span class="text-muted-foreground">•</span>
            <Skeleton v-bind="args" class="h-3 w-16" />
          </div>
          
          <!-- Article title -->
          <Skeleton v-bind="args" class="h-6 w-3/4" />
          
          <!-- Article excerpt -->
          <div class="space-y-2">
            <Skeleton v-bind="args" class="h-4 w-full" />
            <Skeleton v-bind="args" class="h-4 w-5/6" />
            <Skeleton v-bind="args" class="h-4 w-2/3" />
          </div>
          
          <!-- Tags and actions -->
          <div class="flex items-center justify-between">
            <div class="flex space-x-2">
              <Skeleton v-bind="args" class="h-5 w-12 rounded-full" />
              <Skeleton v-bind="args" class="h-5 w-16 rounded-full" />
              <Skeleton v-bind="args" class="h-5 w-10 rounded-full" />
            </div>
            <div class="flex space-x-2">
              <Skeleton v-bind="args" class="h-6 w-6" />
              <Skeleton v-bind="args" class="h-6 w-6" />
            </div>
          </div>
        </div>
      </div>
    `,
  }),
};

export const DashboardWidgets: Story = {
  render: args => ({
    components: { Skeleton },
    setup() {
      return { args };
    },
    template: `
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <!-- Stat cards -->
        <div v-for="i in 4" :key="i" class="p-6 border rounded-lg space-y-2">
          <div class="flex items-center justify-between">
            <Skeleton v-bind="args" class="h-4 w-24" />
            <Skeleton v-bind="args" class="h-4 w-4" />
          </div>
          <Skeleton v-bind="args" class="h-8 w-20" />
          <Skeleton v-bind="args" class="h-3 w-32" />
        </div>
        
        <!-- Chart widget -->
        <div class="md:col-span-2 lg:col-span-4 p-6 border rounded-lg space-y-4">
          <div class="flex items-center justify-between">
            <Skeleton v-bind="args" class="h-6 w-32" />
            <div class="flex space-x-2">
              <Skeleton v-bind="args" class="h-8 w-16" />
              <Skeleton v-bind="args" class="h-8 w-20" />
            </div>
          </div>
          <Skeleton v-bind="args" class="h-64 w-full" />
        </div>
      </div>
    `,
  }),
};

export const CommentThread: Story = {
  render: args => ({
    components: { Skeleton },
    setup() {
      return { args };
    },
    template: `
      <div class="space-y-6 w-full max-w-2xl">
        <div v-for="i in 3" :key="i" class="space-y-3">
          <!-- Comment -->
          <div class="flex space-x-3">
            <Skeleton v-bind="args" class="h-8 w-8 rounded-full" />
            <div class="flex-1 space-y-2">
              <div class="flex items-center space-x-2">
                <Skeleton v-bind="args" class="h-4 w-24" />
                <Skeleton v-bind="args" class="h-3 w-16" />
              </div>
              <div class="space-y-1">
                <Skeleton v-bind="args" class="h-4 w-full" />
                <Skeleton v-bind="args" class="h-4 w-3/4" />
              </div>
              <div class="flex space-x-4">
                <Skeleton v-bind="args" class="h-3 w-8" />
                <Skeleton v-bind="args" class="h-3 w-12" />
                <Skeleton v-bind="args" class="h-3 w-10" />
              </div>
            </div>
          </div>
          
          <!-- Reply -->
          <div class="flex space-x-3 ml-11">
            <Skeleton v-bind="args" class="h-6 w-6 rounded-full" />
            <div class="flex-1 space-y-2">
              <div class="flex items-center space-x-2">
                <Skeleton v-bind="args" class="h-3 w-20" />
                <Skeleton v-bind="args" class="h-3 w-12" />
              </div>
              <Skeleton v-bind="args" class="h-3 w-2/3" />
            </div>
          </div>
        </div>
      </div>
    `,
  }),
};
