import type { Meta, StoryObj } from '@storybook/vue3';
import { Star, Heart, Share, MoreHorizontal, Calendar, MapPin, User } from 'lucide-vue-next';
import Card from '@/ui/card/Card.vue';
import CardHeader from '@/ui/card/CardHeader.vue';
import CardTitle from '@/ui/card/CardTitle.vue';
import CardDescription from '@/ui/card/CardDescription.vue';
import CardContent from '@/ui/card/CardContent.vue';
import CardFooter from '@/ui/card/CardFooter.vue';
import Button from '@/ui/button/Button.vue';
import Badge from '@/ui/badge/Badge.vue';

const meta: Meta<typeof Card> = {
  title: 'Shadcn/Card',
  component: Card,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A styled card component for grouping related content with header, content, and footer sections.',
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
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: args => ({
    components: { Card, CardHeader, CardTitle, CardDescription, CardContent },
    setup() {
      return { args };
    },
    template: `
      <Card v-bind="args" class="w-80">
        <CardHeader>
          <CardTitle>Card Title</CardTitle>
          <CardDescription>Card description goes here.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>This is the card content area. You can put any content here.</p>
        </CardContent>
      </Card>
    `,
  }),
};

export const WithFooter: Story = {
  render: args => ({
    components: { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Button },
    setup() {
      return { args, Button };
    },
    template: `
      <Card v-bind="args" class="w-80">
        <CardHeader>
          <CardTitle>Project Setup</CardTitle>
          <CardDescription>Deploy your new project in one-click.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Select the framework and deploy your project with a single click.</p>
        </CardContent>
        <CardFooter class="flex justify-between">
          <Button variant="outline">Cancel</Button>
          <Button>Deploy</Button>
        </CardFooter>
      </Card>
    `,
  }),
};

export const ProductCard: Story = {
  render: args => ({
    components: {
      Card,
      CardHeader,
      CardTitle,
      CardDescription,
      CardContent,
      CardFooter,
      Button,
      Badge,
      Star,
      Heart,
    },
    setup() {
      return { args, Button, Badge, Star, Heart };
    },
    template: `
      <Card v-bind="args" class="w-80">
        <CardHeader>
          <div class="flex justify-between items-start">
            <div>
              <CardTitle class="text-lg">Wireless Headphones</CardTitle>
              <CardDescription>Premium noise-cancelling headphones</CardDescription>
            </div>
            <Badge variant="secondary">New</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div class="space-y-4">
            <div class="aspect-video bg-muted rounded-lg flex items-center justify-center">
              <span class="text-muted-foreground">Product Image</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="flex items-center">
                <Star class="size-4 fill-yellow-400 text-yellow-400" />
                <Star class="size-4 fill-yellow-400 text-yellow-400" />
                <Star class="size-4 fill-yellow-400 text-yellow-400" />
                <Star class="size-4 fill-yellow-400 text-yellow-400" />
                <Star class="size-4" />
              </div>
              <span class="text-sm text-muted-foreground">(128 reviews)</span>
            </div>
            <div class="text-2xl font-bold">$299.99</div>
          </div>
        </CardContent>
        <CardFooter class="flex gap-2">
          <Button class="flex-1">Add to Cart</Button>
          <Button variant="outline" size="icon">
            <Heart class="size-4" />
          </Button>
        </CardFooter>
      </Card>
    `,
  }),
};

export const ProfileCard: Story = {
  render: args => ({
    components: {
      Card,
      CardHeader,
      CardTitle,
      CardDescription,
      CardContent,
      CardFooter,
      Button,
      Badge,
      MapPin,
      Calendar,
      MoreHorizontal,
    },
    setup() {
      return { args, Button, Badge, MapPin, Calendar, MoreHorizontal };
    },
    template: `
      <Card v-bind="args" class="w-80">
        <CardHeader>
          <div class="flex items-center gap-4">
            <div class="size-12 bg-muted rounded-full flex items-center justify-center">
              <User class="size-6" />
            </div>
            <div class="flex-1">
              <CardTitle class="text-base">Jane Doe</CardTitle>
              <CardDescription>Software Engineer</CardDescription>
            </div>
            <Button variant="ghost" size="icon">
              <MoreHorizontal class="size-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div class="space-y-3">
            <div class="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin class="size-4" />
              San Francisco, CA
            </div>
            <div class="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar class="size-4" />
              Joined March 2023
            </div>
            <p class="text-sm">
              Passionate developer with 5+ years of experience in web technologies. 
              Loves building user-friendly applications.
            </p>
            <div class="flex flex-wrap gap-2">
              <Badge variant="secondary">React</Badge>
              <Badge variant="secondary">TypeScript</Badge>
              <Badge variant="secondary">Vue.js</Badge>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button class="w-full">View Profile</Button>
        </CardFooter>
      </Card>
    `,
  }),
};

export const StatsCard: Story = {
  render: args => ({
    components: { Card, CardHeader, CardTitle, CardContent },
    setup() {
      return { args };
    },
    template: `
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card v-bind="args">
          <CardHeader class="pb-2">
            <CardTitle class="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold">$45,231.89</div>
            <div class="text-xs text-muted-foreground mt-1">+20.1% from last month</div>
          </CardContent>
        </Card>
        
        <Card v-bind="args">
          <CardHeader class="pb-2">
            <CardTitle class="text-sm font-medium text-muted-foreground">Subscriptions</CardTitle>
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold">+2,350</div>
            <div class="text-xs text-muted-foreground mt-1">+180.1% from last month</div>
          </CardContent>
        </Card>
        
        <Card v-bind="args">
          <CardHeader class="pb-2">
            <CardTitle class="text-sm font-medium text-muted-foreground">Sales</CardTitle>
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold">+12,234</div>
            <div class="text-xs text-muted-foreground mt-1">+19% from last month</div>
          </CardContent>
        </Card>
      </div>
    `,
  }),
};

export const NotificationCard: Story = {
  render: args => ({
    components: { Card, CardHeader, CardTitle, CardDescription, CardContent, Button },
    setup() {
      return { args, Button };
    },
    template: `
      <Card v-bind="args" class="w-80">
        <CardHeader>
          <CardTitle class="flex items-center gap-2">
            <div class="size-2 bg-blue-500 rounded-full"></div>
            New Message
          </CardTitle>
          <CardDescription>2 minutes ago</CardDescription>
        </CardHeader>
        <CardContent>
          <p class="text-sm">You have received a new message from John Smith regarding the project proposal.</p>
        </CardContent>
        <CardFooter class="flex gap-2">
          <Button variant="outline" size="sm">Mark as Read</Button>
          <Button size="sm">Reply</Button>
        </CardFooter>
      </Card>
    `,
  }),
};

export const MinimalCard: Story = {
  render: args => ({
    components: { Card, CardContent },
    setup() {
      return { args };
    },
    template: `
      <Card v-bind="args" class="w-80">
        <CardContent class="pt-6">
          <div class="text-center space-y-4">
            <div class="size-16 bg-muted rounded-full flex items-center justify-center mx-auto">
              <Share class="size-8" />
            </div>
            <div>
              <h3 class="font-semibold">Share this content</h3>
              <p class="text-sm text-muted-foreground">Let others know about this amazing content</p>
            </div>
          </div>
        </CardContent>
      </Card>
    `,
  }),
};
