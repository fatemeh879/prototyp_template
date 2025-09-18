import type { Meta, StoryObj } from '@storybook/vue3';
import BookmarkManagerWidget from '@/components/features/dashboard/BookmarkManagerWidget.vue';

const meta: Meta<typeof BookmarkManagerWidget> = {
  title: 'Features/Analytics/BookmarkManagerWidget',
  component: BookmarkManagerWidget,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A bookmark manager widget for organizing and accessing frequently used links with search and category filtering.',
      },
    },
  },
  argTypes: {
    title: {
      control: 'text',
      description: 'Widget title',
    },
    maxItems: {
      control: 'number',
      description: 'Maximum number of bookmarks to display',
    },
    showSearch: {
      control: 'boolean',
      description: 'Whether to show search functionality',
    },
    showCategories: {
      control: 'boolean',
      description: 'Whether to show category filtering',
    },
  },
  args: {
    title: 'Quick Bookmarks',
    maxItems: 8,
    showSearch: true,
    showCategories: true,
  },
};

export default meta;
type Story = StoryObj<typeof BookmarkManagerWidget>;

export const Default: Story = {};

export const Minimal: Story = {
  args: {
    title: 'Quick Links',
    maxItems: 4,
    showSearch: false,
    showCategories: false,
  },
};

export const WithoutSearch: Story = {
  args: {
    title: 'Team Resources',
    maxItems: 6,
    showSearch: false,
    showCategories: true,
  },
};

export const WithoutCategories: Story = {
  args: {
    title: 'My Bookmarks',
    maxItems: 10,
    showSearch: true,
    showCategories: false,
  },
};

export const Compact: Story = {
  args: {
    title: 'Top Links',
    maxItems: 5,
    showSearch: true,
    showCategories: true,
  },
};
