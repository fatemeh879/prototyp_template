import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';
import { Menu, X, Plus, Settings, User, Bell, CreditCard, Edit, Save } from 'lucide-vue-next';
import Drawer from '@/ui/drawer/Drawer.vue';
import DrawerContent from '@/ui/drawer/DrawerContent.vue';
import DrawerDescription from '@/ui/drawer/DrawerDescription.vue';
import DrawerFooter from '@/ui/drawer/DrawerFooter.vue';
import DrawerHeader from '@/ui/drawer/DrawerHeader.vue';
import DrawerTitle from '@/ui/drawer/DrawerTitle.vue';
import DrawerTrigger from '@/ui/drawer/DrawerTrigger.vue';
import DrawerClose from '@/ui/drawer/DrawerClose.vue';
import Button from '@/ui/button/Button.vue';
import Input from '@/ui/input/Input.vue';
import Label from '@/ui/label/Label.vue';
import Textarea from '@/ui/textarea/Textarea.vue';
import Separator from '@/ui/separator/Separator.vue';

const meta: Meta<typeof Drawer> = {
  title: 'Shadcn/Drawer',
  component: Drawer,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A styled drawer component for mobile-friendly bottom sheets and overlays with swipe gestures.',
      },
    },
  },
  argTypes: {
    open: {
      control: 'boolean',
      description: 'Whether the drawer is open',
    },
    modal: {
      control: 'boolean',
      description: 'Whether the drawer is modal',
    },
  },
  args: {
    modal: true,
  },
};

export default meta;
type Story = StoryObj<typeof Drawer>;

export const Default: Story = {
  render: args => ({
    components: {
      Drawer,
      DrawerContent,
      DrawerDescription,
      DrawerFooter,
      DrawerHeader,
      DrawerTitle,
      DrawerTrigger,
      DrawerClose,
      Button,
      Menu,
    },
    setup() {
      return { args, Menu };
    },
    template: `
      <Drawer v-bind="args">
        <DrawerTrigger as-child>
          <Button variant="outline">
            <Menu class="h-4 w-4 mr-2" />
            Open Drawer
          </Button>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Edit Profile</DrawerTitle>
            <DrawerDescription>
              Make changes to your profile here. Click save when you're done.
            </DrawerDescription>
          </DrawerHeader>
          <div class="p-4">
            <div class="grid gap-4">
              <div class="grid grid-cols-4 items-center gap-4">
                <label for="name" class="text-right text-sm font-medium">
                  Name
                </label>
                <input
                  id="name"
                  defaultValue="Pedro Duarte"
                  class="col-span-3 flex h-9 w-full rounded-md border px-3 py-1 text-sm"
                />
              </div>
              <div class="grid grid-cols-4 items-center gap-4">
                <label for="username" class="text-right text-sm font-medium">
                  Username
                </label>
                <input
                  id="username"
                  defaultValue="@peduarte"
                  class="col-span-3 flex h-9 w-full rounded-md border px-3 py-1 text-sm"
                />
              </div>
            </div>
          </div>
          <DrawerFooter>
            <Button>Save changes</Button>
            <DrawerClose as-child>
              <Button variant="outline">Cancel</Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    `,
  }),
};

export const MobileMenu: Story = {
  render: args => ({
    components: {
      Drawer,
      DrawerContent,
      DrawerHeader,
      DrawerTitle,
      DrawerTrigger,
      Button,
      Menu,
      User,
      Settings,
      Bell,
      CreditCard,
    },
    setup() {
      return { args, Menu, User, Settings, Bell, CreditCard };
    },
    template: `
      <Drawer v-bind="args">
        <DrawerTrigger as-child>
          <Button variant="outline" size="icon">
            <Menu class="h-4 w-4" />
          </Button>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Menu</DrawerTitle>
          </DrawerHeader>
          <div class="p-4">
            <nav class="space-y-1">
              <a href="#" class="flex items-center space-x-3 rounded-lg px-3 py-3 hover:bg-accent">
                <User class="h-5 w-5" />
                <span class="font-medium">Profile</span>
              </a>
              <a href="#" class="flex items-center space-x-3 rounded-lg px-3 py-3 hover:bg-accent">
                <Settings class="h-5 w-5" />
                <span class="font-medium">Settings</span>
              </a>
              <a href="#" class="flex items-center space-x-3 rounded-lg px-3 py-3 hover:bg-accent">
                <Bell class="h-5 w-5" />
                <span class="font-medium">Notifications</span>
              </a>
              <a href="#" class="flex items-center space-x-3 rounded-lg px-3 py-3 hover:bg-accent">
                <CreditCard class="h-5 w-5" />
                <span class="font-medium">Billing</span>
              </a>
            </nav>
          </div>
        </DrawerContent>
      </Drawer>
    `,
  }),
};

