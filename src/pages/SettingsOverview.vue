<template>
  <div>
    <StandardHeader title="Settings" :breadcrumbs="breadcrumbItems" />

    <div class="container mx-auto p-6 space-y-6">
      <!-- User Profile Section -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Role & Profile Card -->
        <Card>
          <CardHeader>
            <CardTitle class="flex items-center gap-2">
              <User class="h-5 w-5" />
              Profile & Role
            </CardTitle>
            <CardDescription>Your current role and profile information</CardDescription>
          </CardHeader>
          <CardContent class="space-y-4">
            <div v-if="currentUser">
              <div class="space-y-3">
                <div>
                  <Label class="text-form-label">Name</Label>
                  <div class="text-body font-medium">{{ currentUser.name }}</div>
                </div>
                <div>
                  <Label class="text-form-label">Email</Label>
                  <div class="text-body">{{ currentUser.email }}</div>
                </div>
                <div>
                  <Label class="text-form-label">Role</Label>
                  <Badge :variant="getRoleVariant(currentUser.role)">
                    {{ getRoleLabel(currentUser.role) }}
                  </Badge>
                </div>
                <div v-if="currentUser.permissionGroup">
                  <Label class="text-form-label">Permission Group</Label>
                  <div class="text-body">{{ currentUser.permissionGroup.name }}</div>
                </div>
              </div>
            </div>
            <div v-else class="text-muted-foreground">Not logged in</div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" @click="goToMyAccount">Edit Profile</Button>
          </CardFooter>
        </Card>

        <!-- Default Filters Card -->
        <Card>
          <CardHeader>
            <CardTitle class="flex items-center gap-2">
              <Filter class="h-5 w-5" />
              Default Filters
            </CardTitle>
            <CardDescription>Configure your default activity filters</CardDescription>
          </CardHeader>
          <CardContent class="space-y-4">
            <div class="space-y-3">
              <div>
                <Label class="text-form-label">Default View</Label>
                <Select v-model="settings.defaultView">
                  <SelectTrigger>
                    <SelectValue placeholder="Select default view..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dashboard">Dashboard (Kanban)</SelectItem>
                    <SelectItem value="list">All Activities (List)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label class="text-form-label">Default Time Filter</Label>
                <Select v-model="settings.defaultTimeFilter">
                  <SelectTrigger>
                    <SelectValue placeholder="Select time filter..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Time</SelectItem>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="week">This Week</SelectItem>
                    <SelectItem value="month">This Month</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label class="text-form-label">Default Owner Filter</Label>
                <Select v-model="settings.defaultOwnerFilter">
                  <SelectTrigger>
                    <SelectValue placeholder="Select owner filter..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Activities</SelectItem>
                    <SelectItem value="my">My Activities Only</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button :disabled="saving" @click="saveSettings">
              {{ saving ? 'Saving...' : 'Save Settings' }}
            </Button>
          </CardFooter>
        </Card>
      </div>

      <!-- Visma Sync Section -->
      <Card>
        <CardHeader>
          <CardTitle class="flex items-center gap-2">
            <RefreshCw class="h-5 w-5" />
            Visma Integration
          </CardTitle>
          <CardDescription>Sync customers and quotes from Visma system</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div class="text-center p-4 bg-muted rounded-lg">
              <div class="text-heading-sm font-semibold">{{ syncStats.customers }}</div>
              <div class="text-caption text-muted-foreground">Customers Synced</div>
            </div>
            <div class="text-center p-4 bg-muted rounded-lg">
              <div class="text-heading-sm font-semibold">{{ syncStats.quotes }}</div>
              <div class="text-caption text-muted-foreground">Quotes Synced</div>
            </div>
            <div class="text-center p-4 bg-muted rounded-lg">
              <div class="text-heading-sm font-semibold">{{ formatDate(syncStats.lastSync) }}</div>
              <div class="text-caption text-muted-foreground">Last Sync</div>
            </div>
          </div>

          <div
            v-if="syncStatus"
            class="mb-4 p-3 rounded-lg"
            :class="
              syncStatus.type === 'success'
                ? 'bg-green-50 text-green-800'
                : syncStatus.type === 'error'
                  ? 'bg-red-50 text-red-800'
                  : 'bg-blue-50 text-blue-800'
            "
          >
            <div class="flex items-center gap-2">
              <CheckCircle v-if="syncStatus.type === 'success'" class="h-4 w-4" />
              <AlertCircle v-else-if="syncStatus.type === 'error'" class="h-4 w-4" />
              <Clock v-else class="h-4 w-4" />
              <span class="text-caption font-medium">{{ syncStatus.message }}</span>
            </div>
          </div>
        </CardContent>
        <CardFooter class="gap-2">
          <Button :disabled="syncing" variant="default" @click="syncNow">
            <RefreshCw :class="['h-4 w-4 mr-2', syncing && 'animate-spin']" />
            {{ syncing ? 'Syncing...' : 'Sync Now' }}
          </Button>
          <Button variant="outline" @click="viewSyncHistory">View History</Button>
        </CardFooter>
      </Card>

      <!-- Quick Actions -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card class="cursor-pointer hover:bg-muted/50 transition-colors" @click="goToMyAccount">
          <CardContent class="p-4 text-center">
            <User class="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
            <div class="text-body font-medium">My Account</div>
            <div class="text-caption text-muted-foreground">Profile settings</div>
          </CardContent>
        </Card>

        <Card
          class="cursor-pointer hover:bg-muted/50 transition-colors"
          @click="goToCompanySettings"
        >
          <CardContent class="p-4 text-center">
            <Building class="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
            <div class="text-body font-medium">Company</div>
            <div class="text-caption text-muted-foreground">Company settings</div>
          </CardContent>
        </Card>

        <Card
          class="cursor-pointer hover:bg-muted/50 transition-colors"
          @click="goToPermissionGroups"
        >
          <CardContent class="p-4 text-center">
            <Shield class="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
            <div class="text-body font-medium">Permissions</div>
            <div class="text-caption text-muted-foreground">User permissions</div>
          </CardContent>
        </Card>

        <Card class="cursor-pointer hover:bg-muted/50 transition-colors" @click="goToLoginAccounts">
          <CardContent class="p-4 text-center">
            <Users class="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
            <div class="text-body font-medium">Users</div>
            <div class="text-caption text-muted-foreground">Manage users</div>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import {
  AlertCircle,
  Building,
  CheckCircle,
  Clock,
  Filter,
  RefreshCw,
  Shield,
  User,
  Users,
} from 'lucide-vue-next';
import StandardHeader from '@/components/layout/StandardHeader.vue';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/ui/card';
import { Button } from '@/ui/button';
import { Badge } from '@/ui/badge';
import { Label } from '@/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/ui/select';
import { useAuth } from '@/composables/useAuth';
import { useToast } from '@/composables/useToast';
import { useActivityService } from '@/composables/useActivityService';

