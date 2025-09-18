import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';
import { Settings, Calendar, User, MapPin, Star, Share2, Plus, Filter } from 'lucide-vue-next';
import Popover from '@/ui/popover/Popover.vue';
import PopoverContent from '@/ui/popover/PopoverContent.vue';
import PopoverTrigger from '@/ui/popover/PopoverTrigger.vue';
import Button from '@/ui/button/Button.vue';
import Input from '@/ui/input/Input.vue';
import Label from '@/ui/label/Label.vue';
import Separator from '@/ui/separator/Separator.vue';

const meta: Meta<typeof Popover> = {
  title: 'Shadcn/Popover',
  component: Popover,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A styled popover component for displaying contextual content in a floating panel.',
      },
    },
  },
  argTypes: {
    open: {
      control: 'boolean',
      description: 'Whether the popover is open',
    },
    modal: {
      control: 'boolean',
      description: 'Whether the popover is modal',
    },
  },
  args: {
    modal: false,
  },
};

export default meta;
type Story = StoryObj<typeof Popover>;

export const Default: Story = {
  render: args => ({
    components: { Popover, PopoverContent, PopoverTrigger, Button },
    setup() {
      return { args };
    },
    template: `
      <Popover v-bind="args">
        <PopoverTrigger as-child>
          <Button variant="outline">Open popover</Button>
        </PopoverTrigger>
        <PopoverContent class="w-80">
          <div class="grid gap-4">
            <div class="space-y-2">
              <h4 class="font-medium leading-none">Dimensions</h4>
              <p class="text-sm text-muted-foreground">
                Set the dimensions for the layer.
              </p>
            </div>
            <div class="grid gap-2">
              <div class="grid grid-cols-3 items-center gap-4">
                <label for="width">Width</label>
                <input
                  id="width"
                  defaultValue="100%"
                  class="col-span-2 h-8 rounded-md border px-3 text-sm"
                />
              </div>
              <div class="grid grid-cols-3 items-center gap-4">
                <label for="maxWidth">Max. width</label>
                <input
                  id="maxWidth"
                  defaultValue="300px"
                  class="col-span-2 h-8 rounded-md border px-3 text-sm"
                />
              </div>
              <div class="grid grid-cols-3 items-center gap-4">
                <label for="height">Height</label>
                <input
                  id="height"
                  defaultValue="25px"
                  class="col-span-2 h-8 rounded-md border px-3 text-sm"
                />
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    `,
  }),
};

export const UserProfile: Story = {
  render: args => ({
    components: { Popover, PopoverContent, PopoverTrigger, Button, User, MapPin, Calendar },
    setup() {
      return { args, User, MapPin, Calendar };
    },
    template: `
      <Popover v-bind="args">
        <PopoverTrigger as-child>
          <Button variant="ghost" class="h-8 w-8 rounded-full">
            <div class="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
              <User class="h-4 w-4" />
            </div>
          </Button>
        </PopoverTrigger>
        <PopoverContent class="w-80">
          <div class="space-y-4">
            <div class="flex items-center space-x-4">
              <div class="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                <User class="h-6 w-6" />
              </div>
              <div>
                <h4 class="font-semibold">John Doe</h4>
                <p class="text-sm text-muted-foreground">Software Engineer</p>
              </div>
            </div>
            <Separator />
            <div class="space-y-3">
              <div class="flex items-center space-x-2 text-sm">
                <MapPin class="h-4 w-4" />
                <span>San Francisco, CA</span>
              </div>
              <div class="flex items-center space-x-2 text-sm">
                <Calendar class="h-4 w-4" />
                <span>Joined March 2023</span>
              </div>
            </div>
            <div class="flex space-x-2">
              <Button size="sm" class="flex-1">Follow</Button>
              <Button size="sm" variant="outline" class="flex-1">Message</Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    `,
  }),
};

