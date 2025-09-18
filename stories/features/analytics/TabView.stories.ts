import type { Meta, StoryObj } from '@storybook/vue3';
import TabView from '@/components/features/dashboard/TabView.vue';

const meta: Meta<typeof TabView> = {
  title: 'Features/Analytics/TabView',
  component: TabView,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A vertical tab navigation component with badge counts for displaying categorized content.',
      },
    },
  },
  argTypes: {
    tabs: {
      control: 'object',
      description: 'Array of tab data objects',
    },
    title: {
      control: 'text',
      description: 'Optional title for the tab view',
    },
  },
  args: {
    title: 'View',
    tabs: [
      { value: 'outline', label: 'Outline', count: 0 },
      { value: 'pastPerformance', label: 'Past Performance', count: 3 },
      { value: 'keyPersonnel', label: 'Key Personnel', count: 2 },
      { value: 'focusDocuments', label: 'Focus Documents', count: 4 },
    ],
  },
};

export default meta;
type Story = StoryObj<typeof TabView>;

export const Default: Story = {};

export const WithoutCounts: Story = {
  args: {
    title: 'Navigation',
    tabs: [
      { value: 'overview', label: 'Overview', count: 0 },
      { value: 'settings', label: 'Settings', count: 0 },
      { value: 'reports', label: 'Reports', count: 0 },
      { value: 'help', label: 'Help', count: 0 },
    ],
  },
};

export const HighCounts: Story = {
  args: {
    title: 'Categories',
    tabs: [
      { value: 'active', label: 'Active Items', count: 142 },
      { value: 'pending', label: 'Pending Review', count: 23 },
      { value: 'completed', label: 'Completed', count: 1567 },
      { value: 'archived', label: 'Archived', count: 89 },
    ],
  },
};

export const LongLabels: Story = {
  args: {
    title: 'Content Types',
    tabs: [
      { value: 'documents', label: 'Technical Documentation', count: 15 },
      { value: 'specifications', label: 'Requirements Specifications', count: 8 },
      { value: 'assessments', label: 'Risk & Impact Assessments', count: 12 },
      { value: 'plans', label: 'Implementation Plans', count: 6 },
    ],
  },
};
