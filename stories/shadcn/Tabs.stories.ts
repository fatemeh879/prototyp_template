import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';
import { User, Settings, Bell, CreditCard, Lock, HelpCircle } from 'lucide-vue-next';
import Tabs from '@/ui/tabs/Tabs.vue';
import TabsList from '@/ui/tabs/TabsList.vue';
import TabsTrigger from '@/ui/tabs/TabsTrigger.vue';
import TabsContent from '@/ui/tabs/TabsContent.vue';
import Card from '@/ui/card/Card.vue';
import CardContent from '@/ui/card/CardContent.vue';
import CardHeader from '@/ui/card/CardHeader.vue';
import CardTitle from '@/ui/card/CardTitle.vue';
import Button from '@/ui/button/Button.vue';
import Label from '@/ui/label/Label.vue';
import Input from '@/ui/input/Input.vue';

const meta: Meta<typeof Tabs> = {
  title: 'Shadcn/Tabs',
  component: Tabs,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A styled tabs component for organizing content into separate panels.',
      },
    },
  },
  argTypes: {
    defaultValue: {
      control: 'text',
      description: 'The default active tab',
    },
    modelValue: {
      control: 'text',
      description: 'The controlled active tab value',
    },
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
      description: 'The orientation of the tabs',
    },
  },
  args: {
    defaultValue: 'tab1',
    orientation: 'horizontal',
  },
};

export default meta;
type Story = StoryObj<typeof Tabs>;

export const Default: Story = {
  render: args => ({
    components: { Tabs, TabsList, TabsTrigger, TabsContent },
    setup() {
      return { args };
    },
    template: `
      <Tabs v-bind="args" class="w-96">
        <TabsList>
          <TabsTrigger value="tab1">Tab One</TabsTrigger>
          <TabsTrigger value="tab2">Tab Two</TabsTrigger>
          <TabsTrigger value="tab3">Tab Three</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">
          <p>Content for Tab One. This is the first tab's content area.</p>
        </TabsContent>
        <TabsContent value="tab2">
          <p>Content for Tab Two. This is the second tab's content area.</p>
        </TabsContent>
        <TabsContent value="tab3">
          <p>Content for Tab Three. This is the third tab's content area.</p>
        </TabsContent>
      </Tabs>
    `,
  }),
};

export const WithCards: Story = {
  render: args => ({
    components: {
      Tabs,
      TabsList,
      TabsTrigger,
      TabsContent,
      Card,
      CardContent,
      CardHeader,
      CardTitle,
    },
    setup() {
      return { args };
    },
    template: `
      <Tabs v-bind="args" defaultValue="account" class="w-96">
        <TabsList class="grid w-full grid-cols-2">
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="password">Password</TabsTrigger>
        </TabsList>
        <TabsContent value="account">
          <Card>
            <CardHeader>
              <CardTitle>Account Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Manage your account settings and preferences here.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="password">
          <Card>
            <CardHeader>
              <CardTitle>Password Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Change your password and security settings.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    `,
  }),
};

export const AccountSettings: Story = {
  render: args => ({
    components: {
      Tabs,
      TabsList,
      TabsTrigger,
      TabsContent,
      Card,
      CardContent,
      CardHeader,
      CardTitle,
      Button,
      Label,
      Input,
      User,
      Settings,
      Bell,
      CreditCard,
      Lock,
    },
    setup() {
      const name = ref('John Doe');
      const email = ref('john@example.com');
      return { args, name, email, User, Settings, Bell, CreditCard, Lock };
    },
    template: `
      <Tabs v-bind="args" defaultValue="profile" class="w-full max-w-md">
        <TabsList class="grid w-full grid-cols-4">
          <TabsTrigger value="profile" class="flex items-center gap-2">
            <User class="size-4" />
            <span class="hidden sm:inline">Profile</span>
          </TabsTrigger>
          <TabsTrigger value="settings" class="flex items-center gap-2">
            <Settings class="size-4" />
            <span class="hidden sm:inline">Settings</span>
          </TabsTrigger>
          <TabsTrigger value="notifications" class="flex items-center gap-2">
            <Bell class="size-4" />
            <span class="hidden sm:inline">Alerts</span>
          </TabsTrigger>
          <TabsTrigger value="billing" class="flex items-center gap-2">
            <CreditCard class="size-4" />
            <span class="hidden sm:inline">Billing</span>
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
            </CardHeader>
            <CardContent class="space-y-4">
              <div class="space-y-2">
                <Label for="name">Full Name</Label>
                <Input id="name" v-model="name" />
              </div>
              <div class="space-y-2">
                <Label for="email">Email</Label>
                <Input id="email" v-model="email" />
              </div>
              <Button class="w-full">Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>General Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Configure your general application settings.</p>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Manage your notification settings and preferences.</p>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="billing">
          <Card>
            <CardHeader>
              <CardTitle>Billing Information</CardTitle>
            </CardHeader>
            <CardContent>
              <p>View and manage your billing information and subscriptions.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    `,
  }),
};

