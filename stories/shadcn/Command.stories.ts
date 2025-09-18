import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';
import {
  Search,
  Calendar,
  Settings,
  User,
  Mail,
  CreditCard,
  Calculator,
  Smile,
  Plus,
  File,
  Folder,
  Home,
  Star,
  Clock,
  Archive,
  Trash2,
} from 'lucide-vue-next';
import Command from '@/ui/command/Command.vue';
import CommandEmpty from '@/ui/command/CommandEmpty.vue';
import CommandGroup from '@/ui/command/CommandGroup.vue';
import CommandInput from '@/ui/command/CommandInput.vue';
import CommandItem from '@/ui/command/CommandItem.vue';
import CommandList from '@/ui/command/CommandList.vue';
import CommandSeparator from '@/ui/command/CommandSeparator.vue';
import CommandShortcut from '@/ui/command/CommandShortcut.vue';
import CommandDialog from '@/ui/command/CommandDialog.vue';
import Button from '@/ui/button/Button.vue';

const meta: Meta<typeof Command> = {
  title: 'Shadcn/Command',
  component: Command,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A styled command palette component for quickly finding and executing actions with keyboard navigation.',
      },
    },
  },
  argTypes: {
    modelValue: {
      control: 'text',
      description: 'The selected command value',
    },
  },
  args: {
    modelValue: '',
  },
};

export default meta;
type Story = StoryObj<typeof Command>;

export const Default: Story = {
  render: args => ({
    components: {
      Command,
      CommandEmpty,
      CommandGroup,
      CommandInput,
      CommandItem,
      CommandList,
      CommandSeparator,
      Calendar,
      Settings,
      User,
      Mail,
      CreditCard,
      Calculator,
      Smile,
    },
    setup() {
      return { args, Calendar, Settings, User, Mail, CreditCard, Calculator, Smile };
    },
    template: `
      <Command v-bind="args" class="rounded-lg border shadow-md max-w-md">
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Suggestions">
            <CommandItem value="calendar">
              <Calendar class="mr-2 h-4 w-4" />
              <span>Calendar</span>
            </CommandItem>
            <CommandItem value="search-emoji">
              <Smile class="mr-2 h-4 w-4" />
              <span>Search Emoji</span>
            </CommandItem>
            <CommandItem value="calculator" disabled>
              <Calculator class="mr-2 h-4 w-4" />
              <span>Calculator</span>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Settings">
            <CommandItem value="profile">
              <User class="mr-2 h-4 w-4" />
              <span>Profile</span>
            </CommandItem>
            <CommandItem value="billing">
              <CreditCard class="mr-2 h-4 w-4" />
              <span>Billing</span>
            </CommandItem>
            <CommandItem value="settings">
              <Settings class="mr-2 h-4 w-4" />
              <span>Settings</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    `,
  }),
};

export const WithShortcuts: Story = {
  render: args => ({
    components: {
      Command,
      CommandEmpty,
      CommandGroup,
      CommandInput,
      CommandItem,
      CommandList,
      CommandShortcut,
      File,
      Folder,
      Plus,
      Search,
      Star,
    },
    setup() {
      return { args, File, Folder, Plus, Search, Star };
    },
    template: `
      <Command v-bind="args" class="rounded-lg border shadow-md max-w-md">
        <CommandInput placeholder="Search commands..." />
        <CommandList>
          <CommandEmpty>No commands found.</CommandEmpty>
          <CommandGroup heading="File">
            <CommandItem value="new-file">
              <File class="mr-2 h-4 w-4" />
              <span>New File</span>
              <CommandShortcut>⌘N</CommandShortcut>
            </CommandItem>
            <CommandItem value="new-folder">
              <Folder class="mr-2 h-4 w-4" />
              <span>New Folder</span>
              <CommandShortcut>⌘⇧N</CommandShortcut>
            </CommandItem>
            <CommandItem value="save">
              <Plus class="mr-2 h-4 w-4" />
              <span>Save</span>
              <CommandShortcut>⌘S</CommandShortcut>
            </CommandItem>
          </CommandGroup>
          <CommandGroup heading="View">
            <CommandItem value="search">
              <Search class="mr-2 h-4 w-4" />
              <span>Search</span>
              <CommandShortcut>⌘F</CommandShortcut>
            </CommandItem>
            <CommandItem value="favorites">
              <Star class="mr-2 h-4 w-4" />
              <span>Favorites</span>
              <CommandShortcut>⌘B</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    `,
  }),
};

