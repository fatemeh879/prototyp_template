import type { Meta, StoryObj } from '@storybook/vue3';
import { MoreHorizontal, ArrowUpDown, ChevronDown, Eye, Edit, Trash2 } from 'lucide-vue-next';
import Table from '@/ui/table/Table.vue';
import TableBody from '@/ui/table/TableBody.vue';
import TableCaption from '@/ui/table/TableCaption.vue';
import TableCell from '@/ui/table/TableCell.vue';
import TableHead from '@/ui/table/TableHead.vue';
import TableHeader from '@/ui/table/TableHeader.vue';
import TableRow from '@/ui/table/TableRow.vue';
import Button from '@/ui/button/Button.vue';
import Badge from '@/ui/badge/Badge.vue';
import Checkbox from '@/ui/checkbox/Checkbox.vue';
import Avatar from '@/ui/avatar/Avatar.vue';
import AvatarFallback from '@/ui/avatar/AvatarFallback.vue';
import AvatarImage from '@/ui/avatar/AvatarImage.vue';

const meta: Meta<typeof Table> = {
  title: 'Shadcn/Table',
  component: Table,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A styled table component for displaying structured data with sortable columns and row actions.',
      },
    },
  },
  argTypes: {
    class: {
      control: 'text',
      description: 'Additional CSS classes',
    },
  },
  args: {
    class: '',
  },
};

export default meta;
type Story = StoryObj<typeof Table>;

export const Default: Story = {
  render: args => ({
    components: { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow },
    setup() {
      const invoices = [
        {
          invoice: 'INV001',
          paymentStatus: 'Paid',
          totalAmount: '$250.00',
          paymentMethod: 'Credit Card',
        },
        {
          invoice: 'INV002',
          paymentStatus: 'Pending',
          totalAmount: '$150.00',
          paymentMethod: 'PayPal',
        },
        {
          invoice: 'INV003',
          paymentStatus: 'Unpaid',
          totalAmount: '$350.00',
          paymentMethod: 'Bank Transfer',
        },
        {
          invoice: 'INV004',
          paymentStatus: 'Paid',
          totalAmount: '$450.00',
          paymentMethod: 'Credit Card',
        },
        {
          invoice: 'INV005',
          paymentStatus: 'Paid',
          totalAmount: '$550.00',
          paymentMethod: 'PayPal',
        },
      ];
      return { args, invoices };
    },
    template: `
      <Table v-bind="args">
        <TableCaption>A list of your recent invoices.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead class="w-[100px]">Invoice</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Method</TableHead>
            <TableHead class="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="invoice in invoices" :key="invoice.invoice">
            <TableCell class="font-medium">{{ invoice.invoice }}</TableCell>
            <TableCell>{{ invoice.paymentStatus }}</TableCell>
            <TableCell>{{ invoice.paymentMethod }}</TableCell>
            <TableCell class="text-right">{{ invoice.totalAmount }}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    `,
  }),
};

export const WithBadges: Story = {
  render: args => ({
    components: { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, Badge },
    setup() {
      const orders = [
        { id: '001', customer: 'John Doe', status: 'delivered', amount: '$89.99' },
        { id: '002', customer: 'Jane Smith', status: 'processing', amount: '$129.99' },
        { id: '003', customer: 'Bob Johnson', status: 'cancelled', amount: '$59.99' },
        { id: '004', customer: 'Alice Brown', status: 'shipped', amount: '$199.99' },
        { id: '005', customer: 'Charlie Wilson', status: 'delivered', amount: '$79.99' },
      ];

      const getStatusVariant = (status: string) => {
        switch (status) {
          case 'delivered':
            return 'default';
          case 'processing':
            return 'secondary';
          case 'shipped':
            return 'outline';
          case 'cancelled':
            return 'destructive';
          default:
            return 'outline';
        }
      };

      return { args, orders, getStatusVariant, Badge };
    },
    template: `
      <Table v-bind="args">
        <TableHeader>
          <TableRow>
            <TableHead>Order ID</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Status</TableHead>
            <TableHead class="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="order in orders" :key="order.id">
            <TableCell class="font-medium">#{{ order.id }}</TableCell>
            <TableCell>{{ order.customer }}</TableCell>
            <TableCell>
              <Badge :variant="getStatusVariant(order.status)">
                {{ order.status }}
              </Badge>
            </TableCell>
            <TableCell class="text-right">{{ order.amount }}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    `,
  }),
};

export const WithActions: Story = {
  render: args => ({
    components: {
      Table,
      TableBody,
      TableCell,
      TableHead,
      TableHeader,
      TableRow,
      Button,
      MoreHorizontal,
      Eye,
      Edit,
      Trash2,
    },
    setup() {
      const users = [
        { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'Moderator' },
        { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'User' },
      ];
      return { args, users, MoreHorizontal, Eye, Edit, Trash2 };
    },
    template: `
      <Table v-bind="args">
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
            <TableHead class="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="user in users" :key="user.id">
            <TableCell class="font-medium">{{ user.name }}</TableCell>
            <TableCell>{{ user.email }}</TableCell>
            <TableCell>{{ user.role }}</TableCell>
            <TableCell class="text-right">
              <div class="flex justify-end gap-2">
                <Button variant="ghost" size="icon">
                  <Eye class="size-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Edit class="size-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Trash2 class="size-4" />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    `,
  }),
};

