import type { Meta, StoryObj } from '@storybook/vue3';
import { Info, HelpCircle, Settings, Calendar, Star, Plus, Edit, Trash2 } from 'lucide-vue-next';
import Tooltip from '@/ui/tooltip/Tooltip.vue';
import TooltipContent from '@/ui/tooltip/TooltipContent.vue';
import TooltipProvider from '@/ui/tooltip/TooltipProvider.vue';
import TooltipTrigger from '@/ui/tooltip/TooltipTrigger.vue';
import Button from '@/ui/button/Button.vue';

const meta: Meta<typeof Tooltip> = {
  title: 'Shadcn/Tooltip',
  component: Tooltip,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A styled tooltip component for displaying additional information on hover or focus.',
      },
    },
  },
  argTypes: {
    delayDuration: {
      control: 'number',
      description: 'Delay before tooltip appears (ms)',
    },
    skipDelayDuration: {
      control: 'number',
      description: 'Skip delay duration (ms)',
    },
  },
  args: {
    delayDuration: 700,
    skipDelayDuration: 300,
  },
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

export const Default: Story = {
  render: args => ({
    components: { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, Button },
    setup() {
      return { args };
    },
    template: `
      <TooltipProvider>
        <Tooltip v-bind="args">
          <TooltipTrigger as-child>
            <Button variant="outline">Hover me</Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Add to library</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    `,
  }),
};

export const WithIcon: Story = {
  render: args => ({
    components: { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, Button, Info },
    setup() {
      return { args, Info };
    },
    template: `
      <TooltipProvider>
        <Tooltip v-bind="args">
          <TooltipTrigger as-child>
            <Button variant="outline" size="icon">
              <Info class="size-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>More information about this feature</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    `,
  }),
};

export const DifferentSides: Story = {
  render: args => ({
    components: { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, Button },
    setup() {
      return { args };
    },
    template: `
      <TooltipProvider>
        <div class="flex gap-4">
          <Tooltip v-bind="args">
            <TooltipTrigger as-child>
              <Button variant="outline">Top</Button>
            </TooltipTrigger>
            <TooltipContent side="top">
              <p>Tooltip on top</p>
            </TooltipContent>
          </Tooltip>
          
          <Tooltip v-bind="args">
            <TooltipTrigger as-child>
              <Button variant="outline">Right</Button>
            </TooltipTrigger>
            <TooltipContent side="right">
              <p>Tooltip on right</p>
            </TooltipContent>
          </Tooltip>
          
          <Tooltip v-bind="args">
            <TooltipTrigger as-child>
              <Button variant="outline">Bottom</Button>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              <p>Tooltip on bottom</p>
            </TooltipContent>
          </Tooltip>
          
          <Tooltip v-bind="args">
            <TooltipTrigger as-child>
              <Button variant="outline">Left</Button>
            </TooltipTrigger>
            <TooltipContent side="left">
              <p>Tooltip on left</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </TooltipProvider>
    `,
  }),
};

export const ActionButtons: Story = {
  render: args => ({
    components: {
      Tooltip,
      TooltipContent,
      TooltipProvider,
      TooltipTrigger,
      Button,
      Edit,
      Trash2,
      Star,
      Plus,
      Settings,
    },
    setup() {
      return { args, Edit, Trash2, Star, Plus, Settings };
    },
    template: `
      <TooltipProvider>
        <div class="flex gap-2">
          <Tooltip v-bind="args">
            <TooltipTrigger as-child>
              <Button variant="outline" size="icon">
                <Plus class="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Add new item</p>
            </TooltipContent>
          </Tooltip>
          
          <Tooltip v-bind="args">
            <TooltipTrigger as-child>
              <Button variant="outline" size="icon">
                <Edit class="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Edit this item</p>
            </TooltipContent>
          </Tooltip>
          
          <Tooltip v-bind="args">
            <TooltipTrigger as-child>
              <Button variant="outline" size="icon">
                <Star class="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Mark as favorite</p>
            </TooltipContent>
          </Tooltip>
          
          <Tooltip v-bind="args">
            <TooltipTrigger as-child>
              <Button variant="outline" size="icon">
                <Settings class="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Open settings</p>
            </TooltipContent>
          </Tooltip>
          
          <Tooltip v-bind="args">
            <TooltipTrigger as-child>
              <Button variant="outline" size="icon">
                <Trash2 class="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Delete item</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </TooltipProvider>
    `,
  }),
};

