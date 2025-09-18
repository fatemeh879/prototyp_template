import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';
import LoginForm from '@/pages/LoginForm.vue';

const meta: Meta<typeof LoginForm> = {
  title: 'Pages/LoginForm',
  component: LoginForm,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Login form page with email/password authentication, demo user accounts, and error handling.',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof LoginForm>;

export const Default: Story = {
  render: () => ({
    components: { LoginForm },
    template: `<LoginForm />`,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Default login form with demo user accounts loaded.',
      },
    },
  },
};

export const WithError: Story = {
  render: () => ({
    components: { LoginForm },
    setup() {
      // This story shows the error state - in practice, errors would be triggered by failed login attempts
      return {};
    },
    template: `
      <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div class="w-full max-w-2xl">
          <!-- Logo -->
          <div class="text-center mb-8">
            <div class="h-16 w-16 mx-auto mb-4 bg-gray-200 rounded-lg flex items-center justify-center">
              <span class="text-gray-500 text-lg font-bold">LOGO</span>
            </div>
            <h1 class="text-2xl font-bold text-gray-900">Välkommen tillbaka</h1>
            <p class="text-gray-600 mt-2">Logga in på ditt konto</p>
          </div>

          <!-- Login Form with Error -->
          <div class="bg-white rounded-lg shadow-sm border border-gray-200">
            <div class="p-6 pb-0">
              <h2 class="text-lg font-semibold">Logga in</h2>
              <p class="text-sm text-gray-600 mt-1">
                Ange dina inloggningsuppgifter för att komma åt systemet
              </p>
            </div>
            <div class="p-6">
              <form class="space-y-4">
                <!-- Error Alert -->
                <div class="flex items-center p-4 text-sm text-red-800 rounded-lg bg-red-50 border border-red-200">
                  <span>Felaktig e-postadress eller lösenord. Försök igen.</span>
                </div>

                <!-- Email Field -->
                <div class="space-y-2">
                  <label class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    E-postadress
                  </label>
                  <input
                    type="email"
                    class="flex h-10 w-full rounded-md border border-red-300 bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    placeholder="din.epost@stadsmissionen.se"
                    value="wrong@example.com"
                  />
                </div>

                <!-- Password Field -->
                <div class="space-y-2">
                  <label class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Lösenord
                  </label>
                  <div class="relative">
                    <input
                      type="password"
                      class="flex h-10 w-full rounded-md border border-red-300 bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      placeholder="Ange ditt lösenord"
                      value="wrongpassword"
                    />
                  </div>
                </div>

                <!-- Submit Button -->
                <button
                  type="button"
                  class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 w-full"
                >
                  <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                  </svg>
                  Logga in
                </button>
              </form>
            </div>
          </div>

          <!-- Footer -->
          <div class="text-center mt-8 text-sm text-gray-500">
            <p>&copy; 2024 Östergötlands Stadsmission. Alla rättigheter förbehållna.</p>
          </div>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Shows the login form with an error message after a failed login attempt.',
      },
    },
  },
};

export const LoadingState: Story = {
  render: () => ({
    components: { LoginForm },
    template: `
      <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div class="w-full max-w-2xl">
          <!-- Logo -->
          <div class="text-center mb-8">
            <div class="h-16 w-16 mx-auto mb-4 bg-gray-200 rounded-lg flex items-center justify-center">
              <span class="text-gray-500 text-lg font-bold">LOGO</span>
            </div>
            <h1 class="text-2xl font-bold text-gray-900">Välkommen tillbaka</h1>
            <p class="text-gray-600 mt-2">Logga in på ditt konto</p>
          </div>

          <!-- Login Form Loading -->
          <div class="bg-white rounded-lg shadow-sm border border-gray-200">
            <div class="p-6 pb-0">
              <h2 class="text-lg font-semibold">Logga in</h2>
              <p class="text-sm text-gray-600 mt-1">
                Ange dina inloggningsuppgifter för att komma åt systemet
              </p>
            </div>
            <div class="p-6">
              <form class="space-y-4">
                <!-- Email Field -->
                <div class="space-y-2">
                  <label class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    E-postadress
                  </label>
                  <input
                    type="email"
                    class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 opacity-50"
                    placeholder="din.epost@stadsmissionen.se"
                    value="user@example.com"
                    disabled
                  />
                </div>

                <!-- Password Field -->
                <div class="space-y-2">
                  <label class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Lösenord
                  </label>
                  <div class="relative">
                    <input
                      type="password"
                      class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 opacity-50"
                      placeholder="Ange ditt lösenord"
                      value="password123"
                      disabled
                    />
                  </div>
                </div>

                <!-- Submit Button Loading -->
                <button
                  type="button"
                  class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 w-full opacity-75"
                  disabled
                >
                  <div class="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Loggar in...
                </button>
              </form>

              <!-- Demo Users Loading -->
              <div class="mt-6 pt-6 border-t border-gray-200">
                <p class="text-sm text-gray-600 mb-3">Demo-konton för testning:</p>
                <div class="flex items-center justify-center py-4">
                  <div class="animate-spin rounded-full h-4 w-4 border-b-2 border-primary mr-2"></div>
                  <span class="text-sm text-gray-500">Laddar demo-konton...</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Footer -->
          <div class="text-center mt-8 text-sm text-gray-500">
            <p>&copy; 2024 Östergötlands Stadsmission. Alla rättigheter förbehållna.</p>
          </div>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Shows the login form in loading state during authentication and demo user data loading.',
      },
    },
  },
};

