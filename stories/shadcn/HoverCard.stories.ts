import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';
import {
  CalendarDays,
  MapPin,
  Link,
  Github,
  Twitter,
  Mail,
  Phone,
  Globe,
  User,
} from 'lucide-vue-next';
import HoverCard from '@/ui/hover-card/HoverCard.vue';
import HoverCardContent from '@/ui/hover-card/HoverCardContent.vue';
import HoverCardTrigger from '@/ui/hover-card/HoverCardTrigger.vue';
import Button from '@/ui/button/Button.vue';
import Avatar from '@/ui/avatar/Avatar.vue';
import AvatarFallback from '@/ui/avatar/AvatarFallback.vue';
import AvatarImage from '@/ui/avatar/AvatarImage.vue';
import Badge from '@/ui/badge/Badge.vue';
import Separator from '@/ui/separator/Separator.vue';

const meta: Meta<typeof HoverCard> = {
  title: 'Shadcn/HoverCard',
  component: HoverCard,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A styled hover card component that shows rich content when hovering over a trigger element.',
      },
    },
  },
  argTypes: {
    openDelay: {
      control: 'number',
      description: 'The delay before opening the hover card',
    },
    closeDelay: {
      control: 'number',
      description: 'The delay before closing the hover card',
    },
  },
  args: {
    openDelay: 700,
    closeDelay: 300,
  },
};

export default meta;
type Story = StoryObj<typeof HoverCard>;

export const Default: Story = {
  render: args => ({
    components: {
      HoverCard,
      HoverCardContent,
      HoverCardTrigger,
      Button,
      Avatar,
      AvatarFallback,
      AvatarImage,
      CalendarDays,
    },
    setup() {
      return { args, CalendarDays };
    },
    template: `
      <HoverCard v-bind="args">
        <HoverCardTrigger as-child>
          <Button variant="link">@nextjs</Button>
        </HoverCardTrigger>
        <HoverCardContent class="w-80">
          <div class="flex justify-between space-x-4">
            <Avatar>
              <AvatarImage src="https://github.com/vercel.png" />
              <AvatarFallback>VC</AvatarFallback>
            </Avatar>
            <div class="space-y-1">
              <h4 class="text-sm font-semibold">@nextjs</h4>
              <p class="text-sm">
                The React Framework – created and maintained by @vercel.
              </p>
              <div class="flex items-center pt-2">
                <CalendarDays class="mr-2 h-4 w-4 opacity-70" />
                <span class="text-xs text-muted-foreground">
                  Joined December 2021
                </span>
              </div>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>
    `,
  }),
};

export const UserProfile: Story = {
  render: args => ({
    components: {
      HoverCard,
      HoverCardContent,
      HoverCardTrigger,
      Button,
      Avatar,
      AvatarFallback,
      AvatarImage,
      Badge,
      MapPin,
      Link,
      Github,
      Twitter,
      Mail,
    },
    setup() {
      const user = {
        username: 'sarahdev',
        name: 'Sarah Johnson',
        bio: 'Full-stack developer passionate about React, TypeScript, and modern web technologies.',
        location: 'San Francisco, CA',
        company: 'Vercel',
        followers: 1234,
        following: 567,
        repositories: 89,
        joinDate: 'March 2019',
        website: 'https://sarahj.dev',
        twitter: '@sarah_codes',
        email: 'sarah@example.com',
      };

      return { args, user, MapPin, Link, Github, Twitter, Mail };
    },
    template: `
      <HoverCard v-bind="args">
        <HoverCardTrigger as-child>
          <Button variant="link" class="p-0 h-auto font-medium">
            @{{ user.username }}
          </Button>
        </HoverCardTrigger>
        <HoverCardContent class="w-80">
          <div class="flex justify-between space-x-4">
            <Avatar>
              <AvatarImage src="https://images.unsplash.com/photo-1494790108755-2616b412f954?w=150&h=150&fit=crop&crop=face" />
              <AvatarFallback>SJ</AvatarFallback>
            </Avatar>
            <div class="space-y-1 flex-1">
              <div class="flex items-center justify-between">
                <h4 class="text-sm font-semibold">{{ user.name }}</h4>
                <Badge variant="secondary" class="text-xs">PRO</Badge>
              </div>
              <p class="text-xs text-muted-foreground">@{{ user.username }}</p>
              <p class="text-sm">{{ user.bio }}</p>
              
              <div class="flex items-center space-x-4 pt-2">
                <div class="text-xs">
                  <span class="font-medium">{{ user.followers }}</span>
                  <span class="text-muted-foreground ml-1">followers</span>
                </div>
                <div class="text-xs">
                  <span class="font-medium">{{ user.following }}</span>
                  <span class="text-muted-foreground ml-1">following</span>
                </div>
              </div>
              
              <div class="flex items-center space-x-2 pt-2 text-xs text-muted-foreground">
                <MapPin class="h-3 w-3" />
                <span>{{ user.location }}</span>
                <span>•</span>
                <Link class="h-3 w-3" />
                <span>{{ user.company }}</span>
              </div>
              
              <div class="flex items-center space-x-3 pt-3">
                <Github class="h-4 w-4 text-muted-foreground hover:text-foreground cursor-pointer" />
                <Twitter class="h-4 w-4 text-muted-foreground hover:text-foreground cursor-pointer" />
                <Mail class="h-4 w-4 text-muted-foreground hover:text-foreground cursor-pointer" />
              </div>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>
    `,
  }),
};