const router = useRouter();
const { currentUser } = useAuth();
const { success: toastSuccess, error: toastError } = useToast();
const { getCustomers, getQuotes } = useActivityService();

// State
const saving = ref(false);
const syncing = ref(false);
const syncStatus = ref<{ type: 'success' | 'error' | 'info'; message: string } | null>(null);

// Settings
const settings = ref({
  defaultView: 'dashboard',
  defaultTimeFilter: 'week',
  defaultOwnerFilter: 'my',
});

// Sync statistics
const syncStats = ref({
  customers: 0,
  quotes: 0,
  lastSync: new Date().toISOString(),
});

// Breadcrumb
const breadcrumbItems = computed(() => [
  { label: 'Home', to: '/home' },
  { label: 'Settings', to: '/settings', isCurrentPage: true },
]);

// Methods
const getRoleVariant = (role: string) => {
  switch (role) {
    case 'admin':
      return 'destructive';
    case 'manager':
      return 'default';
    default:
      return 'secondary';
  }
};

const getRoleLabel = (role: string) => {
  switch (role) {
    case 'admin':
      return 'Administrator';
    case 'manager':
      return 'Manager';
    case 'user':
      return 'User';
    default:
      return role;
  }
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('sv-SE', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const saveSettings = async () => {
  try {
    saving.value = true;
    // In a real app, save to backend
    localStorage.setItem('userSettings', JSON.stringify(settings.value));
    toastSuccess('Settings saved successfully');
  } catch (error) {
    toastError('Failed to save settings');
  } finally {
    saving.value = false;
  }
};

const syncNow = async () => {
  try {
    syncing.value = true;
    syncStatus.value = { type: 'info', message: 'Starting sync with Visma...' };

    // Simulate sync process
    const [customersResponse, quotesResponse] = await Promise.all([getCustomers(), getQuotes()]);

    // Update stats
    if (customersResponse.success && customersResponse.data) {
      syncStats.value.customers = customersResponse.data.length;
    }
    if (quotesResponse.success && quotesResponse.data) {
      syncStats.value.quotes = quotesResponse.data.length;
    }

    syncStats.value.lastSync = new Date().toISOString();

    syncStatus.value = {
      type: 'success',
      message: `Successfully synced ${syncStats.value.customers} customers and ${syncStats.value.quotes} quotes`,
    };

    toastSuccess('Visma sync completed successfully');
  } catch (error) {
    syncStatus.value = { type: 'error', message: 'Failed to sync with Visma. Please try again.' };
    toastError('Sync failed');
  } finally {
    syncing.value = false;
  }
};

const viewSyncHistory = () => {
  // In a real app, show sync history
  toastSuccess('Sync history feature coming soon');
};

// Navigation methods
const goToMyAccount = () => router.push('/settings/my-account');
const goToCompanySettings = () => router.push('/settings/company-settings');
const goToPermissionGroups = () => router.push('/settings/permission-groups');
const goToLoginAccounts = () => router.push('/settings/login-accounts');

// Load initial data
const loadData = async () => {
  try {
    // Load saved settings
    const savedSettings = localStorage.getItem('userSettings');
    if (savedSettings) {
      settings.value = { ...settings.value, ...JSON.parse(savedSettings) };
    }

    // Load sync stats
    const [customersResponse, quotesResponse] = await Promise.all([getCustomers(), getQuotes()]);

    if (customersResponse.success && customersResponse.data) {
      syncStats.value.customers = customersResponse.data.length;
    }
    if (quotesResponse.success && quotesResponse.data) {
      syncStats.value.quotes = quotesResponse.data.length;
    }
  } catch (error) {
    console.error('Error loading settings data:', error);
  }
};

onMounted(() => {
  loadData();
});
</script>

