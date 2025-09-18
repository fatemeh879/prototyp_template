import type { Preview } from '@storybook/vue3-vite';
import { createRouter, createWebHistory } from 'vue-router';
import { setup } from '@storybook/vue3';
import '@/assets/styles/main.css';

// Create a mock router for all stories
const mockRouter = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: { template: '<div>Home</div>' } },
    { path: '/dashboard', component: { template: '<div>Dashboard</div>' } },
    { path: '/settings', component: { template: '<div>Settings</div>' } },
    { path: '/settings/users', component: { template: '<div>Users</div>' } },
    { path: '/settings/company-settings', component: { template: '<div>Company Settings</div>' } },
  ],
});

// Setup Vue plugins globally for all stories
setup(app => {
  app.use(mockRouter);
});

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'light',
      values: [
        {
          name: 'light',
          value: '#ffffff',
        },
        {
          name: 'dark',
          value: '#333333',
        },
      ],
    },
  },
};

export default preview;