export const SettingsPopover: Story = {
  render: args => ({
    components: { Popover, PopoverContent, PopoverTrigger, Button, Settings, Label },
    setup() {
      const notifications = ref(true);
      const autoSave = ref(false);
      const theme = ref('light');

      return { args, Settings, notifications, autoSave, theme };
    },
    template: `
      <Popover v-bind="args">
        <PopoverTrigger as-child>
          <Button variant="outline" size="icon">
            <Settings class="h-4 w-4" />
          </Button>
        </PopoverTrigger>
        <PopoverContent class="w-80">
          <div class="space-y-4">
            <div class="space-y-2">
              <h4 class="font-medium leading-none">Settings</h4>
              <p class="text-sm text-muted-foreground">
                Configure your preferences
              </p>
            </div>
            <div class="space-y-4">
              <div class="flex items-center space-x-2">
                <input 
                  id="notifications" 
                  type="checkbox" 
                  v-model="notifications"
                  class="rounded"
                />
                <Label for="notifications" class="text-sm">Enable notifications</Label>
              </div>
              <div class="flex items-center space-x-2">
                <input 
                  id="autosave" 
                  type="checkbox" 
                  v-model="autoSave"
                  class="rounded"
                />
                <Label for="autosave" class="text-sm">Auto-save documents</Label>
              </div>
              <div class="space-y-2">
                <Label for="theme" class="text-sm">Theme</Label>
                <select 
                  id="theme"
                  v-model="theme"
                  class="w-full h-8 rounded-md border px-3 text-sm"
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                  <option value="system">System</option>
                </select>
              </div>
            </div>
            <div class="flex justify-end space-x-2">
              <Button variant="outline" size="sm">Cancel</Button>
              <Button size="sm">Save</Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    `,
  }),
};

export const ShareButton: Story = {
  render: args => ({
    components: { Popover, PopoverContent, PopoverTrigger, Button, Share2, Input, Label },
    setup() {
      const shareUrl = ref('https://example.com/shared-document');

      const copyToClipboard = () => {
        navigator.clipboard.writeText(shareUrl.value);
      };

      return { args, Share2, shareUrl, copyToClipboard };
    },
    template: `
      <Popover v-bind="args">
        <PopoverTrigger as-child>
          <Button>
            <Share2 class="h-4 w-4 mr-2" />
            Share
          </Button>
        </PopoverTrigger>
        <PopoverContent class="w-80">
          <div class="space-y-4">
            <div class="space-y-2">
              <h4 class="font-medium">Share this document</h4>
              <p class="text-sm text-muted-foreground">
                Anyone with the link can view this document.
              </p>
            </div>
            <div class="flex space-x-2">
              <Input v-model="shareUrl" class="flex-1" readonly />
              <Button @click="copyToClipboard" size="sm">Copy</Button>
            </div>
            <div class="space-y-2">
              <div class="text-sm font-medium">Share via</div>
              <div class="flex space-x-2">
                <Button variant="outline" size="sm">Email</Button>
                <Button variant="outline" size="sm">Twitter</Button>
                <Button variant="outline" size="sm">LinkedIn</Button>
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    `,
  }),
};

export const AddToCollection: Story = {
  render: args => ({
    components: { Popover, PopoverContent, PopoverTrigger, Button, Plus, Star },
    setup() {
      const collections = ref([
        { id: 1, name: 'Favorites', count: 12 },
        { id: 2, name: 'Work Projects', count: 8 },
        { id: 3, name: 'Personal', count: 5 },
      ]);

      const selectedCollections = ref(new Set());

      const toggleCollection = (id: number) => {
        if (selectedCollections.value.has(id)) {
          selectedCollections.value.delete(id);
        } else {
          selectedCollections.value.add(id);
        }
      };

      return { args, Plus, Star, collections, selectedCollections, toggleCollection };
    },
    template: `
      <Popover v-bind="args">
        <PopoverTrigger as-child>
          <Button variant="outline">
            <Plus class="h-4 w-4 mr-2" />
            Add to Collection
          </Button>
        </PopoverTrigger>
        <PopoverContent class="w-72">
          <div class="space-y-4">
            <div class="space-y-2">
              <h4 class="font-medium">Add to Collection</h4>
              <p class="text-sm text-muted-foreground">
                Select collections to add this item to.
              </p>
            </div>
            <div class="space-y-2">
              <div 
                v-for="collection in collections" 
                :key="collection.id"
                class="flex items-center space-x-3 p-2 rounded hover:bg-muted cursor-pointer"
                @click="toggleCollection(collection.id)"
              >
                <input 
                  type="checkbox" 
                  :checked="selectedCollections.has(collection.id)"
                  class="rounded"
                />
                <div class="flex-1 flex items-center space-x-2">
                  <Star class="h-4 w-4" />
                  <span class="text-sm font-medium">{{ collection.name }}</span>
                </div>
                <span class="text-xs text-muted-foreground">{{ collection.count }} items</span>
              </div>
            </div>
            <Separator />
            <div class="flex justify-between">
              <Button variant="outline" size="sm">New Collection</Button>
              <Button size="sm">Add Selected</Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    `,
  }),
};

