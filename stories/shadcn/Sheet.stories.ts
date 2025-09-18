import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';
import {
  Menu,
  X,
  Settings,
  User,
  Bell,
  CreditCard,
  ShoppingCart,
  Filter,
  Search,
  Plus,
  Edit,
  Save,
  Mail,
  Phone,
  MapPin,
} from 'lucide-vue-next';
import Sheet from '@/ui/sheet/Sheet.vue';
import SheetContent from '@/ui/sheet/SheetContent.vue';
import SheetDescription from '@/ui/sheet/SheetDescription.vue';
import SheetFooter from '@/ui/sheet/SheetFooter.vue';
import SheetHeader from '@/ui/sheet/SheetHeader.vue';
import SheetTitle from '@/ui/sheet/SheetTitle.vue';
import SheetTrigger from '@/ui/sheet/SheetTrigger.vue';
import SheetClose from '@/ui/sheet/SheetClose.vue';
import Button from '@/ui/button/Button.vue';
import Input from '@/ui/input/Input.vue';
import Label from '@/ui/label/Label.vue';
import Textarea from '@/ui/textarea/Textarea.vue';
import Separator from '@/ui/separator/Separator.vue';

const meta: Meta<typeof Sheet> = {
  title: 'Shadcn/Sheet',
  component: Sheet,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A styled sheet component for displaying side panels and drawers with various positions and content.',
      },
    },
  },
  argTypes: {
    open: {
      control: 'boolean',
      description: 'Whether the sheet is open',
    },
    modal: {
      control: 'boolean',
      description: 'Whether the sheet is modal',
    },
  },
  args: {
    modal: true,
  },
};

export default meta;
type Story = StoryObj<typeof Sheet>;

export const Default: Story = {
  render: args => ({
    components: {
      Sheet,
      SheetContent,
      SheetDescription,
      SheetFooter,
      SheetHeader,
      SheetTitle,
      SheetTrigger,
      SheetClose,
      Button,
      Menu,
    },
    setup() {
      return { args, Menu };
    },
    template: `
      <Sheet v-bind="args">
        <SheetTrigger as-child>
          <Button variant="outline">
            <Menu class="h-4 w-4 mr-2" />
            Open Sheet
          </Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Edit profile</SheetTitle>
            <SheetDescription>
              Make changes to your profile here. Click save when you're done.
            </SheetDescription>
          </SheetHeader>
          <div class="grid gap-4 py-4">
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
          <SheetFooter>
            <SheetClose as-child>
              <Button type="submit">Save changes</Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    `,
  }),
};

