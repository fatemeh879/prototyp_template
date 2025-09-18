import type { Meta, StoryObj } from '@storybook/vue3';
import Placeholder from '@/pages/Placeholder.vue';
import StandardHeader from '@/components/layout/StandardHeader.vue';

const meta: Meta<typeof Placeholder> = {
  title: 'Pages/Placeholder',
  component: Placeholder,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'A placeholder/home page that provides navigation to key system features and serves as a landing page.',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Placeholder>;

export const Default: Story = {
  render: () => ({
    components: { Placeholder },
    template: `<Placeholder />`,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Default placeholder page showing the home/welcome screen with navigation cards.',
      },
    },
  },
};

export const CustomContent: Story = {
  render: () => ({
    components: { StandardHeader },
    setup() {
      const breadcrumbs = [{ label: 'Dashboard', to: '/dashboard', isCurrentPage: true }];
      return { breadcrumbs };
    },
    template: `
      <div class="flex-1 flex flex-col overflow-hidden">
        <!-- Standard Header -->
        <StandardHeader
          title="Dashboard"
          :breadcrumbs="breadcrumbs"
        />

        <!-- Page Content -->
        <main class="flex-1 overflow-x-hidden overflow-y-auto bg-background">
          <div class="container mx-auto px-4 py-8">
            <div class="max-w-4xl mx-auto">
              <div class="bg-card rounded-lg shadow-lg p-6 border">
                <p class="text-muted-foreground mb-4">
                  Välkommen till systemet! Här är en översikt av systemets huvudfunktioner.
                </p>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div class="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <h3 class="font-semibold text-lg mb-2">Användarhantering</h3>
                    <p class="text-muted-foreground mb-3 text-sm">Hantera användarkonton och behörigheter.</p>
                    <button class="inline-flex items-center px-3 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-sm">
                      Öppna
                    </button>
                  </div>

                  <div class="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <h3 class="font-semibold text-lg mb-2">Rapporter</h3>
                    <p class="text-muted-foreground mb-3 text-sm">Se statistik och generera rapporter.</p>
                    <button class="inline-flex items-center px-3 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-sm">
                      Öppna
                    </button>
                  </div>

                  <div class="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <h3 class="font-semibold text-lg mb-2">Inställningar</h3>
                    <p class="text-muted-foreground mb-3 text-sm">Konfigurera system- och företagsinställningar.</p>
                    <button class="inline-flex items-center px-3 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors text-sm">
                      Öppna
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Placeholder page with custom dashboard content showing more feature cards in a grid layout.',
      },
    },
  },
};

export const MinimalVersion: Story = {
  render: () => ({
    components: { StandardHeader },
    setup() {
      const breadcrumbs = [{ label: 'Start', to: '/start', isCurrentPage: true }];
      return { breadcrumbs };
    },
    template: `
      <div class="flex-1 flex flex-col overflow-hidden">
        <!-- Standard Header -->
        <StandardHeader
          title="Start"
          :breadcrumbs="breadcrumbs"
        />

        <!-- Page Content -->
        <main class="flex-1 overflow-x-hidden overflow-y-auto bg-background">
          <div class="container mx-auto px-4 py-8">
            <div class="max-w-2xl mx-auto">
              <div class="bg-card rounded-lg shadow-lg p-6 border text-center">
                <h2 class="text-2xl font-bold mb-4">Välkommen</h2>
                <p class="text-muted-foreground mb-6">
                  Systemet är redo att användas. Använd navigationsmenyn för att komma igång.
                </p>
                <button class="inline-flex items-center px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors">
                  Kom igång
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'A minimal version of the placeholder page with just a welcome message and single call-to-action.',
      },
    },
  },
};

export const WithStats: Story = {
  render: () => ({
    components: { StandardHeader },
    setup() {
      const breadcrumbs = [{ label: 'Översikt', to: '/overview', isCurrentPage: true }];
      const stats = [
        { label: 'Totalt antal användare', value: '127', color: 'text-blue-600' },
        { label: 'Aktiva sessioner', value: '23', color: 'text-green-600' },
        { label: 'Nya i veckan', value: '8', color: 'text-purple-600' },
      ];
      return { breadcrumbs, stats };
    },
    template: `
      <div class="flex-1 flex flex-col overflow-hidden">
        <!-- Standard Header with Stats -->
        <StandardHeader
          title="Systemöversikt"
          :breadcrumbs="breadcrumbs"
          show-stats
          :stats="stats"
        />

        <!-- Page Content -->
        <main class="flex-1 overflow-x-hidden overflow-y-auto bg-background">
          <div class="container mx-auto px-4 py-8">
            <div class="max-w-4xl mx-auto">
              <div class="bg-card rounded-lg shadow-lg p-6 border">
                <p class="text-muted-foreground mb-4">
                  Välkommen till systemöversikten. Här kan du se aktuell status och navigera till olika funktioner.
                </p>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div class="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <h3 class="font-semibold text-lg mb-2">Användaraktivitet</h3>
                    <p class="text-muted-foreground mb-3">Se vem som är aktiv och senaste inloggningar.</p>
                    <button class="inline-flex items-center px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors">
                      Visa aktivitet
                    </button>
                  </div>

                  <div class="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <h3 class="font-semibold text-lg mb-2">Systemhälsa</h3>
                    <p class="text-muted-foreground mb-3">Övervaka systemstatus och prestanda.</p>
                    <button class="inline-flex items-center px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors">
                      Kontrollera status
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Placeholder page with statistics in the header showing system overview data.',
      },
    },
  },
};

export const EmptyState: Story = {
  render: () => ({
    components: { StandardHeader },
    setup() {
      const breadcrumbs = [{ label: 'Tom sida', to: '/empty', isCurrentPage: true }];
      return { breadcrumbs };
    },
    template: `
      <div class="flex-1 flex flex-col overflow-hidden">
        <!-- Standard Header -->
        <StandardHeader
          title="Tom sida"
          :breadcrumbs="breadcrumbs"
        />

        <!-- Empty Page Content -->
        <main class="flex-1 overflow-x-hidden overflow-y-auto bg-background">
          <div class="container mx-auto px-4 py-8">
            <div class="max-w-2xl mx-auto">
              <div class="bg-card rounded-lg shadow-lg p-12 border text-center">
                <div class="text-6xl text-muted-foreground/30 mb-4">📄</div>
                <h2 class="text-xl font-semibold mb-2">Ingen innehåll än</h2>
                <p class="text-muted-foreground">
                  Den här sidan är tom. Innehåll kommer att läggas till senare.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'An empty state version of the placeholder page for when no content is available.',
      },
    },
  },
};

export const MobileView: Story = {
  render: () => ({
    components: { Placeholder },
    template: `<Placeholder />`,
  }),
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
    docs: {
      description: {
        story:
          'Shows how the placeholder page adapts to mobile screen sizes with responsive cards.',
      },
    },
  },
};
