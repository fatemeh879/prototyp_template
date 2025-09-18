import type { Meta, StoryObj } from '@storybook/vue3';
import Separator from '@/ui/separator/Separator.vue';

const meta: Meta<typeof Separator> = {
  title: 'Shadcn/Separator',
  component: Separator,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A styled separator component for dividing content horizontally or vertically.',
      },
    },
  },
  argTypes: {
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
      description: 'The orientation of the separator',
    },
    decorative: {
      control: 'boolean',
      description: 'Whether the separator is decorative',
    },
  },
  args: {
    orientation: 'horizontal',
    decorative: true,
  },
};

export default meta;
type Story = StoryObj<typeof Separator>;

export const Horizontal: Story = {
  render: args => ({
    components: { Separator },
    setup() {
      return { args };
    },
    template: `
      <div class="w-64">
        <div class="space-y-1">
          <h4 class="text-sm font-medium leading-none">Radix Primitives</h4>
          <p class="text-sm text-muted-foreground">
            An open-source UI component library.
          </p>
        </div>
        <Separator v-bind="args" class="my-4" />
        <div class="flex h-5 items-center space-x-4 text-sm">
          <div>Blog</div>
          <Separator orientation="vertical" />
          <div>Docs</div>
          <Separator orientation="vertical" />
          <div>Source</div>
        </div>
      </div>
    `,
  }),
};

export const Vertical: Story = {
  render: args => ({
    components: { Separator },
    setup() {
      return { args };
    },
    template: `
      <div class="flex h-5 items-center space-x-4 text-sm">
        <div>Blog</div>
        <Separator v-bind="args" orientation="vertical" />
        <div>Docs</div>
        <Separator v-bind="args" orientation="vertical" />
        <div>Source</div>
      </div>
    `,
  }),
};

export const InCard: Story = {
  render: args => ({
    components: { Separator },
    setup() {
      return { args };
    },
    template: `
      <div class="rounded-lg border p-4 w-80">
        <div class="space-y-1">
          <h3 class="font-semibold">Account Settings</h3>
          <p class="text-sm text-muted-foreground">
            Manage your account preferences
          </p>
        </div>
        <Separator v-bind="args" class="my-4" />
        <div class="space-y-2">
          <div class="text-sm">Profile</div>
          <div class="text-sm">Security</div>
          <div class="text-sm">Notifications</div>
        </div>
        <Separator v-bind="args" class="my-4" />
        <div class="text-sm text-muted-foreground">
          Last updated: 2 hours ago
        </div>
      </div>
    `,
  }),
};

export const SectionDividers: Story = {
  render: args => ({
    components: { Separator },
    setup() {
      return { args };
    },
    template: `
      <div class="max-w-md space-y-6">
        <section>
          <h2 class="text-lg font-semibold mb-2">Personal Information</h2>
          <div class="space-y-2 text-sm">
            <div>Name: John Doe</div>
            <div>Email: john@example.com</div>
            <div>Phone: +1 234 567 8900</div>
          </div>
        </section>
        
        <Separator v-bind="args" />
        
        <section>
          <h2 class="text-lg font-semibold mb-2">Preferences</h2>
          <div class="space-y-2 text-sm">
            <div>Theme: Dark</div>
            <div>Language: English</div>
            <div>Timezone: EST</div>
          </div>
        </section>
        
        <Separator v-bind="args" />
        
        <section>
          <h2 class="text-lg font-semibold mb-2">Subscription</h2>
          <div class="space-y-2 text-sm">
            <div>Plan: Pro</div>
            <div>Status: Active</div>
            <div>Renewal: Jan 15, 2024</div>
          </div>
        </section>
      </div>
    `,
  }),
};

export const NavigationMenu: Story = {
  render: args => ({
    components: { Separator },
    setup() {
      return { args };
    },
    template: `
      <nav class="flex h-10 items-center space-x-4 text-sm">
        <a href="#" class="font-medium">Home</a>
        <Separator v-bind="args" orientation="vertical" />
        <a href="#" class="font-medium">Products</a>
        <Separator v-bind="args" orientation="vertical" />
        <a href="#" class="font-medium">About</a>
        <Separator v-bind="args" orientation="vertical" />
        <a href="#" class="font-medium">Contact</a>
      </nav>
    `,
  }),
};

export const Breadcrumbs: Story = {
  render: args => ({
    components: { Separator },
    setup() {
      return { args };
    },
    template: `
      <nav class="flex items-center space-x-2 text-sm text-muted-foreground">
        <a href="#" class="hover:text-foreground">Home</a>
        <span>/</span>
        <a href="#" class="hover:text-foreground">Products</a>
        <span>/</span>
        <a href="#" class="hover:text-foreground">Laptops</a>
        <span>/</span>
        <span class="text-foreground">MacBook Pro</span>
      </nav>
    `,
  }),
};

export const SidebarWithSeparators: Story = {
  render: args => ({
    components: { Separator },
    setup() {
      return { args };
    },
    template: `
      <div class="w-64 p-4 border rounded-lg">
        <div class="space-y-1">
          <h3 class="font-medium">Navigation</h3>
        </div>
        <Separator v-bind="args" class="my-4" />
        <nav class="space-y-2">
          <a href="#" class="block text-sm hover:text-foreground">Dashboard</a>
          <a href="#" class="block text-sm hover:text-foreground">Projects</a>
          <a href="#" class="block text-sm hover:text-foreground">Tasks</a>
        </nav>
        <Separator v-bind="args" class="my-4" />
        <div class="space-y-2">
          <a href="#" class="block text-sm text-muted-foreground hover:text-foreground">Settings</a>
          <a href="#" class="block text-sm text-muted-foreground hover:text-foreground">Help</a>
          <a href="#" class="block text-sm text-muted-foreground hover:text-foreground">Logout</a>
        </div>
      </div>
    `,
  }),
};

export const CustomSpacing: Story = {
  render: args => ({
    components: { Separator },
    setup() {
      return { args };
    },
    template: `
      <div class="space-y-8 max-w-md">
        <div>
          <h3 class="font-medium">Tight Spacing</h3>
          <Separator v-bind="args" class="my-2" />
          <p class="text-sm text-muted-foreground">Content follows immediately</p>
        </div>
        
        <div>
          <h3 class="font-medium">Normal Spacing</h3>
          <Separator v-bind="args" class="my-4" />
          <p class="text-sm text-muted-foreground">Standard spacing between elements</p>
        </div>
        
        <div>
          <h3 class="font-medium">Loose Spacing</h3>
          <Separator v-bind="args" class="my-8" />
          <p class="text-sm text-muted-foreground">Extra space for better separation</p>
        </div>
      </div>
    `,
  }),
};