export const DialogVersion: Story = {
  render: args => ({
    components: {
      CommandDialog,
      CommandEmpty,
      CommandGroup,
      CommandInput,
      CommandItem,
      CommandList,
      CommandSeparator,
      CommandShortcut,
      Button,
      Search,
      Calendar,
      Settings,
      User,
      Mail,
      CreditCard,
      Calculator,
      Smile,
    },
    setup() {
      const open = ref(false);

      const openDialog = () => {
        open.value = true;
      };

      return {
        args,
        open,
        openDialog,
        Search,
        Calendar,
        Settings,
        User,
        Mail,
        CreditCard,
        Calculator,
        Smile,
      };
    },
    template: `
      <div>
        <Button @click="openDialog" variant="outline" class="relative">
          <Search class="mr-2 h-4 w-4" />
          Search...
          <kbd class="ml-auto pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-xs">
            <span class="text-xs">⌘</span>K
          </kbd>
        </Button>
        
        <CommandDialog v-bind="args" v-model:open="open">
          <CommandInput placeholder="Type a command or search..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Suggestions">
              <CommandItem value="calendar">
                <Calendar class="mr-2 h-4 w-4" />
                <span>Calendar</span>
              </CommandItem>
              <CommandItem value="search-emoji">
                <Smile class="mr-2 h-4 w-4" />
                <span>Search Emoji</span>
              </CommandItem>
              <CommandItem value="calculator">
                <Calculator class="mr-2 h-4 w-4" />
                <span>Calculator</span>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Settings">
              <CommandItem value="profile">
                <User class="mr-2 h-4 w-4" />
                <span>Profile</span>
                <CommandShortcut>⌘P</CommandShortcut>
              </CommandItem>
              <CommandItem value="billing">
                <CreditCard class="mr-2 h-4 w-4" />
                <span>Billing</span>
                <CommandShortcut>⌘B</CommandShortcut>
              </CommandItem>
              <CommandItem value="settings">
                <Settings class="mr-2 h-4 w-4" />
                <span>Settings</span>
                <CommandShortcut>⌘S</CommandShortcut>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </CommandDialog>
      </div>
    `,
  }),
};

export const FileManager: Story = {
  render: args => ({
    components: {
      Command,
      CommandEmpty,
      CommandGroup,
      CommandInput,
      CommandItem,
      CommandList,
      CommandShortcut,
      File,
      Folder,
      Home,
      Star,
      Clock,
      Archive,
    },
    setup() {
      const files = [
        { name: 'README.md', type: 'file', modified: '2 hours ago' },
        { name: 'package.json', type: 'file', modified: '1 day ago' },
        { name: 'src', type: 'folder', modified: '3 hours ago' },
        { name: 'components', type: 'folder', modified: '1 hour ago' },
        { name: 'styles.css', type: 'file', modified: '5 hours ago' },
      ];

      return { args, files, File, Folder, Home, Star, Clock, Archive };
    },
    template: `
      <Command v-bind="args" class="rounded-lg border shadow-md max-w-lg">
        <CommandInput placeholder="Search files and folders..." />
        <CommandList>
          <CommandEmpty>No files found.</CommandEmpty>
          <CommandGroup heading="Quick Actions">
            <CommandItem value="home">
              <Home class="mr-2 h-4 w-4" />
              <span>Go Home</span>
              <CommandShortcut>⌘H</CommandShortcut>
            </CommandItem>
            <CommandItem value="favorites">
              <Star class="mr-2 h-4 w-4" />
              <span>Favorites</span>
              <CommandShortcut>⌘⇧F</CommandShortcut>
            </CommandItem>
            <CommandItem value="recent">
              <Clock class="mr-2 h-4 w-4" />
              <span>Recent</span>
              <CommandShortcut>⌘R</CommandShortcut>
            </CommandItem>
          </CommandGroup>
          <CommandGroup heading="Files & Folders">
            <CommandItem v-for="file in files" :key="file.name" :value="file.name">
              <component :is="file.type === 'folder' ? Folder : File" class="mr-2 h-4 w-4" />
              <div class="flex-1">
                <span>{{ file.name }}</span>
                <div class="text-xs text-muted-foreground">{{ file.modified }}</div>
              </div>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    `,
  }),
};

