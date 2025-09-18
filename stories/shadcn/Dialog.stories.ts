import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';
import { Copy, Edit, Trash2, Plus, User, Mail, Phone } from 'lucide-vue-next';
import Dialog from '@/ui/dialog/Dialog.vue';
import DialogContent from '@/ui/dialog/DialogContent.vue';
import DialogDescription from '@/ui/dialog/DialogDescription.vue';
import DialogHeader from '@/ui/dialog/DialogHeader.vue';
import DialogTitle from '@/ui/dialog/DialogTitle.vue';
import DialogTrigger from '@/ui/dialog/DialogTrigger.vue';
import DialogFooter from '@/ui/dialog/DialogFooter.vue';
import DialogClose from '@/ui/dialog/DialogClose.vue';
import Button from '@/ui/button/Button.vue';
import Input from '@/ui/input/Input.vue';
import Label from '@/ui/label/Label.vue';
import Textarea from '@/ui/textarea/Textarea.vue';

const meta: Meta<typeof Dialog> = {
  title: 'Shadcn/Dialog',
  component: Dialog,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A styled dialog component for displaying modal content with overlay and focus management.',
      },
    },
  },
  argTypes: {
    open: {
      control: 'boolean',
      description: 'Whether the dialog is open',
    },
    modal: {
      control: 'boolean',
      description: 'Whether the dialog is modal',
    },
  },
  args: {
    modal: true,
  },
};

export default meta;
type Story = StoryObj<typeof Dialog>;

export const Default: Story = {
  render: args => ({
    components: {
      Dialog,
      DialogContent,
      DialogDescription,
      DialogHeader,
      DialogTitle,
      DialogTrigger,
      Button,
    },
    setup() {
      return { args };
    },
    template: `
      <Dialog v-bind="args">
        <DialogTrigger as-child>
          <Button variant="outline">Open Dialog</Button>
        </DialogTrigger>
        <DialogContent class="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Share link</DialogTitle>
            <DialogDescription>
              Anyone who has this link will be able to view this.
            </DialogDescription>
          </DialogHeader>
          <div class="flex items-center space-x-2">
            <div class="grid flex-1 gap-2">
              <Label for="link" class="sr-only">Link</Label>
              <Input id="link" defaultValue="https://ui.shadcn.com/docs/installation" readonly />
            </div>
            <Button type="submit" size="sm" class="px-3">
              <Copy class="size-4" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    `,
  }),
};

export const WithFooter: Story = {
  render: args => ({
    components: {
      Dialog,
      DialogContent,
      DialogDescription,
      DialogHeader,
      DialogTitle,
      DialogTrigger,
      DialogFooter,
      DialogClose,
      Button,
    },
    setup() {
      return { args };
    },
    template: `
      <Dialog v-bind="args">
        <DialogTrigger as-child>
          <Button>Edit Profile</Button>
        </DialogTrigger>
        <DialogContent class="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you're done.
            </DialogDescription>
          </DialogHeader>
          <div class="grid gap-4 py-4">
            <div class="grid grid-cols-4 items-center gap-4">
              <Label for="name" class="text-right">Name</Label>
              <Input id="name" defaultValue="Pedro Duarte" class="col-span-3" />
            </div>
            <div class="grid grid-cols-4 items-center gap-4">
              <Label for="username" class="text-right">Username</Label>
              <Input id="username" defaultValue="@peduarte" class="col-span-3" />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    `,
  }),
};

export const ContactForm: Story = {
  render: args => ({
    components: {
      Dialog,
      DialogContent,
      DialogDescription,
      DialogHeader,
      DialogTitle,
      DialogTrigger,
      DialogFooter,
      Button,
      Input,
      Label,
      Textarea,
      Plus,
      User,
      Mail,
      Phone,
    },
    setup() {
      const name = ref('');
      const email = ref('');
      const phone = ref('');
      const message = ref('');
      return { args, name, email, phone, message, Plus, User, Mail, Phone };
    },
    template: `
      <Dialog v-bind="args">
        <DialogTrigger as-child>
          <Button>
            <Plus class="size-4 mr-2" />
            Add Contact
          </Button>
        </DialogTrigger>
        <DialogContent class="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add New Contact</DialogTitle>
            <DialogDescription>
              Add a new contact to your address book.
            </DialogDescription>
          </DialogHeader>
          <div class="space-y-4 py-4">
            <div class="space-y-2">
              <Label for="contact-name" class="flex items-center gap-2">
                <User class="size-4" />
                Full Name
              </Label>
              <Input id="contact-name" v-model="name" placeholder="Enter full name" />
            </div>
            <div class="space-y-2">
              <Label for="contact-email" class="flex items-center gap-2">
                <Mail class="size-4" />
                Email
              </Label>
              <Input id="contact-email" v-model="email" type="email" placeholder="Enter email address" />
            </div>
            <div class="space-y-2">
              <Label for="contact-phone" class="flex items-center gap-2">
                <Phone class="size-4" />
                Phone
              </Label>
              <Input id="contact-phone" v-model="phone" placeholder="Enter phone number" />
            </div>
            <div class="space-y-2">
              <Label for="contact-message">Notes</Label>
              <Textarea id="contact-message" v-model="message" placeholder="Add any notes..." />
            </div>
          </div>
          <DialogFooter class="flex gap-2">
            <DialogClose as-child>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Add Contact</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    `,
  }),
};

