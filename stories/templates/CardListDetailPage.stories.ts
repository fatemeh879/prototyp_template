import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';
import CardListDetailPage from '@/components/templates/CardListDetailPage.vue';
import { Button } from '@/ui/button';
import { Badge } from '@/ui/badge';
import { Input } from '@/ui/input';
import { Label } from '@/ui/label';
import { Separator } from '@/ui/separator';
import { Avatar, AvatarFallback } from '@/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';
import {
  Building,
  Calendar,
  Edit,
  Mail,
  MapPin,
  Phone,
  Plus,
  Shield,
  Trash2,
  User,
} from 'lucide-vue-next';
// Extended user interface for the story
interface StoryUser {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive' | 'pending';
  department: string;
  position: string;
  phone: string;
  location: string;
  hireDate: string;
  lastLogin: string | null;
  permissions: string[];
}

// Mock users data for the story
const mockUsers: StoryUser[] = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john.doe@company.com',
    role: 'Admin',
    status: 'active',
    department: 'IT',
    position: 'Senior Developer',
    phone: '+1 (555) 123-4567',
    location: 'New York, NY',
    hireDate: '2023-01-15',
    lastLogin: '2024-01-20T10:30:00Z',
    permissions: ['user.read', 'user.write', 'admin.access'],
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane.smith@company.com',
    role: 'Manager',
    status: 'active',
    department: 'Marketing',
    position: 'Marketing Manager',
    phone: '+1 (555) 987-6543',
    location: 'Los Angeles, CA',
    hireDate: '2022-06-20',
    lastLogin: '2024-01-19T14:22:00Z',
    permissions: ['user.read', 'marketing.access'],
  },
  {
    id: 3,
    name: 'Mike Johnson',
    email: 'mike.johnson@company.com',
    role: 'User',
    status: 'inactive',
    department: 'Sales',
    position: 'Sales Representative',
    phone: '+1 (555) 456-7890',
    location: 'Chicago, IL',
    hireDate: '2023-09-10',
    lastLogin: '2024-01-15T09:15:00Z',
    permissions: ['user.read'],
  },
  {
    id: 4,
    name: 'Sarah Williams',
    email: 'sarah.williams@company.com',
    role: 'Admin',
    status: 'active',
    department: 'HR',
    position: 'HR Director',
    phone: '+1 (555) 321-0987',
    location: 'Austin, TX',
    hireDate: '2021-03-12',
    lastLogin: '2024-01-20T16:45:00Z',
    permissions: ['user.read', 'user.write', 'admin.access', 'hr.access'],
  },
  {
    id: 5,
    name: 'David Brown',
    email: 'david.brown@company.com',
    role: 'User',
    status: 'pending',
    department: 'Finance',
    position: 'Financial Analyst',
    phone: '+1 (555) 654-3210',
    location: 'Boston, MA',
    hireDate: '2024-01-01',
    lastLogin: null,
    permissions: ['user.read'],
  },
];

