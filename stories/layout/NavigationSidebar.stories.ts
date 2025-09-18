import type { Meta, StoryObj } from '@storybook/vue3';
import NavigationSidebar from '@/components/layout/NavigationSidebar.vue';

const meta: Meta<typeof NavigationSidebar> = {
  title: 'Layout/NavigationSidebar',
  component: NavigationSidebar,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Navigation sidebar with menu items, theme switcher, and user profile. Supports expandable menu sections and theme switching.',
      },
    },
  },
  argTypes: {
    logoSrc: {
      control: 'text',
      description: 'URL for the company logo',
    },
    logoAlt: {
      control: 'text',
      description: 'Alt text for the logo',
    },
    currentUser: {
      control: 'object',
      description: 'Current user information',
    },
  },
  args: {
    onUserAction: (action: 'profile' | 'settings' | 'logout') =>
      console.log('User action:', action),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultUser = {
  id: 1,
  name: 'Lars Thomas',
  email: 'lars.thomas@example.com',
  role: 'Administrator',
  permissionGroup: {
    id: 1,
    name: 'Administrator',
    administreraInloggningskonton: true,
    hanteraAnvandare: true,
    laddaUppOchRedigera: true,
    visaOchLaddaNer: true,
    lasaPubliceradeNyheter: true,
    publiceranyheter: true,
    administreraKategorier: true,
    redigeraVerksamheter: true,
    skapaVerksamheter: true,
  },
};

export const Default: Story = {
  args: {
    currentUser: defaultUser,
  },
};

export const WithCustomLogo: Story = {
  args: {
    logoSrc: 'https://via.placeholder.com/120x60/0071ba/ffffff?text=LOGO',
    logoAlt: 'Custom Company Logo',
    currentUser: defaultUser,
  },
};

export const ModeratorUser: Story = {
  args: {
    currentUser: {
      id: 2,
      name: 'Anna Andersson',
      email: 'anna.andersson@example.com',
      role: 'Moderator',
      permissionGroup: {
        id: 2,
        name: 'Moderator',
        administreraInloggningskonton: false,
        hanteraAnvandare: true,
        laddaUppOchRedigera: true,
        visaOchLaddaNer: true,
        lasaPubliceradeNyheter: true,
        publiceranyheter: true,
        administreraKategorier: false,
        redigeraVerksamheter: false,
        skapaVerksamheter: false,
      },
    },
  },
};

export const RegularUser: Story = {
  args: {
    currentUser: {
      id: 3,
      name: 'Erik Svensson',
      email: 'erik.svensson@example.com',
      role: 'Användare',
      permissionGroup: {
        id: 3,
        name: 'Användare',
        administreraInloggningskonton: false,
        hanteraAnvandare: false,
        laddaUppOchRedigera: false,
        visaOchLaddaNer: true,
        lasaPubliceradeNyheter: true,
        publiceranyheter: false,
        administreraKategorier: false,
        redigeraVerksamheter: false,
        skapaVerksamheter: false,
      },
    },
  },
};

export const NoUser: Story = {
  args: {
    currentUser: null,
  },
};

export const LongUserName: Story = {
  args: {
    currentUser: {
      ...defaultUser,
      name: 'Anna-Karin Eriksson-Lindström',
      email: 'anna-karin.eriksson-lindstrom@verylong-company-domain.com',
    },
  },
};

export const InteractiveDemo: Story = {
  render: args => ({
    components: { NavigationSidebar },
    setup() {
      return { args };
    },
    data() {
      return {
        currentUser: defaultUser,
        selectedTheme: 'project-specific',
      };
    },
    methods: {
      handleUserAction(action: 'profile' | 'settings' | 'logout') {
        console.log('User action clicked:', action);
        if (action === 'logout') {
          alert('Logout clicked!');
        } else if (action === 'profile') {
          alert('Profile clicked!');
        } else if (action === 'settings') {
          alert('Settings clicked!');
        }
      },
    },
    template: `
      <div class="flex h-screen bg-background">
        <NavigationSidebar 
          :currentUser="currentUser"
          @userAction="handleUserAction"
        />
        <div class="flex-1 p-8">
          <div class="max-w-2xl">
            <h1 class="text-2xl font-bold mb-4">Navigation Sidebar Demo</h1>
            <p class="text-muted-foreground mb-4">
              This sidebar includes:
            </p>
            <ul class="list-disc list-inside space-y-2 text-sm text-muted-foreground">
              <li>Company logo display with error handling</li>
              <li>Expandable navigation menu items</li>
              <li>Theme switcher with multiple options</li>
              <li>User profile dropdown with actions</li>
              <li>Active route highlighting</li>
              <li>Responsive design</li>
            </ul>
            <div class="mt-6 p-4 bg-muted rounded-lg">
              <p class="text-sm"><strong>Try:</strong> Click on menu items, theme switcher, or user dropdown to see interactions.</p>
            </div>
          </div>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Interactive demo showing the sidebar in a full layout context with sample content',
      },
    },
  },
};