export const ProductPreview: Story = {
  render: args => ({
    components: { HoverCard, HoverCardContent, HoverCardTrigger, Badge },
    setup() {
      const product = {
        name: 'Wireless Bluetooth Headphones',
        price: '$129.99',
        originalPrice: '$199.99',
        rating: 4.8,
        reviews: 2847,
        inStock: true,
        features: ['Active Noise Cancellation', 'Wireless Charging', '30h Battery'],
        description:
          'Premium wireless headphones with industry-leading noise cancellation and superior sound quality.',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop',
      };

      return { args, product };
    },
    template: `
      <div class="p-8">
        <p class="text-sm text-muted-foreground mb-4">
          Hover over the product link below to see the preview:
        </p>
        <HoverCard v-bind="args">
          <HoverCardTrigger as-child>
            <a href="#" class="text-primary hover:underline font-medium">
              {{ product.name }}
            </a>
          </HoverCardTrigger>
          <HoverCardContent class="w-80">
            <div class="space-y-3">
              <div class="aspect-video bg-muted rounded-md flex items-center justify-center">
                <span class="text-sm text-muted-foreground">Product Image</span>
              </div>
              
              <div>
                <h4 class="font-semibold">{{ product.name }}</h4>
                <div class="flex items-center space-x-2 mt-1">
                  <span class="text-lg font-bold">{{ product.price }}</span>
                  <span class="text-sm line-through text-muted-foreground">{{ product.originalPrice }}</span>
                  <Badge variant="destructive" class="text-xs">35% OFF</Badge>
                </div>
              </div>
              
              <div class="flex items-center space-x-2">
                <div class="flex">
                  <span v-for="i in 5" :key="i" :class="i <= Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'">★</span>
                </div>
                <span class="text-sm">{{ product.rating }}</span>
                <span class="text-sm text-muted-foreground">({{ product.reviews }} reviews)</span>
              </div>
              
              <p class="text-sm text-muted-foreground">{{ product.description }}</p>
              
              <div class="space-y-1">
                <div class="text-sm font-medium">Key Features:</div>
                <ul class="text-sm space-y-1">
                  <li v-for="feature in product.features" :key="feature" class="flex items-center">
                    <span class="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                    {{ feature }}
                  </li>
                </ul>
              </div>
              
              <div class="flex items-center justify-between pt-2">
                <Badge :variant="product.inStock ? 'default' : 'secondary'">
                  {{ product.inStock ? 'In Stock' : 'Out of Stock' }}
                </Badge>
                <span class="text-xs text-muted-foreground">Free shipping</span>
              </div>
            </div>
          </HoverCardContent>
        </HoverCard>
      </div>
    `,
  }),
};