export const LeftSide: Story = {
  render: args => ({
    components: {
      Sheet,
      SheetContent,
      SheetDescription,
      SheetHeader,
      SheetTitle,
      SheetTrigger,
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
      <Sheet v-bind="args">
        <SheetTrigger as-child>
          <Button variant="outline">
            <Menu class="h-4 w-4 mr-2" />
            Left Panel
          </Button>
        </SheetTrigger>
        <SheetContent side="left" class="w-80">
          <SheetHeader>
            <SheetTitle>Navigation</SheetTitle>
            <SheetDescription>
              Quick access to main sections
            </SheetDescription>
          </SheetHeader>
          <div class="py-4">
            <nav class="space-y-2">
              <a href="#" class="flex items-center space-x-3 rounded-lg px-3 py-2 hover:bg-accent">
                <User class="h-5 w-5" />
                <span>Profile</span>
              </a>
              <a href="#" class="flex items-center space-x-3 rounded-lg px-3 py-2 hover:bg-accent">
                <Settings class="h-5 w-5" />
                <span>Settings</span>
              </a>
              <a href="#" class="flex items-center space-x-3 rounded-lg px-3 py-2 hover:bg-accent">
                <Bell class="h-5 w-5" />
                <span>Notifications</span>
              </a>
              <a href="#" class="flex items-center space-x-3 rounded-lg px-3 py-2 hover:bg-accent">
                <CreditCard class="h-5 w-5" />
                <span>Billing</span>
              </a>
            </nav>
          </div>
        </SheetContent>
      </Sheet>
    `,
  }),
};

export const TopSide: Story = {
  render: args => ({
    components: {
      Sheet,
      SheetContent,
      SheetDescription,
      SheetHeader,
      SheetTitle,
      SheetTrigger,
      Button,
      Bell,
    },
    setup() {
      const notifications = [
        {
          id: 1,
          title: 'New message',
          description: 'You have a new message from John',
          time: '2m ago',
        },
        {
          id: 2,
          title: 'Update available',
          description: 'A new version is available for download',
          time: '1h ago',
        },
        {
          id: 3,
          title: 'Payment received',
          description: 'Your subscription has been renewed',
          time: '3h ago',
        },
      ];

      return { args, Bell, notifications };
    },
    template: `
      <Sheet v-bind="args">
        <SheetTrigger as-child>
          <Button variant="outline">
            <Bell class="h-4 w-4 mr-2" />
            Notifications
          </Button>
        </SheetTrigger>
        <SheetContent side="top" class="h-80">
          <SheetHeader>
            <SheetTitle>Notifications</SheetTitle>
            <SheetDescription>
              Recent activity and updates
            </SheetDescription>
          </SheetHeader>
          <div class="py-4 space-y-4">
            <div v-for="notification in notifications" :key="notification.id" class="border rounded-lg p-4">
              <div class="flex justify-between items-start">
                <div>
                  <h4 class="font-medium">{{ notification.title }}</h4>
                  <p class="text-sm text-muted-foreground mt-1">{{ notification.description }}</p>
                </div>
                <span class="text-xs text-muted-foreground">{{ notification.time }}</span>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    `,
  }),
};

export const BottomSide: Story = {
  render: args => ({
    components: {
      Sheet,
      SheetContent,
      SheetDescription,
      SheetFooter,
      SheetHeader,
      SheetTitle,
      SheetTrigger,
      SheetClose,
      Button,
      ShoppingCart,
    },
    setup() {
      const cartItems = [
        { id: 1, name: 'Wireless Headphones', price: 99.99, quantity: 1 },
        { id: 2, name: 'USB-C Cable', price: 19.99, quantity: 2 },
        { id: 3, name: 'Phone Case', price: 24.99, quantity: 1 },
      ];

      const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

      return { args, ShoppingCart, cartItems, total };
    },
    template: `
      <Sheet v-bind="args">
        <SheetTrigger as-child>
          <Button variant="outline">
            <ShoppingCart class="h-4 w-4 mr-2" />
            Shopping Cart ({{ cartItems.length }})
          </Button>
        </SheetTrigger>
        <SheetContent side="bottom" class="h-80">
          <SheetHeader>
            <SheetTitle>Shopping Cart</SheetTitle>
            <SheetDescription>
              Review your items before checkout
            </SheetDescription>
          </SheetHeader>
          <div class="py-4 flex-1 overflow-auto">
            <div class="space-y-4">
              <div v-for="item in cartItems" :key="item.id" class="flex justify-between items-center py-2">
                <div>
                  <h4 class="font-medium">{{ item.name }}</h4>
                  <p class="text-sm text-muted-foreground">Qty: {{ item.quantity }}</p>
                </div>
                <span class="font-medium">\${{ (item.price * item.quantity).toFixed(2) }}</span>
              </div>
            </div>
          </div>
          <div class="border-t pt-4">
            <div class="flex justify-between items-center mb-4">
              <span class="font-medium">Total: \${{ total.toFixed(2) }}</span>
            </div>
            <SheetFooter>
              <SheetClose as-child>
                <Button class="w-full">Proceed to Checkout</Button>
              </SheetClose>
            </SheetFooter>
          </div>
        </SheetContent>
      </Sheet>
    `,
  }),
};

export const ContactForm: Story = {
  render: args => ({
    components: {
      Sheet,
      SheetContent,
      SheetDescription,
      SheetFooter,
      SheetHeader,
      SheetTitle,
      SheetTrigger,
      SheetClose,
      Button,
      Input,
      Label,
      Textarea,
      Plus,
      Mail,
      Phone,
      MapPin,
    },
    setup() {
      const name = ref('');
      const email = ref('');
      const phone = ref('');
      const message = ref('');

      return { args, Plus, Mail, Phone, MapPin, name, email, phone, message };
    },
    template: `
      <Sheet v-bind="args">
        <SheetTrigger as-child>
          <Button>
            <Plus class="h-4 w-4 mr-2" />
            Add Contact
          </Button>
        </SheetTrigger>
        <SheetContent class="w-96">
          <SheetHeader>
            <SheetTitle>Add New Contact</SheetTitle>
            <SheetDescription>
              Fill in the contact information below
            </SheetDescription>
          </SheetHeader>
          <div class="space-y-6 py-4">
            <div class="space-y-2">
              <Label for="contact-name" class="flex items-center gap-2">
                <Mail class="h-4 w-4" />
                Full Name
              </Label>
              <Input id="contact-name" v-model="name" placeholder="Enter full name" />
            </div>
            
            <div class="space-y-2">
              <Label for="contact-email" class="flex items-center gap-2">
                <Mail class="h-4 w-4" />
                Email Address
              </Label>
              <Input id="contact-email" v-model="email" type="email" placeholder="Enter email address" />
            </div>
            
            <div class="space-y-2">
              <Label for="contact-phone" class="flex items-center gap-2">
                <Phone class="h-4 w-4" />
                Phone Number
              </Label>
              <Input id="contact-phone" v-model="phone" placeholder="Enter phone number" />
            </div>
            
            <div class="space-y-2">
              <Label for="contact-message">Notes</Label>
              <Textarea 
                id="contact-message" 
                v-model="message" 
                placeholder="Add any additional notes..."
                rows="4"
              />
            </div>
          </div>
          <SheetFooter class="gap-2">
            <SheetClose as-child>
              <Button variant="outline">Cancel</Button>
            </SheetClose>
            <SheetClose as-child>
              <Button>Save Contact</Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    `,
  }),
};

export const FilterPanel: Story = {
  render: args => ({
    components: {
      Sheet,
      SheetContent,
      SheetDescription,
      SheetFooter,
      SheetHeader,
      SheetTitle,
      SheetTrigger,
      SheetClose,
      Button,
      Label,
      Separator,
      Filter,
    },
    setup() {
      const filters = ref({
        category: 'all',
        priceRange: 'all',
        rating: 'all',
        inStock: false,
        onSale: false,
      });

      return { args, Filter, filters };
    },
    template: `
      <Sheet v-bind="args">
        <SheetTrigger as-child>
          <Button variant="outline">
            <Filter class="h-4 w-4 mr-2" />
            Filters
          </Button>
        </SheetTrigger>
        <SheetContent side="left" class="w-80">
          <SheetHeader>
            <SheetTitle>Filter Products</SheetTitle>
            <SheetDescription>
              Narrow down your search results
            </SheetDescription>
          </SheetHeader>
          <div class="space-y-6 py-4">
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
              <Label class="text-sm font-medium">Rating</Label>
              <select v-model="filters.rating" class="w-full h-9 rounded-md border px-3 text-sm">
                <option value="all">Any Rating</option>
                <option value="4+">4+ Stars</option>
                <option value="3+">3+ Stars</option>
                <option value="2+">2+ Stars</option>
              </select>
            </div>
            
            <Separator />
            
            <div class="space-y-3">
              <Label class="text-sm font-medium">Availability</Label>
              <div class="space-y-2">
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
          </div>
          <SheetFooter class="gap-2">
            <Button variant="outline" class="flex-1">Reset</Button>
            <SheetClose as-child>
              <Button class="flex-1">Apply Filters</Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    `,
  }),
};

export const SearchPanel: Story = {
  render: args => ({
    components: {
      Sheet,
      SheetContent,
      SheetDescription,
      SheetHeader,
      SheetTitle,
      SheetTrigger,
      Button,
      Input,
      Search,
    },
    setup() {
      const searchQuery = ref('');
      const recentSearches = ref([
        'Vue.js components',
        'Tailwind CSS',
        'TypeScript tutorial',
        'React hooks',
        'Node.js express',
      ]);

      const popularSearches = ref([
        'JavaScript',
        'CSS Grid',
        'API design',
        'Database',
        'Authentication',
      ]);

      return { args, Search, searchQuery, recentSearches, popularSearches };
    },
    template: `
      <Sheet v-bind="args">
        <SheetTrigger as-child>
          <Button variant="outline" class="w-64 justify-start">
            <Search class="h-4 w-4 mr-2" />
            Search...
          </Button>
        </SheetTrigger>
        <SheetContent side="top" class="h-96">
          <SheetHeader>
            <SheetTitle>Search</SheetTitle>
            <SheetDescription>
              Find what you're looking for
            </SheetDescription>
          </SheetHeader>
          <div class="py-4">
            <div class="mb-6">
              <Input 
                v-model="searchQuery" 
                placeholder="Type to search..."
                class="w-full"
                autofocus
              />
            </div>
            
            <div class="grid md:grid-cols-2 gap-6">
              <div>
                <h3 class="font-medium mb-3">Recent Searches</h3>
                <ul class="space-y-2">
                  <li v-for="search in recentSearches" :key="search">
                    <button class="text-sm text-muted-foreground hover:text-foreground">
                      {{ search }}
                    </button>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 class="font-medium mb-3">Popular Searches</h3>
                <ul class="space-y-2">
                  <li v-for="search in popularSearches" :key="search">
                    <button class="text-sm text-muted-foreground hover:text-foreground">
                      {{ search }}
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    `,
  }),
};
