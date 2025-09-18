import type { Meta, StoryObj } from '@storybook/vue3';
import { User } from 'lucide-vue-next';
import Avatar from '@/ui/avatar/Avatar.vue';
import AvatarFallback from '@/ui/avatar/AvatarFallback.vue';
import AvatarImage from '@/ui/avatar/AvatarImage.vue';

const meta: Meta<typeof Avatar> = {
  title: 'Shadcn/Avatar',
  component: Avatar,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A styled avatar component for displaying user profile images with fallback text or icons.',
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
type Story = StoryObj<typeof Avatar>;

export const Default: Story = {
  render: args => ({
    components: { Avatar, AvatarFallback, AvatarImage },
    setup() {
      return { args };
    },
    template: `
      <Avatar v-bind="args">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
    `,
  }),
};

export const WithFallback: Story = {
  render: args => ({
    components: { Avatar, AvatarFallback, AvatarImage },
    setup() {
      return { args };
    },
    template: `
      <Avatar v-bind="args">
        <AvatarImage src="https://broken-image-url.png" alt="Broken" />
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
    `,
  }),
};

export const FallbackOnly: Story = {
  render: args => ({
    components: { Avatar, AvatarFallback },
    setup() {
      return { args };
    },
    template: `
      <Avatar v-bind="args">
        <AvatarFallback>AB</AvatarFallback>
      </Avatar>
    `,
  }),
};

export const WithIcon: Story = {
  render: args => ({
    components: { Avatar, AvatarFallback, User },
    setup() {
      return { args, User };
    },
    template: `
      <Avatar v-bind="args">
        <AvatarFallback>
          <User class="size-4" />
        </AvatarFallback>
      </Avatar>
    `,
  }),
};

export const DifferentSizes: Story = {
  render: args => ({
    components: { Avatar, AvatarFallback, AvatarImage },
    setup() {
      return { args };
    },
    template: `
      <div class="flex items-center gap-4">
        <Avatar v-bind="args" class="size-6">
          <AvatarImage src="https://github.com/shadcn.png" alt="Small" />
          <AvatarFallback class="text-xs">SM</AvatarFallback>
        </Avatar>
        
        <Avatar v-bind="args" class="size-8">
          <AvatarImage src="https://github.com/shadcn.png" alt="Default" />
          <AvatarFallback>MD</AvatarFallback>
        </Avatar>
        
        <Avatar v-bind="args" class="size-10">
          <AvatarImage src="https://github.com/shadcn.png" alt="Large" />
          <AvatarFallback>LG</AvatarFallback>
        </Avatar>
        
        <Avatar v-bind="args" class="size-12">
          <AvatarImage src="https://github.com/shadcn.png" alt="Extra Large" />
          <AvatarFallback class="text-lg">XL</AvatarFallback>
        </Avatar>
        
        <Avatar v-bind="args" class="size-16">
          <AvatarImage src="https://github.com/shadcn.png" alt="Extra Extra Large" />
          <AvatarFallback class="text-xl">2XL</AvatarFallback>
        </Avatar>
      </div>
    `,
  }),
};

export const UserProfiles: Story = {
  render: args => ({
    components: { Avatar, AvatarFallback, AvatarImage },
    setup() {
      const users = [
        {
          name: 'John Doe',
          initials: 'JD',
          avatar:
            'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
        },
        {
          name: 'Jane Smith',
          initials: 'JS',
          avatar:
            'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face',
        },
        { name: 'Bob Johnson', initials: 'BJ', avatar: 'https://broken-image.png' },
        {
          name: 'Alice Brown',
          initials: 'AB',
          avatar:
            'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face',
        },
        { name: 'Charlie Wilson', initials: 'CW', avatar: null },
      ];
      return { args, users };
    },
    template: `
      <div class="flex items-center gap-3">
        <Avatar v-for="user in users" :key="user.name" v-bind="args">
          <AvatarImage v-if="user.avatar" :src="user.avatar" :alt="user.name" />
          <AvatarFallback>{{ user.initials }}</AvatarFallback>
        </Avatar>
      </div>
    `,
  }),
};

export const WithLabels: Story = {
  render: args => ({
    components: { Avatar, AvatarFallback, AvatarImage },
    setup() {
      const team = [
        {
          name: 'Sarah Connor',
          initials: 'SC',
          role: 'Team Lead',
          avatar:
            'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
        },
        {
          name: 'Mike Ross',
          initials: 'MR',
          role: 'Developer',
          avatar:
            'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
        },
        {
          name: 'Jessica Pearson',
          initials: 'JP',
          role: 'Designer',
          avatar: null,
        },
      ];
      return { args, team };
    },
    template: `
      <div class="space-y-4">
        <div v-for="member in team" :key="member.name" class="flex items-center gap-3">
          <Avatar v-bind="args" class="size-10">
            <AvatarImage v-if="member.avatar" :src="member.avatar" :alt="member.name" />
            <AvatarFallback>{{ member.initials }}</AvatarFallback>
          </Avatar>
          <div>
            <div class="font-medium text-sm">{{ member.name }}</div>
            <div class="text-xs text-muted-foreground">{{ member.role }}</div>
          </div>
        </div>
      </div>
    `,
  }),
};

export const AvatarGroup: Story = {
  render: args => ({
    components: { Avatar, AvatarFallback, AvatarImage },
    setup() {
      const users = [
        {
          initials: 'JD',
          avatar:
            'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
        },
        {
          initials: 'JS',
          avatar:
            'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face',
        },
        {
          initials: 'BJ',
          avatar:
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face',
        },
        {
          initials: 'AB',
          avatar:
            'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face',
        },
      ];
      return { args, users };
    },
    template: `
      <div class="flex -space-x-2">
        <Avatar v-for="(user, index) in users" :key="index" v-bind="args" class="border-2 border-background">
          <AvatarImage :src="user.avatar" :alt="\`User \${index + 1}\`" />
          <AvatarFallback>{{ user.initials }}</AvatarFallback>
        </Avatar>
        <Avatar v-bind="args" class="border-2 border-background">
          <AvatarFallback class="text-xs">+5</AvatarFallback>
        </Avatar>
      </div>
    `,
  }),
};

export const StatusIndicator: Story = {
  render: args => ({
    components: { Avatar, AvatarFallback, AvatarImage },
    setup() {
      const users = [
        {
          name: 'Online User',
          initials: 'OU',
          status: 'online',
          avatar:
            'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
        },
        {
          name: 'Away User',
          initials: 'AU',
          status: 'away',
          avatar:
            'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
        },
        {
          name: 'Busy User',
          initials: 'BU',
          status: 'busy',
          avatar: null,
        },
        {
          name: 'Offline User',
          initials: 'OF',
          status: 'offline',
          avatar:
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
        },
      ];

      const getStatusColor = (status: string) => {
        switch (status) {
          case 'online':
            return 'bg-green-500';
          case 'away':
            return 'bg-yellow-500';
          case 'busy':
            return 'bg-red-500';
          case 'offline':
            return 'bg-gray-400';
          default:
            return 'bg-gray-400';
        }
      };

      return { args, users, getStatusColor };
    },
    template: `
      <div class="flex gap-4">
        <div v-for="user in users" :key="user.name" class="relative">
          <Avatar v-bind="args" class="size-10">
            <AvatarImage v-if="user.avatar" :src="user.avatar" :alt="user.name" />
            <AvatarFallback>{{ user.initials }}</AvatarFallback>
          </Avatar>
          <span 
            :class="[\`absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-background\`, getStatusColor(user.status)]"
          ></span>
        </div>
      </div>
    `,
  }),
};

export const ClickableAvatars: Story = {
  render: args => ({
    components: { Avatar, AvatarFallback, AvatarImage },
    setup() {
      const handleAvatarClick = (name: string) => {
        alert(`Clicked on ${name}'s avatar`);
      };

      const users = [
        {
          name: 'John Doe',
          initials: 'JD',
          avatar:
            'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
        },
        {
          name: 'Jane Smith',
          initials: 'JS',
          avatar:
            'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
        },
        { name: 'Bob Johnson', initials: 'BJ', avatar: null },
      ];

      return { args, users, handleAvatarClick };
    },
    template: `
      <div class="flex gap-4">
        <button
          v-for="user in users" 
          :key="user.name"
          @click="handleAvatarClick(user.name)"
          class="transition-transform hover:scale-110 focus:scale-110 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-full"
        >
          <Avatar v-bind="args" class="size-10">
            <AvatarImage v-if="user.avatar" :src="user.avatar" :alt="user.name" />
            <AvatarFallback>{{ user.initials }}</AvatarFallback>
          </Avatar>
        </button>
      </div>
    `,
  }),
};