export const FilterMenu: Story = {
  render: args => ({
    components: { Popover, PopoverContent, PopoverTrigger, Button, Filter, Label, Separator },
    setup() {
      const filters = ref({
        status: 'all',
        priority: 'all',
        assignee: 'all',
        dateRange: '7d',
      });

      return { args, Filter, filters };
    },
    template: `
      <Popover v-bind="args">
        <PopoverTrigger as-child>
          <Button variant="outline">
            <Filter class="h-4 w-4 mr-2" />
            Filters
          </Button>
        </PopoverTrigger>
        <PopoverContent class="w-80">
          <div class="space-y-4">
            <div class="space-y-2">
              <h4 class="font-medium">Filter Options</h4>
              <p class="text-sm text-muted-foreground">
                Refine your search results
              </p>
            </div>
            
            <div class="space-y-4">
              <div class="space-y-2">
                <Label class="text-sm font-medium">Status</Label>
                <select v-model="filters.status" class="w-full h-8 rounded-md border px-3 text-sm">
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="completed">Completed</option>
                  <option value="pending">Pending</option>
                </select>
              </div>
              
              <div class="space-y-2">
                <Label class="text-sm font-medium">Priority</Label>
                <select v-model="filters.priority" class="w-full h-8 rounded-md border px-3 text-sm">
                  <option value="all">All Priorities</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
              
              <div class="space-y-2">
                <Label class="text-sm font-medium">Date Range</Label>
                <select v-model="filters.dateRange" class="w-full h-8 rounded-md border px-3 text-sm">
                  <option value="7d">Last 7 days</option>
                  <option value="30d">Last 30 days</option>
                  <option value="90d">Last 90 days</option>
                  <option value="1y">Last year</option>
                </select>
              </div>
            </div>
            
            <Separator />
            
            <div class="flex justify-between">
              <Button variant="outline" size="sm">Reset</Button>
              <Button size="sm">Apply Filters</Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    `,
  }),
};

export const ColorPicker: Story = {
  render: args => ({
    components: { Popover, PopoverContent, PopoverTrigger, Button },
    setup() {
      const selectedColor = ref('#3b82f6');
      const colors = [
        '#ef4444',
        '#f97316',
        '#f59e0b',
        '#eab308',
        '#84cc16',
        '#22c55e',
        '#10b981',
        '#14b8a6',
        '#06b6d4',
        '#0ea5e9',
        '#3b82f6',
        '#6366f1',
        '#8b5cf6',
        '#a855f7',
        '#d946ef',
        '#ec4899',
        '#f43f5e',
      ];

      return { args, selectedColor, colors };
    },
    template: `
      <Popover v-bind="args">
        <PopoverTrigger as-child>
          <Button variant="outline" class="w-fit">
            <div 
              class="w-4 h-4 rounded border mr-2"
              :style="{ backgroundColor: selectedColor }"
            ></div>
            Color
          </Button>
        </PopoverTrigger>
        <PopoverContent class="w-64">
          <div class="space-y-4">
            <div class="space-y-2">
              <h4 class="font-medium">Pick a color</h4>
              <div class="flex items-center space-x-2">
                <div 
                  class="w-8 h-8 rounded border"
                  :style="{ backgroundColor: selectedColor }"
                ></div>
                <input 
                  v-model="selectedColor"
                  class="flex-1 h-8 rounded-md border px-3 text-sm font-mono"
                  placeholder="#000000"
                />
              </div>
            </div>
            <div class="grid grid-cols-6 gap-2">
              <button
                v-for="color in colors"
                :key="color"
                @click="selectedColor = color"
                class="w-8 h-8 rounded border-2 hover:scale-110 transition-transform"
                :class="selectedColor === color ? 'border-ring' : 'border-transparent'"
                :style="{ backgroundColor: color }"
              ></button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    `,
  }),
};
