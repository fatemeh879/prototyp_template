# Storybook Stories

This directory contains Storybook stories for the UI components in this project.

## Getting Started

To run Storybook:

```bash
yarn storybook
```

This will start the Storybook development server at http://localhost:6006

## Creating New Stories

Stories should be created alongside components or in this `/src/stories`
directory. Follow these naming conventions:

- `ComponentName.stories.ts` - For TypeScript stories
- `ComponentName.stories.vue` - For Vue stories (if needed)

### Story Template

```typescript
import type { Meta, StoryObj } from '@storybook/vue3';
import YourComponent from '@/components/path/YourComponent.vue';

const meta: Meta<typeof YourComponent> = {
  title: 'Category/YourComponent',
  component: YourComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Description of your component',
      },
    },
  },
  argTypes: {
    prop: {
      control: 'text',
      description: 'Description of the prop',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    prop: 'value',
  },
};
```

## Available Stories

### UI Components

- **Button** - All button variants, sizes, and states
- **LoadingSpinner** - Loading indicators with different sizes and variants
- **Toast** - Notification toasts with different types and actions

## Integration Features

- **Tailwind CSS** - Full Tailwind CSS support with project-specific themes
- **Vue 3** - Composition API and `<script setup>` support
- **TypeScript** - Full TypeScript integration
- **Hot Module Reloading** - Real-time updates during development
- **Controls** - Interactive controls for component props
- **Actions** - Event logging for component interactions
- **Docs** - Auto-generated documentation

## Project Structure

Stories can be placed in two locations:

1. `src/stories/` - Centralized stories directory
2. `src/components/` - Co-located with components (e.g., `Button.stories.ts`
   next to `Button.vue`)

The Storybook configuration will automatically discover stories in both
locations using the pattern: `src/**/*.stories.@(js|jsx|ts|tsx|vue)`