export const NavigationMenu: Story = {
  render: args => ({
    components: {
      Command,
      CommandEmpty,
      CommandGroup,
      CommandInput,
      CommandItem,
      CommandList,
      CommandSeparator,
      Home,
      User,
      Settings,
      Mail,
      Archive,
      Trash2,
    },
    setup() {
      const handleSelect = (value: string) => {
        console.log('Selected:', value);
      };

      return { args, handleSelect, Home, User, Settings, Mail, Archive, Trash2 };
    },
    template: `
      <Command v-bind="args" class="rounded-lg border shadow-md max-w-md" @update:modelValue="handleSelect">
        <CommandInput placeholder="Navigate to..." />
        <CommandList>
          <CommandEmpty>No pages found.</CommandEmpty>
          <CommandGroup heading="Main">
            <CommandItem value="dashboard">
              <Home class="mr-2 h-4 w-4" />
              <span>Dashboard</span>
            </CommandItem>
            <CommandItem value="profile">
              <User class="mr-2 h-4 w-4" />
              <span>Profile</span>
            </CommandItem>
            <CommandItem value="messages">
              <Mail class="mr-2 h-4 w-4" />
              <span>Messages</span>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Management">
            <CommandItem value="settings">
              <Settings class="mr-2 h-4 w-4" />
              <span>Settings</span>
            </CommandItem>
            <CommandItem value="archive">
              <Archive class="mr-2 h-4 w-4" />
              <span>Archive</span>
            </CommandItem>
            <CommandItem value="trash">
              <Trash2 class="mr-2 h-4 w-4" />
              <span>Trash</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    `,
  }),
};

export const ApplicationLauncher: Story = {
  render: args => ({
    components: {
      Command,
      CommandEmpty,
      CommandGroup,
      CommandInput,
      CommandItem,
      CommandList,
      Calculator,
      Calendar,
      Mail,
      Settings,
      User,
      CreditCard,
    },
    setup() {
      const applications = [
        { name: 'Calculator', icon: Calculator, description: 'Perform calculations' },
        { name: 'Calendar', icon: Calendar, description: 'Manage your schedule' },
        { name: 'Mail', icon: Mail, description: 'Send and receive emails' },
        { name: 'Settings', icon: Settings, description: 'Configure system preferences' },
        { name: 'Contacts', icon: User, description: 'Manage your contacts' },
        { name: 'Billing', icon: CreditCard, description: 'View billing information' },
      ];

      return { args, applications };
    },
    template: `
      <Command v-bind="args" class="rounded-lg border shadow-md max-w-lg">
        <CommandInput placeholder="Search applications..." />
        <CommandList>
          <CommandEmpty>No applications found.</CommandEmpty>
          <CommandGroup heading="Applications">
            <CommandItem 
              v-for="app in applications" 
              :key="app.name" 
              :value="app.name.toLowerCase()"
              class="p-3"
            >
              <component :is="app.icon" class="mr-3 h-8 w-8" />
              <div class="flex-1">
                <div class="font-medium">{{ app.name }}</div>
                <div class="text-xs text-muted-foreground">{{ app.description }}</div>
              </div>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    `,
  }),
};

export const SearchResults: Story = {
  render: args => ({
    components: {
      Command,
      CommandEmpty,
      CommandGroup,
      CommandInput,
      CommandItem,
      CommandList,
      CommandSeparator,
      File,
      User,
      Mail,
      Settings,
    },
    setup() {
      const searchResults = {
        files: [
          { name: 'project-overview.md', path: '/docs/project-overview.md' },
          { name: 'api-reference.md', path: '/docs/api-reference.md' },
        ],
        users: [
          { name: 'John Doe', email: 'john@example.com' },
          { name: 'Jane Smith', email: 'jane@example.com' },
        ],
        emails: [
          { subject: 'Meeting Tomorrow', sender: 'team@company.com' },
          { subject: 'Project Update', sender: 'manager@company.com' },
        ],
      };

      return { args, searchResults, File, User, Mail, Settings };
    },
    template: `
      <Command v-bind="args" class="rounded-lg border shadow-md max-w-2xl">
        <CommandInput placeholder="Search everything..." />
        <CommandList class="max-h-80">
          <CommandEmpty>No results found.</CommandEmpty>
          
          <CommandGroup heading="Files">
            <CommandItem 
              v-for="file in searchResults.files" 
              :key="file.path" 
              :value="file.path"
            >
              <File class="mr-2 h-4 w-4" />
              <div class="flex-1">
                <span>{{ file.name }}</span>
                <div class="text-xs text-muted-foreground">{{ file.path }}</div>
              </div>
            </CommandItem>
          </CommandGroup>
          
          <CommandSeparator />
          
          <CommandGroup heading="Users">
            <CommandItem 
              v-for="user in searchResults.users" 
              :key="user.email" 
              :value="user.email"
            >
              <User class="mr-2 h-4 w-4" />
              <div class="flex-1">
                <span>{{ user.name }}</span>
                <div class="text-xs text-muted-foreground">{{ user.email }}</div>
              </div>
            </CommandItem>
          </CommandGroup>
          
          <CommandSeparator />
          
          <CommandGroup heading="Emails">
            <CommandItem 
              v-for="email in searchResults.emails" 
              :key="email.subject" 
              :value="email.subject"
            >
              <Mail class="mr-2 h-4 w-4" />
              <div class="flex-1">
                <span>{{ email.subject }}</span>
                <div class="text-xs text-muted-foreground">from {{ email.sender }}</div>
              </div>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    `,
  }),
};