export const ContactForm: Story = {
  render: args => ({
    components: {
      Drawer,
      DrawerContent,
      DrawerDescription,
      DrawerFooter,
      DrawerHeader,
      DrawerTitle,
      DrawerTrigger,
      DrawerClose,
      Button,
      Input,
      Label,
      Textarea,
      Plus,
    },
    setup() {
      const name = ref('');
      const email = ref('');
      const message = ref('');

      return { args, Plus, name, email, message };
    },
    template: `
      <Drawer v-bind="args">
        <DrawerTrigger as-child>
          <Button>
            <Plus class="h-4 w-4 mr-2" />
            Contact Us
          </Button>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Get in Touch</DrawerTitle>
            <DrawerDescription>
              Send us a message and we'll get back to you soon.
            </DrawerDescription>
          </DrawerHeader>
          <div class="p-4 space-y-4">
            <div class="space-y-2">
              <Label for="contact-name">Name</Label>
              <Input id="contact-name" v-model="name" placeholder="Your name" />
            </div>
            
            <div class="space-y-2">
              <Label for="contact-email">Email</Label>
              <Input id="contact-email" v-model="email" type="email" placeholder="your.email@example.com" />
            </div>
            
            <div class="space-y-2">
              <Label for="contact-message">Message</Label>
              <Textarea 
                id="contact-message" 
                v-model="message" 
                placeholder="How can we help you?"
                rows="4"
              />
            </div>
          </div>
          <DrawerFooter>
            <Button>Send Message</Button>
            <DrawerClose as-child>
              <Button variant="outline">Cancel</Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    `,
  }),
};

export const ProductDetails: Story = {
  render: args => ({
    components: {
      Drawer,
      DrawerContent,
      DrawerDescription,
      DrawerFooter,
      DrawerHeader,
      DrawerTitle,
      DrawerTrigger,
      DrawerClose,
      Button,
      Separator,
    },
    setup() {
      const product = {
        name: 'Wireless Headphones',
        price: '$99.99',
        rating: 4.5,
        reviews: 128,
        description:
          'Premium noise-cancelling wireless headphones with 30-hour battery life and crystal-clear audio quality.',
        features: [
          'Active Noise Cancellation',
          '30-hour battery life',
          'Bluetooth 5.0',
          'Quick charge: 10 min = 3 hours',
          'Comfortable over-ear design',
        ],
        colors: ['Black', 'White', 'Silver', 'Blue'],
      };

      const selectedColor = ref('Black');

      return { args, product, selectedColor };
    },
    template: `
      <Drawer v-bind="args">
        <DrawerTrigger as-child>
          <div class="p-4 border rounded-lg cursor-pointer hover:bg-accent">
            <div class="aspect-square bg-muted rounded-lg mb-2"></div>
            <h3 class="font-semibold">{{ product.name }}</h3>
            <p class="text-lg font-bold">{{ product.price }}</p>
          </div>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>{{ product.name }}</DrawerTitle>
            <DrawerDescription>
              {{ product.rating }} ⭐ ({{ product.reviews }} reviews)
            </DrawerDescription>
          </DrawerHeader>
          <div class="p-4 space-y-4">
            <div class="aspect-video bg-muted rounded-lg flex items-center justify-center">
              <span class="text-muted-foreground">Product Image</span>
            </div>
            
            <div class="text-2xl font-bold">{{ product.price }}</div>
            
            <p class="text-muted-foreground">{{ product.description }}</p>
            
            <Separator />
            
            <div>
              <h4 class="font-medium mb-2">Features</h4>
              <ul class="space-y-1">
                <li v-for="feature in product.features" :key="feature" class="text-sm flex items-center">
                  <span class="w-2 h-2 bg-primary rounded-full mr-2"></span>
                  {{ feature }}
                </li>
              </ul>
            </div>
            
            <div>
              <h4 class="font-medium mb-2">Color</h4>
              <div class="flex gap-2">
                <button
                  v-for="color in product.colors"
                  :key="color"
                  @click="selectedColor = color"
                  :class="\`px-3 py-1 rounded border text-sm \${selectedColor === color ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'}\`"
                >
                  {{ color }}
                </button>
              </div>
            </div>
          </div>
          <DrawerFooter>
            <Button class="w-full">Add to Cart</Button>
            <DrawerClose as-child>
              <Button variant="outline">Close</Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    `,
  }),
};