export const WithCheckboxes: Story = {
  render: args => ({
    components: {
      Table,
      TableBody,
      TableCell,
      TableHead,
      TableHeader,
      TableRow,
      Checkbox,
      Badge,
    },
    setup() {
      const tasks = [
        { id: 1, title: 'Update documentation', status: 'In Progress', priority: 'High' },
        { id: 2, title: 'Fix login bug', status: 'Todo', priority: 'Critical' },
        { id: 3, title: 'Implement dark mode', status: 'Done', priority: 'Medium' },
        { id: 4, title: 'Add user authentication', status: 'In Progress', priority: 'High' },
        { id: 5, title: 'Optimize performance', status: 'Todo', priority: 'Low' },
      ];

      const getPriorityVariant = (priority: string) => {
        switch (priority) {
          case 'Critical':
            return 'destructive';
          case 'High':
            return 'default';
          case 'Medium':
            return 'secondary';
          case 'Low':
            return 'outline';
          default:
            return 'outline';
        }
      };

      return { args, tasks, getPriorityVariant, Badge };
    },
    template: `
      <Table v-bind="args">
        <TableHeader>
          <TableRow>
            <TableHead class="w-12">
              <Checkbox />
            </TableHead>
            <TableHead>Task</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Priority</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="task in tasks" :key="task.id">
            <TableCell>
              <Checkbox />
            </TableCell>
            <TableCell class="font-medium">{{ task.title }}</TableCell>
            <TableCell>{{ task.status }}</TableCell>
            <TableCell>
              <Badge :variant="getPriorityVariant(task.priority)">
                {{ task.priority }}
              </Badge>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    `,
  }),
};

export const WithAvatars: Story = {
  render: args => ({
    components: {
      Table,
      TableBody,
      TableCell,
      TableHead,
      TableHeader,
      TableRow,
      Avatar,
      AvatarFallback,
      AvatarImage,
      Badge,
    },
    setup() {
      const team = [
        {
          id: 1,
          name: 'John Doe',
          email: 'john@company.com',
          role: 'Frontend Developer',
          status: 'Active',
          avatar: '/avatars/john.jpg',
        },
        {
          id: 2,
          name: 'Jane Smith',
          email: 'jane@company.com',
          role: 'Backend Developer',
          status: 'Active',
          avatar: '/avatars/jane.jpg',
        },
        {
          id: 3,
          name: 'Bob Johnson',
          email: 'bob@company.com',
          role: 'Designer',
          status: 'Away',
          avatar: '/avatars/bob.jpg',
        },
        {
          id: 4,
          name: 'Alice Brown',
          email: 'alice@company.com',
          role: 'Product Manager',
          status: 'Active',
          avatar: '/avatars/alice.jpg',
        },
      ];

      const getInitials = (name: string) => {
        return name
          .split(' ')
          .map(n => n[0])
          .join('');
      };

      return { args, team, getInitials, Badge };
    },
    template: `
      <Table v-bind="args">
        <TableHeader>
          <TableRow>
            <TableHead>Member</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="member in team" :key="member.id">
            <TableCell>
              <div class="flex items-center gap-3">
                <Avatar class="size-8">
                  <AvatarImage :src="member.avatar" :alt="member.name" />
                  <AvatarFallback>{{ getInitials(member.name) }}</AvatarFallback>
                </Avatar>
                <div>
                  <div class="font-medium">{{ member.name }}</div>
                  <div class="text-xs text-muted-foreground">{{ member.email }}</div>
                </div>
              </div>
            </TableCell>
            <TableCell>{{ member.role }}</TableCell>
            <TableCell>
              <Badge :variant="member.status === 'Active' ? 'default' : 'secondary'">
                {{ member.status }}
              </Badge>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    `,
  }),
};

export const Sortable: Story = {
  render: args => ({
    components: {
      Table,
      TableBody,
      TableCell,
      TableHead,
      TableHeader,
      TableRow,
      Button,
      ArrowUpDown,
    },
    setup() {
      const products = [
        { id: 1, name: 'Laptop Pro', category: 'Electronics', price: 1299, stock: 45 },
        { id: 2, name: 'Wireless Mouse', category: 'Electronics', price: 29, stock: 120 },
        { id: 3, name: 'Office Chair', category: 'Furniture', price: 299, stock: 8 },
        { id: 4, name: 'Standing Desk', category: 'Furniture', price: 599, stock: 15 },
        { id: 5, name: 'Headphones', category: 'Electronics', price: 199, stock: 67 },
      ];
      return { args, products, ArrowUpDown };
    },
    template: `
      <Table v-bind="args">
        <TableHeader>
          <TableRow>
            <TableHead>
              <Button variant="ghost" class="h-auto p-0">
                Product Name
                <ArrowUpDown class="ml-2 size-4" />
              </Button>
            </TableHead>
            <TableHead>
              <Button variant="ghost" class="h-auto p-0">
                Category
                <ArrowUpDown class="ml-2 size-4" />
              </Button>
            </TableHead>
            <TableHead class="text-right">
              <Button variant="ghost" class="h-auto p-0">
                Price
                <ArrowUpDown class="ml-2 size-4" />
              </Button>
            </TableHead>
            <TableHead class="text-right">
              <Button variant="ghost" class="h-auto p-0">
                Stock
                <ArrowUpDown class="ml-2 size-4" />
              </Button>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="product in products" :key="product.id">
            <TableCell class="font-medium">{{ product.name }}</TableCell>
            <TableCell>{{ product.category }}</TableCell>
            <TableCell class="text-right">\${{ product.price }}</TableCell>
            <TableCell class="text-right">{{ product.stock }}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    `,
  }),
};

export const EmptyState: Story = {
  render: args => ({
    components: { Table, TableBody, TableCell, TableHead, TableHeader, TableRow },
    setup() {
      return { args };
    },
    template: `
      <Table v-bind="args">
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell colspan="4" class="h-24 text-center text-muted-foreground">
              No data available.
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    `,
  }),
};