export const WithKeyboardShortcut: Story = {
  render: args => ({
    components: { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, Button },
    setup() {
      return { args };
    },
    template: `
      <TooltipProvider>
        <div class="flex gap-4">
          <Tooltip v-bind="args">
            <TooltipTrigger as-child>
              <Button variant="outline">Save</Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Save document</p>
              <kbd class="ml-2 px-1.5 py-0.5 text-xs bg-muted rounded">Ctrl+S</kbd>
            </TooltipContent>
          </Tooltip>
          
          <Tooltip v-bind="args">
            <TooltipTrigger as-child>
              <Button variant="outline">Copy</Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Copy to clipboard</p>
              <kbd class="ml-2 px-1.5 py-0.5 text-xs bg-muted rounded">Ctrl+C</kbd>
            </TooltipContent>
          </Tooltip>
          
          <Tooltip v-bind="args">
            <TooltipTrigger as-child>
              <Button variant="outline">Paste</Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Paste from clipboard</p>
              <kbd class="ml-2 px-1.5 py-0.5 text-xs bg-muted rounded">Ctrl+V</kbd>
            </TooltipContent>
          </Tooltip>
        </div>
      </TooltipProvider>
    `,
  }),
};

export const LongContent: Story = {
  render: args => ({
    components: { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, Button, HelpCircle },
    setup() {
      return { args, HelpCircle };
    },
    template: `
      <TooltipProvider>
        <Tooltip v-bind="args">
          <TooltipTrigger as-child>
            <Button variant="outline" size="icon">
              <HelpCircle class="size-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent class="max-w-xs">
            <p>
              This is a longer tooltip with more detailed information. 
              It can contain multiple sentences and will wrap to fit 
              the maximum width specified.
            </p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    `,
  }),
};

export const DisabledElement: Story = {
  render: args => ({
    components: { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, Button },
    setup() {
      return { args };
    },
    template: `
      <TooltipProvider>
        <div class="flex gap-4">
          <Tooltip v-bind="args">
            <TooltipTrigger as-child>
              <Button variant="outline">Enabled Button</Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>This button is enabled</p>
            </TooltipContent>
          </Tooltip>
          
          <Tooltip v-bind="args">
            <TooltipTrigger as-child>
              <span tabindex="0">
                <Button variant="outline" disabled>Disabled Button</Button>
              </span>
            </TooltipTrigger>
            <TooltipContent>
              <p>This button is disabled. You need permissions to use this feature.</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </TooltipProvider>
    `,
  }),
};

export const CustomDelay: Story = {
  render: args => ({
    components: { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, Button },
    setup() {
      return { args };
    },
    template: `
      <TooltipProvider>
        <div class="flex gap-4">
          <Tooltip v-bind="args" :delayDuration="0">
            <TooltipTrigger as-child>
              <Button variant="outline">No Delay</Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Appears immediately</p>
            </TooltipContent>
          </Tooltip>
          
          <Tooltip v-bind="args" :delayDuration="500">
            <TooltipTrigger as-child>
              <Button variant="outline">Short Delay</Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>500ms delay</p>
            </TooltipContent>
          </Tooltip>
          
          <Tooltip v-bind="args" :delayDuration="1000">
            <TooltipTrigger as-child>
              <Button variant="outline">Long Delay</Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>1000ms delay</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </TooltipProvider>
    `,
  }),
};

export const FormHelp: Story = {
  render: args => ({
    components: {
      Tooltip,
      TooltipContent,
      TooltipProvider,
      TooltipTrigger,
      Button,
      HelpCircle,
      Info,
    },
    setup() {
      return { args, HelpCircle, Info };
    },
    template: `
      <TooltipProvider>
        <div class="space-y-4 max-w-md">
          <div class="flex items-center gap-2">
            <label class="text-sm font-medium">Password</label>
            <Tooltip v-bind="args">
              <TooltipTrigger as-child>
                <Button variant="ghost" size="icon" class="size-4">
                  <HelpCircle class="size-3" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Password must be at least 8 characters long and contain uppercase, lowercase, number, and special character.</p>
              </TooltipContent>
            </Tooltip>
          </div>
          
          <div class="flex items-center gap-2">
            <label class="text-sm font-medium">Email notifications</label>
            <Tooltip v-bind="args">
              <TooltipTrigger as-child>
                <Button variant="ghost" size="icon" class="size-4">
                  <Info class="size-3" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>You'll receive updates about your account activity and important announcements.</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </div>
      </TooltipProvider>
    `,
  }),
};