export const FilterDrawer: Story = {
  render: args => ({
    components: {
      Drawer,
      DrawerContent,
      DrawerDescription,
      DrawerFooter,
      DrawerHeader,
      DrawerTitle,
      DrawerTrigger,
      DrawerClose,
      Button,
      Label,
      Separator,
    },
    setup() {
      const filters = ref({
        category: 'all',
        priceRange: 'all',
        brand: 'all',
        inStock: false,
        onSale: false,
        rating: 'all',
      });

      return { args, filters };
    },
    template: `
      <Drawer v-bind="args">
        <DrawerTrigger as-child>
          <Button variant="outline">Filter Products</Button>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Filter Products</DrawerTitle>
            <DrawerDescription>
              Narrow down your search results
            </DrawerDescription>
          </DrawerHeader>
          <div class="p-4 space-y-6 max-h-[60vh] overflow-y-auto">
            <div class="space-y-3">
              <Label class="text-sm font-medium">Category</Label>
              <select v-model="filters.category" class="w-full h-9 rounded-md border px-3 text-sm">
                <option value="all">All Categories</option>
                <option value="electronics">Electronics</option>
                <option value="clothing">Clothing</option>
                <option value="books">Books</option>
                <option value="home">Home & Garden</option>
              </select>
            </div>
            
            <Separator />
            
            <div class="space-y-3">
              <Label class="text-sm font-medium">Price Range</Label>
              <select v-model="filters.priceRange" class="w-full h-9 rounded-md border px-3 text-sm">
                <option value="all">Any Price</option>
                <option value="0-25">$0 - $25</option>
                <option value="25-50">$25 - $50</option>
                <option value="50-100">$50 - $100</option>
                <option value="100+">$100+</option>
              </select>
            </div>
            
            <Separator />
            
            <div class="space-y-3">
              <Label class="text-sm font-medium">Brand</Label>
              <select v-model="filters.brand" class="w-full h-9 rounded-md border px-3 text-sm">
                <option value="all">All Brands</option>
                <option value="apple">Apple</option>
                <option value="samsung">Samsung</option>
                <option value="sony">Sony</option>
                <option value="nike">Nike</option>
              </select>
            </div>
            
            <Separator />
            
            <div class="space-y-3">
              <Label class="text-sm font-medium">Availability & Offers</Label>
              <div class="space-y-3">
                <label class="flex items-center space-x-2">
                  <input type="checkbox" v-model="filters.inStock" class="rounded" />
                  <span class="text-sm">In Stock Only</span>
                </label>
                <label class="flex items-center space-x-2">
                  <input type="checkbox" v-model="filters.onSale" class="rounded" />
                  <span class="text-sm">On Sale</span>
                </label>
              </div>
            </div>
            
            <Separator />
            
            <div class="space-y-3">
              <Label class="text-sm font-medium">Rating</Label>
              <select v-model="filters.rating" class="w-full h-9 rounded-md border px-3 text-sm">
                <option value="all">Any Rating</option>
                <option value="4+">4+ Stars</option>
                <option value="3+">3+ Stars</option>
                <option value="2+">2+ Stars</option>
              </select>
            </div>
          </div>
          <DrawerFooter class="gap-2">
            <Button>Apply Filters</Button>
            <div class="flex gap-2">
              <Button variant="outline" class="flex-1">Reset</Button>
              <DrawerClose as-child>
                <Button variant="outline" class="flex-1">Cancel</Button>
              </DrawerClose>
            </div>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    `,
  }),
};

export const QuickActions: Story = {
  render: args => ({
    components: {
      Drawer,
      DrawerContent,
      DrawerHeader,
      DrawerTitle,
      DrawerTrigger,
      Button,
      Plus,
      Edit,
      Settings,
      User,
    },
    setup() {
      const actions = [
        { icon: Plus, label: 'Create New', description: 'Start a new project or document' },
        { icon: Edit, label: 'Quick Edit', description: 'Make quick edits to existing content' },
        { icon: Settings, label: 'Settings', description: 'Configure your preferences' },
        { icon: User, label: 'Profile', description: 'View and edit your profile' },
      ];

      return { args, Plus, actions };
    },
    template: `
      <Drawer v-bind="args">
        <DrawerTrigger as-child>
          <Button size="lg" class="rounded-full fixed bottom-6 right-6 h-14 w-14">
            <Plus class="h-6 w-6" />
          </Button>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Quick Actions</DrawerTitle>
          </DrawerHeader>
          <div class="p-4 pb-8">
            <div class="grid gap-3">
              <button 
                v-for="action in actions" 
                :key="action.label"
                class="flex items-start space-x-3 p-3 rounded-lg border hover:bg-accent text-left"
              >
                <component :is="action.icon" class="h-5 w-5 mt-0.5" />
                <div>
                  <div class="font-medium">{{ action.label }}</div>
                  <div class="text-sm text-muted-foreground">{{ action.description }}</div>
                </div>
              </button>
            </div>
          </div>
        </DrawerContent>
      </Drawer>
    `,
  }),
};