export const Dashboard: Story = {
  render: args => ({
    components: {
      Tabs,
      TabsList,
      TabsTrigger,
      TabsContent,
      Card,
      CardContent,
      CardHeader,
      CardTitle,
    },
    setup() {
      return { args };
    },
    template: `
      <Tabs v-bind="args" defaultValue="overview" class="w-full max-w-4xl">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle class="text-sm">Total Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <div class="text-2xl font-bold">$45,231.89</div>
                <div class="text-xs text-muted-foreground">+20.1% from last month</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle class="text-sm">Subscriptions</CardTitle>
              </CardHeader>
              <CardContent>
                <div class="text-2xl font-bold">+2,350</div>
                <div class="text-xs text-muted-foreground">+180.1% from last month</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle class="text-sm">Sales</CardTitle>
              </CardHeader>
              <CardContent>
                <div class="text-2xl font-bold">+12,234</div>
                <div class="text-xs text-muted-foreground">+19% from last month</div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="analytics">
          <Card>
            <CardHeader>
              <CardTitle>Analytics Dashboard</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Detailed analytics and insights about your business performance.</p>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="reports">
          <Card>
            <CardHeader>
              <CardTitle>Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Generate and download various reports about your data.</p>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Recent Notifications</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Stay up to date with the latest notifications and alerts.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    `,
  }),
};

export const Controlled: Story = {
  render: args => ({
    components: { Tabs, TabsList, TabsTrigger, TabsContent, Button },
    setup() {
      const activeTab = ref('tab1');
      const setActiveTab = (tab: string) => {
        activeTab.value = tab;
      };
      return { args, activeTab, setActiveTab };
    },
    template: `
      <div class="space-y-4">
        <div class="flex gap-2">
          <Button size="sm" variant="outline" @click="setActiveTab('tab1')">Go to Tab 1</Button>
          <Button size="sm" variant="outline" @click="setActiveTab('tab2')">Go to Tab 2</Button>
          <Button size="sm" variant="outline" @click="setActiveTab('tab3')">Go to Tab 3</Button>
        </div>
        <Tabs v-bind="args" v-model="activeTab" class="w-96">
          <TabsList>
            <TabsTrigger value="tab1">First</TabsTrigger>
            <TabsTrigger value="tab2">Second</TabsTrigger>
            <TabsTrigger value="tab3">Third</TabsTrigger>
          </TabsList>
          <TabsContent value="tab1">
            <p>Content for the first tab. Active tab: {{ activeTab }}</p>
          </TabsContent>
          <TabsContent value="tab2">
            <p>Content for the second tab. Active tab: {{ activeTab }}</p>
          </TabsContent>
          <TabsContent value="tab3">
            <p>Content for the third tab. Active tab: {{ activeTab }}</p>
          </TabsContent>
        </Tabs>
      </div>
    `,
  }),
};

export const DisabledTab: Story = {
  render: args => ({
    components: { Tabs, TabsList, TabsTrigger, TabsContent },
    setup() {
      return { args };
    },
    template: `
      <Tabs v-bind="args" defaultValue="available" class="w-96">
        <TabsList>
          <TabsTrigger value="available">Available</TabsTrigger>
          <TabsTrigger value="disabled" disabled>Disabled</TabsTrigger>
          <TabsTrigger value="another">Another</TabsTrigger>
        </TabsList>
        <TabsContent value="available">
          <p>This tab is available and can be selected.</p>
        </TabsContent>
        <TabsContent value="disabled">
          <p>This tab is disabled and cannot be selected.</p>
        </TabsContent>
        <TabsContent value="another">
          <p>This is another available tab.</p>
        </TabsContent>
      </Tabs>
    `,
  }),
};
