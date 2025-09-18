import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';
import DetailPage from '@/components/templates/DetailPage.vue';

const meta: Meta<typeof DetailPage> = {
  title: 'Templates/DetailPage',
  component: DetailPage,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'A comprehensive detail page component with header, stats, main content area, and sidebar fields.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      description: 'Page title',
      control: { type: 'text' },
    },
    description: {
      description: 'Page description',
      control: { type: 'text' },
    },
    showStats: {
      description: 'Whether to show the stats section',
      control: { type: 'boolean' },
    },
    readonly: {
      description: 'Whether the form is read-only',
      control: { type: 'boolean' },
    },
    hasUnsavedChanges: {
      description: 'Whether there are unsaved changes',
      control: { type: 'boolean' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof DetailPage>;

const sampleBreadcrumbs = [
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Products', to: '/products' },
  { label: 'Product Details', isCurrentPage: true },
];

const sampleStats = [
  { label: 'Created', value: '2024-01-20', color: 'text-blue-600' },
  { label: 'Status', value: 'Active', color: 'text-green-600' },
  { label: 'Updated', value: '2024-01-21', color: 'text-orange-600' },
];

const sampleData = {
  name: 'Acme Product Pro',
  description: 'A fantastic product that demonstrates all the features of the DetailPage component',
  category: 'electronics',
  price: 1299,
  status: 'active',
  manufacturer: 'Acme Corporation',
  model: 'AP-2024',
  serialNumber: 'AP240120001',
  purchaseDate: '2024-01-15',
  warrantyExpires: '2026-01-15',
  location: 'Warehouse A, Shelf 12',
  notes:
    'This product is a demonstration of the DetailPage component and shows how data is presented in a structured way.',
};

const mainFields = [
  { key: 'name', label: 'Product Name', type: 'text' },
  { key: 'description', label: 'Description', type: 'textarea' },
  {
    key: 'category',
    label: 'Category',
    type: 'select',
    options: [
      { value: 'electronics', label: 'Electronics' },
      { value: 'clothing', label: 'Clothing' },
      { value: 'books', label: 'Books' },
    ],
  },
  { key: 'price', label: 'Price (SEK)', type: 'number' },
  { key: 'manufacturer', label: 'Manufacturer', type: 'text' },
  { key: 'model', label: 'Model', type: 'text' },
];

const sidebarFields = [
  {
    key: 'status',
    label: 'Status',
    type: 'select',
    options: [
      { value: 'active', label: 'Active' },
      { value: 'inactive', label: 'Inactive' },
      { value: 'discontinued', label: 'Discontinued' },
    ],
  },
  { key: 'serialNumber', label: 'Serial Number', type: 'text' },
  { key: 'purchaseDate', label: 'Purchase Date', type: 'date' },
  { key: 'warrantyExpires', label: 'Warranty Expires', type: 'date' },
  { key: 'location', label: 'Location', type: 'text' },
  { key: 'notes', label: 'Notes', type: 'textarea' },
];

export const Default: Story = {
  args: {
    title: 'Product Details',
    description: 'View and edit product information',
    breadcrumbs: sampleBreadcrumbs,
    showStats: true,
    stats: sampleStats,
    data: sampleData,
    mainFields,
    sidebarFields,
    readonly: false,
    hasUnsavedChanges: false,
  },
  render: args => ({
    components: { DetailPage },
    setup() {
      const data = ref({ ...args.data });
      const hasUnsavedChanges = ref(args.hasUnsavedChanges);

      const handleFieldChange = (key: string, value: any) => {
        data.value[key] = value;
        hasUnsavedChanges.value = true;
        console.log(`Field ${key} changed to:`, value);
      };

      const handleSave = () => {
        hasUnsavedChanges.value = false;
        console.log('Saving data:', data.value);
      };

      const handleBack = () => {
        console.log('Back clicked');
      };

      const handleDiscardChanges = () => {
        data.value = { ...args.data };
        hasUnsavedChanges.value = false;
        console.log('Changes discarded');
      };

      return {
        args: { ...args, data: data.value, hasUnsavedChanges: hasUnsavedChanges.value },
        handleFieldChange,
        handleSave,
        handleBack,
        handleDiscardChanges,
      };
    },
    template: `
      <DetailPage 
        :title="args.title"
        :description="args.description"
        :breadcrumbs="args.breadcrumbs"
        :showStats="args.showStats"
        :stats="args.stats"
        :data="args.data"
        :mainFields="args.mainFields"
        :sidebarFields="args.sidebarFields"
        :readonly="args.readonly"
        :hasUnsavedChanges="args.hasUnsavedChanges"
        @field-change="handleFieldChange"
        @save="handleSave"
        @back="handleBack"
        @discard-changes="handleDiscardChanges"
      />
    `,
  }),
};

export const ReadOnly: Story = {
  args: {
    ...Default.args,
    title: 'Product Details (Read Only)',
    readonly: true,
    hasUnsavedChanges: false,
  },
  render: args => ({
    components: { DetailPage },
    setup() {
      const handleBack = () => {
        console.log('Back clicked');
      };

      return { args, handleBack };
    },
    template: `
      <DetailPage 
        :title="args.title"
        :description="args.description"
        :breadcrumbs="args.breadcrumbs"
        :showStats="args.showStats"
        :stats="args.stats"
        :data="args.data"
        :mainFields="args.mainFields"
        :sidebarFields="args.sidebarFields"
        :readonly="args.readonly"
        :hasUnsavedChanges="args.hasUnsavedChanges"
        @back="handleBack"
      />
    `,
  }),
};

export const WithUnsavedChanges: Story = {
  args: {
    ...Default.args,
    hasUnsavedChanges: true,
  },
  render: Default.render,
};

export const WithoutStats: Story = {
  args: {
    ...Default.args,
    showStats: false,
    stats: [],
  },
  render: Default.render,
};

export const MinimalFields: Story = {
  args: {
    ...Default.args,
    title: 'Simple Product',
    mainFields: [
      { key: 'name', label: 'Name', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'price', label: 'Price', type: 'number' },
    ],
    sidebarFields: [
      { key: 'status', label: 'Status', type: 'text' },
      { key: 'notes', label: 'Notes', type: 'textarea' },
    ],
    data: {
      name: 'Simple Product',
      description: 'A basic product with minimal fields',
      price: 99,
      status: 'active',
      notes: 'Simple notes',
    },
  },
  render: Default.render,
};
