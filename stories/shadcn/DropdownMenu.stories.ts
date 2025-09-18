import type { Meta, StoryObj } from '@storybook/vue3';
import {
  MoreHorizontal,
  User,
  Settings,
  LogOut,
  Plus,
  Edit,
  Trash2,
  Copy,
  Share,
  Download,
  Archive,
  Star,
  Heart,
  Flag,
  Shield,
  Crown,
} from 'lucide-vue-next';
import DropdownMenu from '@/ui/dropdown-menu/DropdownMenu.vue';
import DropdownMenuContent from '@/ui/dropdown-menu/DropdownMenuContent.vue';
import DropdownMenuItem from '@/ui/dropdown-menu/DropdownMenuItem.vue';
import DropdownMenuLabel from '@/ui/dropdown-menu/DropdownMenuLabel.vue';
import DropdownMenuSeparator from '@/ui/dropdown-menu/DropdownMenuSeparator.vue';
import DropdownMenuTrigger from '@/ui/dropdown-menu/DropdownMenuTrigger.vue';
import DropdownMenuGroup from '@/ui/dropdown-menu/DropdownMenuGroup.vue';
import DropdownMenuCheckboxItem from '@/ui/dropdown-menu/DropdownMenuCheckboxItem.vue';
import DropdownMenuRadioGroup from '@/ui/dropdown-menu/DropdownMenuRadioGroup.vue';
import DropdownMenuRadioItem from '@/ui/dropdown-menu/DropdownMenuRadioItem.vue';
import DropdownMenuSub from '@/ui/dropdown-menu/DropdownMenuSub.vue';
import DropdownMenuSubContent from '@/ui/dropdown-menu/DropdownMenuSubContent.vue';
import DropdownMenuSubTrigger from '@/ui/dropdown-menu/DropdownMenuSubTrigger.vue';
import DropdownMenuShortcut from '@/ui/dropdown-menu/DropdownMenuShortcut.vue';
import Button from '@/ui/button/Button.vue';

const meta: Meta<typeof DropdownMenu> = {
  title: 'Shadcn/DropdownMenu',
  component: DropdownMenu,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A styled dropdown menu component for displaying action menus with keyboard navigation and accessibility.',
      },
    },
  },
  argTypes: {
    open: {
      control: 'boolean',
      description: 'Whether the dropdown is open',
    },
    modal: {
      control: 'boolean',
      description: 'Whether the dropdown is modal',
    },
  },
  args: {
    modal: true,
  },
};

export default meta;
type Story = StoryObj<typeof DropdownMenu>;

export const Default: Story = {
  render: args => ({
    components: {
      DropdownMenu,
      DropdownMenuContent,
      DropdownMenuItem,
      DropdownMenuLabel,
      DropdownMenuSeparator,
      DropdownMenuTrigger,
      Button,
      MoreHorizontal,
      User,
      Settings,
      LogOut,
    },
    setup() {
      return { args, MoreHorizontal, User, Settings, LogOut };
    },
    template: `
      <DropdownMenu v-bind="args">
        <DropdownMenuTrigger as-child>
          <Button variant="outline" size="icon">
            <MoreHorizontal class="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <User class="mr-2 h-4 w-4" />
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Settings class="mr-2 h-4 w-4" />
            Settings
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <LogOut class="mr-2 h-4 w-4" />
            Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    `,
  }),
};

export const WithShortcuts: Story = {
  render: args => ({
    components: {
      DropdownMenu,
      DropdownMenuContent,
      DropdownMenuItem,
      DropdownMenuLabel,
      DropdownMenuSeparator,
      DropdownMenuTrigger,
      DropdownMenuShortcut,
      Button,
      MoreHorizontal,
      Plus,
      Edit,
      Copy,
      Trash2,
    },
    setup() {
      return { args, MoreHorizontal, Plus, Edit, Copy, Trash2 };
    },
    template: `
      <DropdownMenu v-bind="args">
        <DropdownMenuTrigger as-child>
          <Button variant="outline">
            Actions
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent class="w-48">
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <Plus class="mr-2 h-4 w-4" />
            New item
            <DropdownMenuShortcut>⌘N</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Edit class="mr-2 h-4 w-4" />
            Edit
            <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Copy class="mr-2 h-4 w-4" />
            Copy
            <DropdownMenuShortcut>⌘C</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem class="text-red-600">
            <Trash2 class="mr-2 h-4 w-4" />
            Delete
            <DropdownMenuShortcut>⌘⌫</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    `,
  }),
};