const meta: Meta = {
  title: 'Templates/CardListDetailPage',
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    loading: { control: 'boolean' },
    showSidebar: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  render: () => ({
    components: { CardListDetailPage },
    setup() {
      const items = ref([
        { id: 1, name: 'John Doe', email: 'john@example.com' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
        { id: 3, name: 'Mike Johnson', email: 'mike@example.com' },
      ]);

      return {
        items,
        getItemId: (item: any) => item.id,
        getItemTitle: (item: any) => item.name,
        getItemDescription: (item: any) => item.email,
      };
    },
    template: `
      <CardListDetailPage
        title="Basic Example"
        list-title="Users"
        :items="items"
        :get-item-id="getItemId"
        :get-item-title="getItemTitle"
        :get-item-description="getItemDescription"
      >
        <template #detail="{ item }">
          <div class="space-y-4">
            <h2 class="text-2xl font-bold">{{ item.name }}</h2>
            <p class="text-muted-foreground">{{ item.email }}</p>
            <div class="p-4 border rounded">
              <p>This is a simple detail view for {{ item.name }}.</p>
            </div>
          </div>
        </template>
      </CardListDetailPage>
    `,
  }),
  args: {
    loading: false,
    showSidebar: false,
  },
};

export const UserManagement: Story = {
  render: () => ({
    components: {
      CardListDetailPage,
      Button,
      Badge,
      Avatar,
      AvatarFallback,
      Card,
      CardContent,
      CardHeader,
      CardTitle,
      Input,
      Label,
      Separator,
      User,
      Mail,
      Phone,
      MapPin,
      Building,
      Calendar,
      Shield,
      Edit,
      Trash2,
      Plus,
    },
    setup() {
      const users = ref(mockUsers);
      const loading = ref(false);
      const editableUser = ref<StoryUser | null>(null);

      const getStatusVariant = (status: string) => {
        switch (status) {
          case 'active':
            return 'default';
          case 'inactive':
            return 'secondary';
          case 'pending':
            return 'outline';
          default:
            return 'secondary';
        }
      };

      const getRoleColor = (role: string) => {
        switch (role) {
          case 'Admin':
            return 'destructive';
          case 'Manager':
            return 'default';
          case 'User':
            return 'secondary';
          default:
            return 'secondary';
        }
      };

      const getUserInitials = (user: StoryUser) => {
        const nameParts = user.name?.split(' ') || [];
        return nameParts.length >= 2
          ? `${nameParts[0]?.[0] || ''}${nameParts[1]?.[0] || ''}`
          : nameParts[0]?.[0] || '';
      };

      const formatDate = (dateString: string | null) => {
        if (!dateString) return 'Never';
        return new Date(dateString).toLocaleDateString();
      };

      const formatLastLogin = (dateString: string | null) => {
        if (!dateString) return 'Never';
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now.getTime() - date.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 1) return 'Yesterday';
        if (diffDays < 7) return `${diffDays} days ago`;
        return date.toLocaleDateString();
      };

      const filterUsers = (users: StoryUser[], query: string, activeFilter?: string) => {
        let filtered = users;

        // Apply text filter
        if (query) {
          filtered = filtered.filter(
            user =>
              user.name.toLowerCase().includes(query.toLowerCase()) ||
              user.email.toLowerCase().includes(query.toLowerCase()) ||
              user.department.toLowerCase().includes(query.toLowerCase()) ||
              user.position.toLowerCase().includes(query.toLowerCase())
          );
        }

        // Apply status filter
        if (activeFilter) {
          switch (activeFilter) {
            case 'active':
              filtered = filtered.filter(user => user.status === 'active');
              break;
            case 'inactive':
              filtered = filtered.filter(user => user.status === 'inactive');
              break;
            case 'pending':
              filtered = filtered.filter(user => user.status === 'pending');
              break;
            case 'admin':
              filtered = filtered.filter(user => user.role === 'Admin');
              break;
            case 'manager':
              filtered = filtered.filter(user => user.role === 'Manager');
              break;
          }
        }

        return filtered;
      };

      const filters = [
        {
          key: 'active',
          label: 'Active',
          count: users.value.filter(u => u.status === 'active').length,
        },
        {
          key: 'inactive',
          label: 'Inactive',
          count: users.value.filter(u => u.status === 'inactive').length,
        },
        {
          key: 'pending',
          label: 'Pending',
          count: users.value.filter(u => u.status === 'pending').length,
        },
        {
          key: 'admin',
          label: 'Admins',
          count: users.value.filter(u => u.role === 'Admin').length,
        },
        {
          key: 'manager',
          label: 'Managers',
          count: users.value.filter(u => u.role === 'Manager').length,
        },
      ];

      const onUserSelected = (user: StoryUser | null) => {
        if (user) {
          editableUser.value = { ...user }; // Clone the user for editing
        } else {
          editableUser.value = null;
        }
      };

      return {
        users,
        loading,
        editableUser,
        getStatusVariant,
        getRoleColor,
        getUserInitials,
        formatDate,
        formatLastLogin,
        filterUsers,
        filters,
        onUserSelected,
      };
    },
    template: `
      <div class="h-screen">
        <CardListDetailPage
          title="User Management"
          subtitle="Manage users, roles, and permissions"
          list-title="Users"
          :items="users"
          :loading="loading"
          :filters="filters"
        :get-item-id="(user) => user.id"
        :get-item-title="(user) => user.name"
        :get-item-description="(user) => \`\${user.position} · \${user.department}\`"
        :get-item-date="(user) => formatLastLogin(user.lastLogin)"
        :get-item-tags="(user) => [user.status, user.role]"
        :filter-items="filterUsers"
        @item-selected="onUserSelected"
      >
        <template #list-actions>
          <Button size="sm">
            <Plus class="mr-2 h-4 w-4" />
            Add User
          </Button>
        </template>

        <template #card="{ item: user }">
          <div class="space-y-3">
            <div class="flex items-start gap-3">
              <Avatar class="h-10 w-10">
                <AvatarFallback class="text-sm">{{ getUserInitials(user) }}</AvatarFallback>
              </Avatar>
              
              <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between">
                  <h3 class="font-medium truncate">{{ user.name }}</h3>
                  <span class="text-xs text-muted-foreground whitespace-nowrap ml-2">
                    {{ formatLastLogin(user.lastLogin) }}
                  </span>
                </div>
                
                <p class="text-sm text-muted-foreground">{{ user.email }}</p>
                <p class="text-sm text-muted-foreground">{{ user.position }} · {{ user.department }}</p>
              </div>
            </div>
            
            <div class="flex items-center gap-2">
              <Badge :variant="getStatusVariant(user.status)">{{ user.status }}</Badge>
              <Badge :variant="getRoleColor(user.role)">{{ user.role }}</Badge>
            </div>
          </div>
        </template>

        <template #detail="{ item: user }">
          <div v-if="editableUser" class="space-y-6">
            <!-- User Header -->
            <div class="flex items-start gap-4">
              <Avatar class="h-16 w-16">
                <AvatarFallback class="text-lg">{{ getUserInitials(editableUser) }}</AvatarFallback>
              </Avatar>
              
              <div class="flex-1">
                <h1 class="text-2xl font-semibold">{{ editableUser.name }}</h1>
                <p class="text-muted-foreground">{{ editableUser.position }}</p>
                <p class="text-sm text-muted-foreground">{{ editableUser.department }}</p>
                
                <div class="mt-3 flex items-center gap-2">
                  <Badge :variant="getStatusVariant(editableUser.status)">{{ editableUser.status }}</Badge>
                  <Badge :variant="getRoleColor(editableUser.role)">{{ editableUser.role }}</Badge>
                </div>
              </div>
            </div>

            <Separator />

            <!-- Contact Information Form -->
            <Card>
              <CardHeader>
                <CardTitle class="flex items-center gap-2">
                  <User class="h-5 w-5" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent class="space-y-4">
                <div class="grid grid-cols-1 gap-4">
                  <div class="space-y-2">
                    <Label for="email">Email</Label>
                    <Input id="email" v-model="editableUser.email" class="h-8" />
                  </div>
                  <div class="space-y-2">
                    <Label for="phone">Phone</Label>
                    <Input id="phone" v-model="editableUser.phone" class="h-8" />
                  </div>
                  <div class="space-y-2">
                    <Label for="location">Location</Label>
                    <Input id="location" v-model="editableUser.location" class="h-8" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <!-- Employment Details Form -->
            <Card>
              <CardHeader>
                <CardTitle class="flex items-center gap-2">
                  <Building class="h-5 w-5" />
                  Employment Details
                </CardTitle>
              </CardHeader>
              <CardContent class="space-y-4">
                <div class="grid grid-cols-2 gap-4">
                  <div class="space-y-2">
                    <Label for="position">Position</Label>
                    <Input id="position" v-model="editableUser.position" class="h-8" />
                  </div>
                  <div class="space-y-2">
                    <Label for="department">Department</Label>
                    <Input id="department" v-model="editableUser.department" class="h-8" />
                  </div>
                  <div class="space-y-2">
                    <Label for="hireDate">Hire Date</Label>
                    <Input id="hireDate" v-model="editableUser.hireDate" type="date" class="h-8" />
                  </div>
                  <div class="space-y-2">
                    <Label for="status">Status</Label>
                    <select v-model="editableUser.status" class="flex h-8 w-full rounded-md border border-input bg-background px-3 py-1 text-sm ring-offset-background">
                      <option value="active">active</option>
                      <option value="inactive">inactive</option>
                      <option value="pending">pending</option>
                    </select>
                  </div>
                </div>
              </CardContent>
            </Card>

            <!-- Role & Permissions Form -->
            <Card>
              <CardHeader>
                <CardTitle class="flex items-center gap-2">
                  <Shield class="h-5 w-5" />
                  Role & Permissions
                </CardTitle>
              </CardHeader>
              <CardContent class="space-y-4">
                <div class="space-y-2">
                  <Label for="role">Role</Label>
                  <select v-model="editableUser.role" class="flex h-8 w-full rounded-md border border-input bg-background px-3 py-1 text-sm ring-offset-background">
                    <option value="Admin">Admin</option>
                    <option value="Manager">Manager</option>
                    <option value="User">User</option>
                  </select>
                </div>
                <div class="space-y-2">
                  <Label>Permissions</Label>
                  <div class="space-y-2">
                    <div v-for="permission in ['user.read', 'user.write', 'admin.access', 'hr.access', 'marketing.access']" :key="permission" class="flex items-center space-x-2">
                      <input 
                        :id="permission" 
                        type="checkbox" 
                        v-model="editableUser.permissions"
                        :value="permission"
                        class="rounded border-input"
                      />
                      <Label :for="permission" class="text-sm font-normal">{{ permission }}</Label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <!-- Action Buttons -->
            <div class="flex justify-end gap-2 pt-4 border-t">
              <Button variant="outline">Cancel</Button>
              <Button>Save Changes</Button>
            </div>
          </div>
        </template>

        <template #detail-actions="{ item: user }">
          <Button variant="outline" size="sm">
            <Edit class="mr-2 h-4 w-4" />
            Edit User
          </Button>
          <Button variant="outline" size="sm">
            <Trash2 class="mr-2 h-4 w-4" />
            Delete
          </Button>
        </template>

        <template #empty-state>
          <div class="text-center">
            <User class="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 class="text-lg font-medium">No users found</h3>
            <p class="text-muted-foreground">Try adjusting your search or filter criteria</p>
          </div>
        </template>
        </CardListDetailPage>
      </div>
    `,
  }),
  args: {
    loading: false,
    showSidebar: false,
  },
};

