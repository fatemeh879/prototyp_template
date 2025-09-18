import type { Meta, StoryObj } from '@storybook/vue3';
import { AlertCircle, CheckCircle, Info, AlertTriangle } from 'lucide-vue-next';
import Alert from '@/ui/alert/Alert.vue';
import AlertDescription from '@/ui/alert/AlertDescription.vue';
import AlertTitle from '@/ui/alert/AlertTitle.vue';

const meta: Meta<typeof Alert> = {
  title: 'Shadcn/Alert',
  component: Alert,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A styled alert component for displaying important messages with different severity levels.',
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'destructive'],
      description: 'The visual style variant',
    },
  },
  args: {
    variant: 'default',
  },
};

export default meta;
type Story = StoryObj<typeof Alert>;

export const Default: Story = {
  render: args => ({
    components: { Alert, AlertDescription, AlertTitle, Info },
    setup() {
      return { args, Info };
    },
    template: `
      <Alert v-bind="args" class="max-w-md">
        <Info />
        <AlertTitle>Heads up!</AlertTitle>
        <AlertDescription>
          You can add components to your app using the cli.
        </AlertDescription>
      </Alert>
    `,
  }),
};

export const Destructive: Story = {
  render: args => ({
    components: { Alert, AlertDescription, AlertTitle, AlertCircle },
    setup() {
      return { args, AlertCircle };
    },
    template: `
      <Alert v-bind="args" variant="destructive" class="max-w-md">
        <AlertCircle />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>
          Your session has expired. Please log in again.
        </AlertDescription>
      </Alert>
    `,
  }),
};

export const WithoutIcon: Story = {
  render: args => ({
    components: { Alert, AlertDescription, AlertTitle },
    setup() {
      return { args };
    },
    template: `
      <Alert v-bind="args" class="max-w-md">
        <AlertTitle>Important Update</AlertTitle>
        <AlertDescription>
          We've made some improvements to our service. Please review the changes.
        </AlertDescription>
      </Alert>
    `,
  }),
};

export const OnlyDescription: Story = {
  render: args => ({
    components: { Alert, AlertDescription, Info },
    setup() {
      return { args, Info };
    },
    template: `
      <Alert v-bind="args" class="max-w-md">
        <Info />
        <AlertDescription>
          This is a simple alert with just a description and an icon.
        </AlertDescription>
      </Alert>
    `,
  }),
};

export const OnlyTitle: Story = {
  render: args => ({
    components: { Alert, AlertTitle, CheckCircle },
    setup() {
      return { args, CheckCircle };
    },
    template: `
      <Alert v-bind="args" class="max-w-md">
        <CheckCircle />
        <AlertTitle>Success! Your changes have been saved.</AlertTitle>
      </Alert>
    `,
  }),
};

export const DifferentMessages: Story = {
  render: args => ({
    components: {
      Alert,
      AlertDescription,
      AlertTitle,
      CheckCircle,
      Info,
      AlertTriangle,
      AlertCircle,
    },
    setup() {
      return { args, CheckCircle, Info, AlertTriangle, AlertCircle };
    },
    template: `
      <div class="space-y-4 max-w-md">
        <Alert v-bind="args">
          <CheckCircle />
          <AlertTitle>Success</AlertTitle>
          <AlertDescription>
            Your profile has been updated successfully.
          </AlertDescription>
        </Alert>
        
        <Alert v-bind="args">
          <Info />
          <AlertTitle>Information</AlertTitle>
          <AlertDescription>
            New features are available in the latest version.
          </AlertDescription>
        </Alert>
        
        <Alert v-bind="args">
          <AlertTriangle />
          <AlertTitle>Warning</AlertTitle>
          <AlertDescription>
            Your account will expire in 3 days. Please renew your subscription.
          </AlertDescription>
        </Alert>
        
        <Alert v-bind="args" variant="destructive">
          <AlertCircle />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>
            Failed to save changes. Please try again.
          </AlertDescription>
        </Alert>
      </div>
    `,
  }),
};

export const LongContent: Story = {
  render: args => ({
    components: { Alert, AlertDescription, AlertTitle, Info },
    setup() {
      return { args, Info };
    },
    template: `
      <Alert v-bind="args" class="max-w-lg">
        <Info />
        <AlertTitle>Privacy Policy Update</AlertTitle>
        <AlertDescription>
          We've updated our privacy policy to better protect your data and comply with new regulations. 
          The changes include improved data handling procedures, enhanced security measures, and clearer 
          explanations of how we use your information. Please review the updated policy at your convenience. 
          Your continued use of our service indicates acceptance of these changes.
        </AlertDescription>
      </Alert>
    `,
  }),
};

export const SystemMessages: Story = {
  render: args => ({
    components: { Alert, AlertDescription, AlertTitle, CheckCircle, AlertTriangle, AlertCircle },
    setup() {
      return { args, CheckCircle, AlertTriangle, AlertCircle };
    },
    template: `
      <div class="space-y-4 max-w-md">
        <Alert v-bind="args">
          <CheckCircle />
          <AlertTitle>System Maintenance Complete</AlertTitle>
          <AlertDescription>
            All systems are now operational. Thank you for your patience.
          </AlertDescription>
        </Alert>
        
        <Alert v-bind="args">
          <AlertTriangle />
          <AlertTitle>Scheduled Maintenance</AlertTitle>
          <AlertDescription>
            System maintenance is scheduled for tomorrow from 2:00 AM to 4:00 AM UTC.
          </AlertDescription>
        </Alert>
        
        <Alert v-bind="args" variant="destructive">
          <AlertCircle />
          <AlertTitle>Service Outage</AlertTitle>
          <AlertDescription>
            We're experiencing issues with our payment system. Our team is working on a fix.
          </AlertDescription>
        </Alert>
      </div>
    `,
  }),
};