export const WithoutDemoUsers: Story = {
  render: () => ({
    components: { LoginForm },
    template: `
      <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div class="w-full max-w-2xl">
          <!-- Logo -->
          <div class="text-center mb-8">
            <div class="h-16 w-16 mx-auto mb-4 bg-gray-200 rounded-lg flex items-center justify-center">
              <span class="text-gray-500 text-lg font-bold">LOGO</span>
            </div>
            <h1 class="text-2xl font-bold text-gray-900">Välkommen tillbaka</h1>
            <p class="text-gray-600 mt-2">Logga in på ditt konto</p>
          </div>

          <!-- Login Form Without Demo Users -->
          <div class="bg-white rounded-lg shadow-sm border border-gray-200">
            <div class="p-6 pb-0">
              <h2 class="text-lg font-semibold">Logga in</h2>
              <p class="text-sm text-gray-600 mt-1">
                Ange dina inloggningsuppgifter för att komma åt systemet
              </p>
            </div>
            <div class="p-6">
              <form class="space-y-4">
                <!-- Email Field -->
                <div class="space-y-2">
                  <label class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    E-postadress
                  </label>
                  <input
                    type="email"
                    class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    placeholder="din.epost@stadsmissionen.se"
                  />
                </div>

                <!-- Password Field -->
                <div class="space-y-2">
                  <label class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Lösenord
                  </label>
                  <div class="relative">
                    <input
                      type="password"
                      class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      placeholder="Ange ditt lösenord"
                    />
                    <button
                      type="button"
                      class="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent text-gray-400 hover:text-gray-600"
                    >
                      <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </button>
                  </div>
                </div>

                <!-- Submit Button -->
                <button
                  type="button"
                  class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 w-full"
                >
                  <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013 3v1" />
                  </svg>
                  Logga in
                </button>
              </form>
            </div>
          </div>

          <!-- Footer -->
          <div class="text-center mt-8 text-sm text-gray-500">
            <p>&copy; 2024 Östergötlands Stadsmission. Alla rättigheter förbehållna.</p>
          </div>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Shows the login form without demo user accounts, as it would appear in production.',
      },
    },
  },
};

export const MobileView: Story = {
  render: () => ({
    components: { LoginForm },
    template: `<LoginForm />`,
  }),
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
    docs: {
      description: {
        story: 'Shows how the login form adapts to mobile screen sizes with responsive layout.',
      },
    },
  },
};

export const TabletView: Story = {
  render: () => ({
    components: { LoginForm },
    template: `<LoginForm />`,
  }),
  parameters: {
    viewport: {
      defaultViewport: 'tablet',
    },
    docs: {
      description: {
        story: 'Shows how the login form appears on tablet devices.',
      },
    },
  },
};

export const WithPasswordVisible: Story = {
  render: () => ({
    components: { LoginForm },
    template: `
      <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div class="w-full max-w-2xl">
          <!-- Logo -->
          <div class="text-center mb-8">
            <div class="h-16 w-16 mx-auto mb-4 bg-gray-200 rounded-lg flex items-center justify-center">
              <span class="text-gray-500 text-lg font-bold">LOGO</span>
            </div>
            <h1 class="text-2xl font-bold text-gray-900">Välkommen tillbaka</h1>
            <p class="text-gray-600 mt-2">Logga in på ditt konto</p>
          </div>

          <!-- Login Form With Visible Password -->
          <div class="bg-white rounded-lg shadow-sm border border-gray-200">
            <div class="p-6 pb-0">
              <h2 class="text-lg font-semibold">Logga in</h2>
              <p class="text-sm text-gray-600 mt-1">
                Ange dina inloggningsuppgifter för att komma åt systemet
              </p>
            </div>
            <div class="p-6">
              <form class="space-y-4">
                <!-- Email Field -->
                <div class="space-y-2">
                  <label class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    E-postadress
                  </label>
                  <input
                    type="email"
                    class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    placeholder="din.epost@stadsmissionen.se"
                    value="user@example.com"
                  />
                </div>

                <!-- Password Field with Visible Text -->
                <div class="space-y-2">
                  <label class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Lösenord
                  </label>
                  <div class="relative">
                    <input
                      type="text"
                      class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      placeholder="Ange ditt lösenord"
                      value="mypassword123"
                    />
                    <button
                      type="button"
                      class="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent text-gray-600"
                    >
                      <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                      </svg>
                    </button>
                  </div>
                </div>

                <!-- Submit Button -->
                <button
                  type="button"
                  class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 w-full"
                >
                  <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013 3v1" />
                  </svg>
                  Logga in
                </button>
              </form>
            </div>
          </div>

          <!-- Footer -->
          <div class="text-center mt-8 text-sm text-gray-500">
            <p>&copy; 2024 Östergötlands Stadsmission. Alla rättigheter förbehållna.</p>
          </div>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Shows the login form with password visibility toggled on, demonstrating the password reveal functionality.',
      },
    },
  },
};