export const TeamMember: Story = {
  render: args => ({
    components: {
      HoverCard,
      HoverCardContent,
      HoverCardTrigger,
      Avatar,
      AvatarFallback,
      AvatarImage,
      Badge,
      Mail,
      Phone,
      Globe,
      Separator,
    },
    setup() {
      const member = {
        name: 'Alex Chen',
        role: 'Senior Frontend Developer',
        department: 'Engineering',
        email: 'alex.chen@company.com',
        phone: '+1 (555) 123-4567',
        location: 'Remote',
        timezone: 'PST (UTC-8)',
        skills: ['React', 'TypeScript', 'Vue.js', 'Node.js'],
        joinDate: 'Jan 2022',
        projects: ['Dashboard v2', 'Mobile App', 'Design System'],
        status: 'available',
      };

      return { args, member, Mail, Phone, Globe, Separator };
    },
    template: `
      <div class="p-8">
        <p class="text-sm text-muted-foreground mb-4">
          Team directory - hover over a name to see details:
        </p>
        <HoverCard v-bind="args">
          <HoverCardTrigger as-child>
            <div class="flex items-center space-x-3 p-2 rounded-md hover:bg-accent cursor-pointer">
              <Avatar class="h-8 w-8">
                <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face" />
                <AvatarFallback>AC</AvatarFallback>
              </Avatar>
              <div>
                <div class="font-medium">{{ member.name }}</div>
                <div class="text-sm text-muted-foreground">{{ member.role }}</div>
              </div>
            </div>
          </HoverCardTrigger>
          <HoverCardContent class="w-80">
            <div class="space-y-4">
              <div class="flex items-start space-x-3">
                <Avatar>
                  <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face" />
                  <AvatarFallback>AC</AvatarFallback>
                </Avatar>
                <div class="space-y-1 flex-1">
                  <div class="flex items-center justify-between">
                    <h4 class="font-semibold">{{ member.name }}</h4>
                    <Badge :variant="member.status === 'available' ? 'default' : 'secondary'" class="text-xs">
                      {{ member.status }}
                    </Badge>
                  </div>
                  <p class="text-sm text-muted-foreground">{{ member.role }}</p>
                  <p class="text-xs text-muted-foreground">{{ member.department }}</p>
                </div>
              </div>
              
              <Separator />
              
              <div class="space-y-2">
                <div class="flex items-center space-x-2">
                  <Mail class="h-4 w-4 text-muted-foreground" />
                  <span class="text-sm">{{ member.email }}</span>
                </div>
                <div class="flex items-center space-x-2">
                  <Phone class="h-4 w-4 text-muted-foreground" />
                  <span class="text-sm">{{ member.phone }}</span>
                </div>
                <div class="flex items-center space-x-2">
                  <Globe class="h-4 w-4 text-muted-foreground" />
                  <span class="text-sm">{{ member.location }} ({{ member.timezone }})</span>
                </div>
              </div>
              
              <Separator />
              
              <div class="space-y-2">
                <div class="text-sm font-medium">Skills</div>
                <div class="flex flex-wrap gap-1">
                  <Badge v-for="skill in member.skills" :key="skill" variant="secondary" class="text-xs">
                    {{ skill }}
                  </Badge>
                </div>
              </div>
              
              <div class="space-y-2">
                <div class="text-sm font-medium">Current Projects</div>
                <div class="space-y-1">
                  <div v-for="project in member.projects" :key="project" class="text-sm flex items-center">
                    <span class="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                    {{ project }}
                  </div>
                </div>
              </div>
              
              <div class="text-xs text-muted-foreground">
                Joined {{ member.joinDate }}
              </div>
            </div>
          </HoverCardContent>
        </HoverCard>
      </div>
    `,
  }),
};

export const LinkPreview: Story = {
  render: args => ({
    components: { HoverCard, HoverCardContent, HoverCardTrigger, Badge, LinkIcon: Link },
    setup() {
      const links = [
        {
          url: 'https://example.com/article/react-best-practices',
          title: 'React Best Practices for 2024',
          description:
            'A comprehensive guide to writing better React code with modern patterns, performance optimizations, and testing strategies.',
          domain: 'example.com',
          readTime: '8 min read',
          category: 'Development',
          image:
            'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=300&h=200&fit=crop',
        },
        {
          url: 'https://docs.example.com/api/v2',
          title: 'API Documentation v2.0',
          description:
            'Complete API reference with examples, authentication guides, and SDKs for multiple programming languages.',
          domain: 'docs.example.com',
          category: 'Documentation',
          version: 'v2.0',
        },
      ];

      return { args, links, LinkIcon };
    },
    template: `
      <div class="p-8 space-y-6">
        <p class="text-sm text-muted-foreground mb-4">
          Hover over the links below to see previews:
        </p>
        
        <div v-for="link in links" :key="link.url" class="space-y-2">
          <HoverCard v-bind="args">
            <HoverCardTrigger as-child>
              <a :href="link.url" class="text-primary hover:underline inline-flex items-center">
                <LinkIcon class="h-4 w-4 mr-1" />
                {{ link.title }}
              </a>
            </HoverCardTrigger>
            <HoverCardContent class="w-80">
              <div class="space-y-3">
                <div v-if="link.image" class="aspect-video bg-muted rounded-md flex items-center justify-center">
                  <span class="text-sm text-muted-foreground">Preview Image</span>
                </div>
                
                <div>
                  <div class="flex items-start justify-between">
                    <h4 class="font-semibold text-sm leading-tight">{{ link.title }}</h4>
                    <Badge variant="outline" class="text-xs ml-2">{{ link.category }}</Badge>
                  </div>
                  <p class="text-xs text-muted-foreground mt-1">{{ link.domain }}</p>
                </div>
                
                <p class="text-sm text-muted-foreground">{{ link.description }}</p>
                
                <div class="flex items-center justify-between text-xs text-muted-foreground">
                  <span v-if="link.readTime">{{ link.readTime }}</span>
                  <span v-if="link.version">{{ link.version }}</span>
                  <span>Click to open</span>
                </div>
              </div>
            </HoverCardContent>
          </HoverCard>
        </div>
      </div>
    `,
  }),
};