export const WithCheckboxItems: Story = {
  render: args => ({
    components: {
      DropdownMenu,
      DropdownMenuContent,
      DropdownMenuItem,
      DropdownMenuLabel,
      DropdownMenuSeparator,
      DropdownMenuTrigger,
      DropdownMenuCheckboxItem,
      Button,
      Settings,
    },
    setup() {
      const showStatusBar = ref(true);
      const showActivityBar = ref(false);
      const showPanel = ref(true);

      return { args, Settings, showStatusBar, showActivityBar, showPanel };
    },
    template: `
      <DropdownMenu v-bind="args">
        <DropdownMenuTrigger as-child>
          <Button variant="outline">
            <Settings class="mr-2 h-4 w-4" />
            View Options
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent class="w-48">
          <DropdownMenuLabel>View</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuCheckboxItem v-model:checked="showStatusBar">
            Status Bar
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem v-model:checked="showActivityBar">
            Activity Bar
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem v-model:checked="showPanel">
            Panel
          </DropdownMenuCheckboxItem>
        </DropdownMenuContent>
      </DropdownMenu>
    `,
  }),
};

export const WithRadioGroup: Story = {
  render: args => ({
    components: {
      DropdownMenu,
      DropdownMenuContent,
      DropdownMenuLabel,
      DropdownMenuSeparator,
      DropdownMenuTrigger,
      DropdownMenuRadioGroup,
      DropdownMenuRadioItem,
      Button,
    },
    setup() {
      const position = ref('bottom');

      return { args, position };
    },
    template: `
      <DropdownMenu v-bind="args">
        <DropdownMenuTrigger as-child>
          <Button variant="outline">Panel Position</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent class="w-48">
          <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuRadioGroup v-model="position">
            <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    `,
  }),
};

export const WithSubmenus: Story = {
  render: args => ({
    components: {
      DropdownMenu,
      DropdownMenuContent,
      DropdownMenuItem,
      DropdownMenuLabel,
      DropdownMenuSeparator,
      DropdownMenuTrigger,
      DropdownMenuSub,
      DropdownMenuSubContent,
      DropdownMenuSubTrigger,
      Button,
      MoreHorizontal,
      Share,
      Copy,
      Download,
    },
    setup() {
      return { args, MoreHorizontal, Share, Copy, Download };
    },
    template: `
      <DropdownMenu v-bind="args">
        <DropdownMenuTrigger as-child>
          <Button variant="outline" size="icon">
            <MoreHorizontal class="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <Copy class="mr-2 h-4 w-4" />
            Copy link
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Download class="mr-2 h-4 w-4" />
            Download
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <Share class="mr-2 h-4 w-4" />
              Share
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem>Email</DropdownMenuItem>
              <DropdownMenuItem>Twitter</DropdownMenuItem>
              <DropdownMenuItem>Facebook</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>More...</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuContent>
      </DropdownMenu>
    `,
  }),
};

export const UserMenu: Story = {
  render: args => ({
    components: {
      DropdownMenu,
      DropdownMenuContent,
      DropdownMenuItem,
      DropdownMenuLabel,
      DropdownMenuSeparator,
      DropdownMenuTrigger,
      DropdownMenuGroup,
      Button,
      User,
      Settings,
      Shield,
      Crown,
      LogOut,
    },
    setup() {
      return { args, User, Settings, Shield, Crown, LogOut };
    },
    template: `
      <DropdownMenu v-bind="args">
        <DropdownMenuTrigger as-child>
          <Button variant="ghost" class="relative h-8 w-8 rounded-full">
            <div class="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
              <User class="h-4 w-4" />
            </div>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent class="w-56" align="end">
          <DropdownMenuLabel class="font-normal">
            <div class="flex flex-col space-y-1">
              <p class="text-sm font-medium leading-none">John Doe</p>
              <p class="text-xs leading-none text-muted-foreground">
                john@example.com
              </p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem>
              <User class="mr-2 h-4 w-4" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Crown class="mr-2 h-4 w-4" />
              Billing
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings class="mr-2 h-4 w-4" />
              Settings
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <Shield class="mr-2 h-4 w-4" />
            Support
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <LogOut class="mr-2 h-4 w-4" />
            Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    `,
  }),
};