export const LoadingState: Story = {
  ...UserManagement,
  args: {
    loading: true,
    showSidebar: false,
  },
};

export const WithSidebar: Story = {
  render: () => ({
    components: {
      CardListDetailPage,
      Button,
      Badge,
      User,
      Plus,
    },
    setup() {
      const users = ref(mockUsers);

      return {
        users,
      };
    },
    template: `
      <CardListDetailPage
        title="User Management"
        subtitle="Manage users, roles, and permissions"
        list-title="Users"
        :items="users"
        :show-sidebar="true"
        :get-item-id="(user) => user.id"
        :get-item-title="(user) => user.name"
        :get-item-description="(user) => \`\${user.position} · \${user.department}\`"
      >
        <template #sidebar>
          <div class="space-y-4">
            <h3 class="font-medium">Quick Actions</h3>
            <div class="space-y-2">
              <Button variant="ghost" size="sm" class="w-full justify-start">
                <Plus class="mr-2 h-4 w-4" />
                New User
              </Button>
              <Button variant="ghost" size="sm" class="w-full justify-start">
                <User class="mr-2 h-4 w-4" />
                Bulk Import
              </Button>
            </div>
          </div>
        </template>
        
        <template #detail="{ item: user }">
          <div class="text-center py-8">
            <User class="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <p>Selected user: <strong>{{ user.name }}</strong></p>
          </div>
        </template>
      </CardListDetailPage>
    `,
  }),
  args: {
    loading: false,
    showSidebar: true,
  },
};