export const GitHubRepo: Story = {
  render: args => ({
    components: { HoverCard, HoverCardContent, HoverCardTrigger, Badge, Github },
    setup() {
      const repo = {
        name: 'vue-components',
        fullName: 'johndoe/vue-components',
        description:
          'A collection of reusable Vue 3 components with TypeScript support and comprehensive documentation.',
        language: 'TypeScript',
        stars: 1234,
        forks: 89,
        watchers: 156,
        issues: 12,
        license: 'MIT',
        lastUpdated: '2 days ago',
        topics: ['vue', 'typescript', 'components', 'ui-library'],
      };

      return { args, repo, Github };
    },
    template: `
      <div class="p-8">
        <p class="text-sm text-muted-foreground mb-4">
          Hover over the repository name to see details:
        </p>
        <HoverCard v-bind="args">
          <HoverCardTrigger as-child>
            <a href="#" class="text-primary hover:underline inline-flex items-center font-mono">
              <Github class="h-4 w-4 mr-2" />
              {{ repo.fullName }}
            </a>
          </HoverCardTrigger>
          <HoverCardContent class="w-80">
            <div class="space-y-3">
              <div class="flex items-start justify-between">
                <div>
                  <h4 class="font-semibold">{{ repo.name }}</h4>
                  <p class="text-xs text-muted-foreground">{{ repo.fullName }}</p>
                </div>
                <Badge variant="outline" class="text-xs">Public</Badge>
              </div>
              
              <p class="text-sm">{{ repo.description }}</p>
              
              <div class="flex flex-wrap gap-1">
                <Badge v-for="topic in repo.topics" :key="topic" variant="secondary" class="text-xs">
                  {{ topic }}
                </Badge>
              </div>
              
              <div class="flex items-center space-x-4 text-sm">
                <div class="flex items-center space-x-1">
                  <div class="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span>{{ repo.language }}</span>
                </div>
                <div class="flex items-center space-x-1">
                  <span>⭐</span>
                  <span>{{ repo.stars }}</span>
                </div>
                <div class="flex items-center space-x-1">
                  <span>🍴</span>
                  <span>{{ repo.forks }}</span>
                </div>
              </div>
              
              <div class="flex items-center justify-between text-xs text-muted-foreground">
                <span>{{ repo.issues }} open issues</span>
                <span>{{ repo.license }} license</span>
              </div>
              
              <div class="text-xs text-muted-foreground">
                Updated {{ repo.lastUpdated }}
              </div>
            </div>
          </HoverCardContent>
        </HoverCard>
      </div>
    `,
  }),
};

export const CustomDelay: Story = {
  render: args => ({
    components: { HoverCard, HoverCardContent, HoverCardTrigger, Button },
    setup() {
      return { args };
    },
    template: `
      <div class="p-8 space-y-4">
        <p class="text-sm text-muted-foreground">
          This hover card has custom open/close delays
        </p>
        <HoverCard :openDelay="300" :closeDelay="100">
          <HoverCardTrigger as-child>
            <Button variant="outline">Quick Hover (300ms open, 100ms close)</Button>
          </HoverCardTrigger>
          <HoverCardContent>
            <div class="space-y-2">
              <h4 class="font-semibold">Quick Response</h4>
              <p class="text-sm text-muted-foreground">
                This hover card appears faster and disappears quicker than the default.
              </p>
            </div>
          </HoverCardContent>
        </HoverCard>
        
        <HoverCard :openDelay="1000" :closeDelay="500">
          <HoverCardTrigger as-child>
            <Button variant="outline">Slow Hover (1000ms open, 500ms close)</Button>
          </HoverCardTrigger>
          <HoverCardContent>
            <div class="space-y-2">
              <h4 class="font-semibold">Delayed Response</h4>
              <p class="text-sm text-muted-foreground">
                This hover card takes longer to appear and stays visible longer after you stop hovering.
              </p>
            </div>
          </HoverCardContent>
        </HoverCard>
      </div>
    `,
  }),
};