export const ConfirmationDialog: Story = {
  render: args => ({
    components: {
      Dialog,
      DialogContent,
      DialogDescription,
      DialogHeader,
      DialogTitle,
      DialogTrigger,
      DialogFooter,
      DialogClose,
      Button,
      Trash2,
    },
    setup() {
      return { args, Trash2 };
    },
    template: `
      <Dialog v-bind="args">
        <DialogTrigger as-child>
          <Button variant="destructive">
            <Trash2 class="size-4 mr-2" />
            Delete Item
          </Button>
        </DialogTrigger>
        <DialogContent class="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Are you absolutely sure?</DialogTitle>
            <DialogDescription>
              This action cannot be undone. This will permanently delete the item 
              and remove it from our servers.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter class="flex gap-2">
            <DialogClose as-child>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button variant="destructive">Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    `,
  }),
};

export const Controlled: Story = {
  render: args => ({
    components: {
      Dialog,
      DialogContent,
      DialogDescription,
      DialogHeader,
      DialogTitle,
      DialogTrigger,
      DialogFooter,
      Button,
    },
    setup() {
      const isOpen = ref(false);
      const openDialog = () => {
        isOpen.value = true;
      };
      const closeDialog = () => {
        isOpen.value = false;
      };
      return { args, isOpen, openDialog, closeDialog };
    },
    template: `
      <div class="space-y-4">
        <div class="flex gap-2">
          <Button @click="openDialog">Open Dialog</Button>
          <Button variant="outline" @click="closeDialog" :disabled="!isOpen">Close Dialog</Button>
        </div>
        <p class="text-sm text-muted-foreground">Dialog is {{ isOpen ? 'open' : 'closed' }}</p>
        
        <Dialog v-bind="args" v-model:open="isOpen">
          <DialogContent class="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Controlled Dialog</DialogTitle>
              <DialogDescription>
                This dialog's open state is controlled externally.
              </DialogDescription>
            </DialogHeader>
            <div class="py-4">
              <p>You can control this dialog from outside buttons.</p>
            </div>
            <DialogFooter>
              <Button @click="closeDialog">Close</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    `,
  }),
};

export const LargeContent: Story = {
  render: args => ({
    components: {
      Dialog,
      DialogContent,
      DialogDescription,
      DialogHeader,
      DialogTitle,
      DialogTrigger,
      DialogFooter,
      Button,
    },
    setup() {
      return { args };
    },
    template: `
      <Dialog v-bind="args">
        <DialogTrigger as-child>
          <Button variant="outline">View Terms</Button>
        </DialogTrigger>
        <DialogContent class="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Terms of Service</DialogTitle>
            <DialogDescription>
              Please read our terms of service carefully.
            </DialogDescription>
          </DialogHeader>
          <div class="py-4 space-y-4 text-sm">
            <div>
              <h3 class="font-semibold mb-2">1. Introduction</h3>
              <p>Welcome to our service. These terms and conditions outline the rules and regulations for the use of our website and services.</p>
            </div>
            <div>
              <h3 class="font-semibold mb-2">2. Acceptance of Terms</h3>
              <p>By accessing and using this service, you accept and agree to be bound by the terms and provision of this agreement.</p>
            </div>
            <div>
              <h3 class="font-semibold mb-2">3. Use License</h3>
              <p>Permission is granted to temporarily download one copy of the materials on our website for personal, non-commercial transitory viewing only.</p>
            </div>
            <div>
              <h3 class="font-semibold mb-2">4. Disclaimer</h3>
              <p>The materials on our website are provided on an 'as is' basis. We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties including without limitation, implied warranties or conditions of merchantability.</p>
            </div>
            <div>
              <h3 class="font-semibold mb-2">5. Limitations</h3>
              <p>In no event shall our company or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on our website.</p>
            </div>
            <div>
              <h3 class="font-semibold mb-2">6. Privacy Policy</h3>
              <p>Your privacy is important to us. Our Privacy Policy explains how we collect, use, and protect your information when you use our service.</p>
            </div>
          </div>
          <DialogFooter>
            <DialogClose as-child>
              <Button>I Understand</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    `,
  }),
};