export const RowActions: Story = {
  render: args => ({
    components: {
      DropdownMenu,
      DropdownMenuContent,
      DropdownMenuItem,
      DropdownMenuLabel,
      DropdownMenuSeparator,
      DropdownMenuTrigger,
      Button,
      MoreHorizontal,
      Edit,
      Copy,
      Star,
      Archive,
      Trash2,
    },
    setup() {
      const handleAction = (action: string) => {
        console.log(`Action: ${action}`);
      };

      return { args, MoreHorizontal, Edit, Copy, Star, Archive, Trash2, handleAction };
    },
    template: `
      <div class="flex items-center justify-between p-4 border rounded">
        <div>
          <div class="font-medium">Project Alpha</div>
          <div class="text-sm text-muted-foreground">Updated 2 hours ago</div>
        </div>
        
        <DropdownMenu v-bind="args">
          <DropdownMenuTrigger as-child>
            <Button variant="ghost" size="icon">
              <MoreHorizontal class="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem @click="handleAction('edit')">
              <Edit class="mr-2 h-4 w-4" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem @click="handleAction('copy')">
              <Copy class="mr-2 h-4 w-4" />
              Make a copy
            </DropdownMenuItem>
            <DropdownMenuItem @click="handleAction('favorite')">
              <Star class="mr-2 h-4 w-4" />
              Favorite
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem @click="handleAction('archive')">
              <Archive class="mr-2 h-4 w-4" />
              Archive
            </DropdownMenuItem>
            <DropdownMenuItem 
              @click="handleAction('delete')"
              class="text-red-600 focus:text-red-600"
            >
              <Trash2 class="mr-2 h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    `,
  }),
};

export const ContextMenu: Story = {
  render: args => ({
    components: {
      DropdownMenu,
      DropdownMenuContent,
      DropdownMenuItem,
      DropdownMenuLabel,
      DropdownMenuSeparator,
      DropdownMenuTrigger,
      DropdownMenuGroup,
      Copy,
      Edit,
      Download,
      Share,
      Heart,
      Flag,
      Trash2,
    },
    setup() {
      const handleAction = (action: string) => {
        console.log(`Context action: ${action}`);
      };

      return { args, Copy, Edit, Download, Share, Heart, Flag, Trash2, handleAction };
    },
    template: `
      <DropdownMenu v-bind="args">
        <DropdownMenuTrigger as-child>
          <div class="flex select-none items-center justify-center rounded-md border border-dashed border-gray-300 px-8 py-12 text-center cursor-context-menu">
            <div class="mx-auto max-w-[420px]">
              <div class="text-sm">Right click anywhere in this area</div>
              <div class="text-xs text-muted-foreground mt-1">
                Or click this text to open context menu
              </div>
            </div>
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Context Actions</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem @click="handleAction('copy')">
              <Copy class="mr-2 h-4 w-4" />
              Copy
            </DropdownMenuItem>
            <DropdownMenuItem @click="handleAction('edit')">
              <Edit class="mr-2 h-4 w-4" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem @click="handleAction('download')">
              <Download class="mr-2 h-4 w-4" />
              Download
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem @click="handleAction('share')">
            <Share class="mr-2 h-4 w-4" />
            Share
          </DropdownMenuItem>
          <DropdownMenuItem @click="handleAction('favorite')">
            <Heart class="mr-2 h-4 w-4" />
            Add to favorites
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem @click="handleAction('report')">
            <Flag class="mr-2 h-4 w-4" />
            Report
          </DropdownMenuItem>
          <DropdownMenuItem 
            @click="handleAction('delete')"
            class="text-red-600"
          >
            <Trash2 class="mr-2 h-4 w-4" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    `,
  }),
};
