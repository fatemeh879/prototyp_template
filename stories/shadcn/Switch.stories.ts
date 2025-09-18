import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';
import Switch from '@/ui/switch/Switch.vue';
import Label from '@/ui/label/Label.vue';

const meta: Meta<typeof Switch> = {
  title: 'Shadcn/Switch',
  component: Switch,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A styled switch component for toggle input with on/off states.',
      },
    },
  },
  argTypes: {
    checked: {
      control: 'boolean',
      description: 'The checked state of the switch',
    },
    defaultChecked: {
      control: 'boolean',
      description: 'Default checked state',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the switch is disabled',
    },
  },
  args: {
    checked: false,
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof Switch>;

export const Default: Story = {
  render: args => ({
    components: { Switch },
    setup() {
      const checked = ref(args.checked);
      return { args, checked };
    },
    template: '<Switch v-model:checked="checked" v-bind="args" />',
  }),
};

export const WithLabel: Story = {
  render: args => ({
    components: { Switch, Label },
    setup() {
      const checked = ref(args.checked);
      return { args, checked };
    },
    template: `
      <div class="flex items-center space-x-2">
        <Switch id="notifications" v-model:checked="checked" v-bind="args" />
        <Label for="notifications" class="text-sm font-medium">
          Enable notifications
        </Label>
      </div>
    `,
  }),
};

export const Checked: Story = {
  render: args => ({
    components: { Switch, Label },
    setup() {
      const checked = ref(true);
      return { args, checked };
    },
    template: `
      <div class="flex items-center space-x-2">
        <Switch id="on" v-model:checked="checked" v-bind="args" />
        <Label for="on" class="text-sm font-medium">
          This is on
        </Label>
      </div>
    `,
  }),
};

export const Disabled: Story = {
  render: args => ({
    components: { Switch, Label },
    setup() {
      const checked = ref(false);
      return { args, checked };
    },
    template: `
      <div class="flex items-center space-x-2">
        <Switch id="disabled" v-model:checked="checked" v-bind="args" disabled />
        <Label for="disabled" class="text-sm font-medium">
          This is disabled
        </Label>
      </div>
    `,
  }),
};

export const DisabledChecked: Story = {
  render: args => ({
    components: { Switch, Label },
    setup() {
      const checked = ref(true);
      return { args, checked };
    },
    template: `
      <div class="flex items-center space-x-2">
        <Switch id="disabled-on" v-model:checked="checked" v-bind="args" disabled />
        <Label for="disabled-on" class="text-sm font-medium">
          This is disabled and on
        </Label>
      </div>
    `,
  }),
};

export const SettingsPanel: Story = {
  render: args => ({
    components: { Switch, Label },
    setup() {
      const settings = ref({
        notifications: true,
        marketing: false,
        security: true,
        updates: false,
      });
      return { args, settings };
    },
    template: `
      <div class="space-y-6 p-6 border rounded-lg max-w-md">
        <div>
          <h3 class="text-lg font-medium mb-4">Notification Settings</h3>
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <Label for="notifications" class="text-sm font-medium">Push Notifications</Label>
                <p class="text-xs text-muted-foreground">Receive push notifications</p>
              </div>
              <Switch id="notifications" v-model:checked="settings.notifications" v-bind="args" />
            </div>
            <div class="flex items-center justify-between">
              <div>
                <Label for="marketing" class="text-sm font-medium">Marketing Emails</Label>
                <p class="text-xs text-muted-foreground">Receive marketing emails</p>
              </div>
              <Switch id="marketing" v-model:checked="settings.marketing" v-bind="args" />
            </div>
            <div class="flex items-center justify-between">
              <div>
                <Label for="security" class="text-sm font-medium">Security Alerts</Label>
                <p class="text-xs text-muted-foreground">Get notified of security issues</p>
              </div>
              <Switch id="security" v-model:checked="settings.security" v-bind="args" />
            </div>
            <div class="flex items-center justify-between">
              <div>
                <Label for="updates" class="text-sm font-medium">Product Updates</Label>
                <p class="text-xs text-muted-foreground">News about product updates</p>
              </div>
              <Switch id="updates" v-model:checked="settings.updates" v-bind="args" />
            </div>
          </div>
        </div>
      </div>
    `,
  }),
};

export const WithDescription: Story = {
  render: args => ({
    components: { Switch, Label },
    setup() {
      const checked = ref(args.checked);
      return { args, checked };
    },
    template: `
      <div class="space-y-2">
        <div class="flex items-start space-x-2">
          <Switch id="dark-mode" v-model:checked="checked" v-bind="args" class="mt-1" />
          <div class="space-y-1">
            <Label for="dark-mode" class="text-sm font-medium">
              Dark Mode
            </Label>
            <p class="text-xs text-muted-foreground">
              Switch to a dark color theme.
            </p>
          </div>
        </div>
      </div>
    `,
  }),
};
