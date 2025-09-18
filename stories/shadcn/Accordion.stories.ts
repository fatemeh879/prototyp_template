import type { Meta, StoryObj } from '@storybook/vue3';
import { ChevronDown, Plus, Settings, HelpCircle } from 'lucide-vue-next';
import Accordion from '@/ui/accordion/Accordion.vue';
import AccordionItem from '@/ui/accordion/AccordionItem.vue';
import AccordionTrigger from '@/ui/accordion/AccordionTrigger.vue';
import AccordionContent from '@/ui/accordion/AccordionContent.vue';

const meta: Meta<typeof Accordion> = {
  title: 'Shadcn/Accordion',
  component: Accordion,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A styled accordion component for collapsible content sections with single or multiple item expansion.',
      },
    },
  },
  argTypes: {
    type: {
      control: 'select',
      options: ['single', 'multiple'],
      description: 'Whether single or multiple items can be opened',
    },
    collapsible: {
      control: 'boolean',
      description: 'Whether items can be collapsed',
    },
  },
  args: {
    type: 'single',
    collapsible: true,
  },
};

export default meta;
type Story = StoryObj<typeof Accordion>;

export const Default: Story = {
  render: args => ({
    components: { Accordion, AccordionItem, AccordionTrigger, AccordionContent },
    setup() {
      return { args };
    },
    template: `
      <Accordion v-bind="args" class="w-full max-w-md">
        <AccordionItem value="item-1">
          <AccordionTrigger>Is it accessible?</AccordionTrigger>
          <AccordionContent>
            Yes. It adheres to the WAI-ARIA design pattern.
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="item-2">
          <AccordionTrigger>Is it styled?</AccordionTrigger>
          <AccordionContent>
            Yes. It comes with default styles that matches the other components' aesthetic.
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="item-3">
          <AccordionTrigger>Is it animated?</AccordionTrigger>
          <AccordionContent>
            Yes. It's animated by default, but you can disable it if you prefer.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    `,
  }),
};

export const Multiple: Story = {
  render: args => ({
    components: { Accordion, AccordionItem, AccordionTrigger, AccordionContent },
    setup() {
      return { args };
    },
    template: `
      <Accordion v-bind="args" type="multiple" class="w-full max-w-md">
        <AccordionItem value="features">
          <AccordionTrigger>Features</AccordionTrigger>
          <AccordionContent>
            <ul class="list-disc list-inside space-y-1">
              <li>Fully accessible</li>
              <li>Keyboard navigation</li>
              <li>Customizable styling</li>
              <li>Animation support</li>
            </ul>
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="installation">
          <AccordionTrigger>Installation</AccordionTrigger>
          <AccordionContent>
            <code class="bg-muted px-2 py-1 rounded text-sm">npm install @radix-ui/vue-accordion</code>
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="usage">
          <AccordionTrigger>Usage</AccordionTrigger>
          <AccordionContent>
            Import the components and use them in your Vue templates.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    `,
  }),
};

export const FAQ: Story = {
  render: args => ({
    components: { Accordion, AccordionItem, AccordionTrigger, AccordionContent, HelpCircle },
    setup() {
      const faqs = [
        {
          question: 'What payment methods do you accept?',
          answer:
            'We accept all major credit cards, PayPal, Apple Pay, and Google Pay. You can also pay by bank transfer for enterprise customers.',
        },
        {
          question: 'How long does shipping take?',
          answer:
            'Standard shipping takes 3-5 business days within the US. Express shipping is available for 1-2 business days. International shipping varies by location.',
        },
        {
          question: 'What is your return policy?',
          answer:
            'We offer a 30-day money-back guarantee. Items must be returned in original condition with all packaging and accessories.',
        },
        {
          question: 'Do you offer customer support?',
          answer:
            'Yes! Our customer support team is available 24/7 via chat, email, and phone. Premium customers get priority support.',
        },
      ];

      return { args, faqs, HelpCircle };
    },
    template: `
      <div class="w-full max-w-2xl space-y-4">
        <div class="text-center space-y-2">
          <div class="flex items-center justify-center gap-2">
            <HelpCircle class="h-6 w-6" />
            <h2 class="text-2xl font-bold">Frequently Asked Questions</h2>
          </div>
          <p class="text-muted-foreground">Find answers to common questions about our service</p>
        </div>
        
        <Accordion v-bind="args" class="w-full">
          <AccordionItem v-for="(faq, index) in faqs" :key="index" :value="\`item-\${index}\`">
            <AccordionTrigger class="text-left">{{ faq.question }}</AccordionTrigger>
            <AccordionContent class="text-muted-foreground">
              {{ faq.answer }}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    `,
  }),
};

export const SettingsExample: Story = {
  render: args => ({
    components: { Accordion, AccordionItem, AccordionTrigger, AccordionContent, Settings, Plus },
    setup() {
      return { args, Settings, Plus };
    },
    template: `
      <div class="w-full max-w-lg">
        <div class="mb-4 flex items-center gap-2">
          <Settings class="h-5 w-5" />
          <h3 class="text-lg font-semibold">Account Settings</h3>
        </div>
        
        <Accordion v-bind="args" type="multiple" class="w-full">
          <AccordionItem value="profile">
            <AccordionTrigger>Profile Information</AccordionTrigger>
            <AccordionContent class="space-y-4">
              <div class="grid grid-cols-2 gap-4">
                <div class="space-y-2">
                  <label class="text-sm font-medium">First Name</label>
                  <input class="w-full px-3 py-2 border rounded-md text-sm" value="John" />
                </div>
                <div class="space-y-2">
                  <label class="text-sm font-medium">Last Name</label>
                  <input class="w-full px-3 py-2 border rounded-md text-sm" value="Doe" />
                </div>
              </div>
              <div class="space-y-2">
                <label class="text-sm font-medium">Email</label>
                <input class="w-full px-3 py-2 border rounded-md text-sm" value="john@example.com" />
              </div>
              <button class="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm">
                Save Changes
              </button>
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="notifications">
            <AccordionTrigger>Notification Preferences</AccordionTrigger>
            <AccordionContent class="space-y-4">
              <div class="space-y-3">
                <label class="flex items-center space-x-2">
                  <input type="checkbox" checked />
                  <span class="text-sm">Email notifications</span>
                </label>
                <label class="flex items-center space-x-2">
                  <input type="checkbox" />
                  <span class="text-sm">SMS notifications</span>
                </label>
                <label class="flex items-center space-x-2">
                  <input type="checkbox" checked />
                  <span class="text-sm">Push notifications</span>
                </label>
              </div>
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="privacy">
            <AccordionTrigger>Privacy & Security</AccordionTrigger>
            <AccordionContent class="space-y-4">
              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <span class="text-sm">Two-factor authentication</span>
                  <button class="px-3 py-1 border rounded text-sm">Enable</button>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm">Profile visibility</span>
                  <select class="px-3 py-1 border rounded text-sm">
                    <option>Public</option>
                    <option>Private</option>
                  </select>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm">Data export</span>
                  <button class="px-3 py-1 border rounded text-sm">Download</button>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    `,
  }),
};
