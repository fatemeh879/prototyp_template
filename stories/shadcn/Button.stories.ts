import type { Meta, StoryObj } from '@storybook/vue3';
import Button from '@/ui/button/Button.vue';
import {
  ArrowRight,
  Download,
  Edit,
  Heart,
  Plus,
  Save,
  Settings,
  Star,
  Trash2,
} from 'lucide-vue-next';

const meta: Meta<typeof Button> = {
  title: 'Shadcn/Button',
  component: Button,
  parameters: {
    docs: {
      description: {
        component:
          'A versatile button component with multiple variants, sizes, and support for icons. Built with accessibility and modern design principles.',
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'ghost', 'default', 'destructive', 'outline'],
      description: 'Button visual variant',
    },
    size: {
      control: { type: 'select' },
      options: ['default', 'sm', 'lg', 'icon'],
      description: 'Button size',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Whether the button is disabled',
    },
    as: {
      control: { type: 'text' },
      description: 'HTML element or Vue component to render as',
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: {
    variant: 'default',
    size: 'default',
  },
  render: args => ({
    components: { Button },
    setup() {
      return { args };
    },
    template: '<Button v-bind="args">Click me</Button>',
  }),
};

export const Variants: Story = {
  render: () => ({
    components: { Button },
    template: `
      <div class="flex flex-wrap gap-4">
        <Button variant="default">Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="link">Link</Button>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'All available button variants displayed side by side.',
      },
    },
  },
};

export const Sizes: Story = {
  render: () => ({
    components: { Button },
    template: `
      <div class="flex items-center gap-4">
        <Button size="sm">Small</Button>
        <Button size="default">Default</Button>
        <Button size="lg">Large</Button>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Different button sizes from small to large.',
      },
    },
  },
};

export const WithIcons: Story = {
  render: () => ({
    components: { Button, Download, Plus, Edit, ArrowRight, Heart, Settings },
    template: `
      <div class="space-y-4">
        <div class="flex flex-wrap gap-4">
          <Button variant="default">
            <Download class="h-4 w-4" />
            Download
          </Button>
          <Button variant="secondary">
            <Plus class="h-4 w-4" />
            Add Item
          </Button>
          <Button variant="outline">
            <Edit class="h-4 w-4" />
            Edit
          </Button>
          <Button variant="default">
            Continue
            <ArrowRight class="h-4 w-4" />
          </Button>
        </div>
        <div class="flex items-center gap-4">
          <Button size="icon" variant="default" aria-label="Like">
            <Heart class="h-4 w-4" />
          </Button>
          <Button size="icon" variant="outline" aria-label="Settings">
            <Settings class="h-4 w-4" />
          </Button>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Buttons with icons placed before or after text, and icon-only buttons.',
      },
    },
  },
};

export const States: Story = {
  render: () => ({
    components: { Button, Save },
    template: `
      <div class="space-y-4">
        <div class="flex flex-wrap gap-4">
          <Button variant="default" disabled>Disabled</Button>
          <Button variant="secondary" disabled>Disabled</Button>
          <Button variant="outline" disabled>Disabled</Button>
          <Button variant="destructive" disabled>Disabled</Button>
        </div>
        <div class="flex gap-4">
          <Button variant="default" disabled>
            <div class="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
            Loading...
          </Button>
          <Button variant="secondary" disabled>
            <div class="animate-spin rounded-full h-4 w-4 border-2 border-gray-600 border-t-transparent"></div>
            Processing
          </Button>
          <Button size="icon" variant="outline" disabled aria-label="Loading">
            <div class="animate-spin rounded-full h-4 w-4 border-2 border-gray-600 border-t-transparent"></div>
          </Button>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Button states including disabled and loading states.',
      },
    },
  },
};

export const CommonPatterns: Story = {
  render: () => ({
    components: { Button, Plus, Save, Edit, Trash2 },
    template: `
      <div class="space-y-6">
        <div>
          <h4 class="text-sm font-medium mb-3">Form Actions</h4>
          <div class="flex gap-3">
            <Button variant="default">
              <Save class="h-4 w-4" />
              Save Changes
            </Button>
            <Button variant="outline">Cancel</Button>
          </div>
        </div>
        <div>
          <h4 class="text-sm font-medium mb-3">CRUD Operations</h4>
          <div class="flex gap-3">
            <Button variant="default">
              <Plus class="h-4 w-4" />
              Create New
            </Button>
            <Button variant="secondary">
              <Edit class="h-4 w-4" />
              Edit
            </Button>
            <Button variant="destructive">
              <Trash2 class="h-4 w-4" />
              Delete
            </Button>
          </div>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Common real-world usage patterns for buttons in typical applications.',
      },
    },
  },
};
