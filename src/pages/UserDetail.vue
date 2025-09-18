<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import DetailPage from '@/components/templates/DetailPage.vue';
import { Button } from '@/ui/button';
import { useApiItem } from '@/composables/useApi';
import { useToast } from '@/composables/useToast';
import { useAuth } from '@/composables/useAuth';
import api from '@/api';
import type { DetailedPermissionGroup } from '@/types/domain/entities';

// Define the enhanced user type that includes permission group
interface UserWithDetails {
  id: number;
  name: string;
  email: string;
  password?: string;
  permissionID: number;
  role?: string;
  permissionGroup?: DetailedPermissionGroup;
}

// Auth user type (avoiding deprecated type)
interface CurrentUser {
  id: string | number;
  name: string;
  email: string;
  role: string;
  permissionGroup?: {
    name: string;
  };
}

const route = useRoute();
const router = useRouter();
const { success, error: showError } = useToast();
const { currentUser } = useAuth();

// Get user ID from route params or use current user's ID for "my account"
const userId = computed(() => {
  const routeId = route.params['id'] as string;

  // If we have a route ID, use it
  if (routeId) {
    return routeId;
  }

  // If no route ID and we're on the my-account route, use current user's ID
  if (route.name === 'settings-my-account' && currentUser.value) {
    return currentUser.value.id.toString();
  }

  return null;
});

// Check if this is the "my account" view
const isMyAccount = computed(
  () => route.name === 'settings-my-account' || route.path === '/settings/my-account'
);

// Fetch user data with permission group relationship
const {
  data: user,
  loading: isLoading,
  error: userError,
  refresh: refreshUser,
} = useApiItem(
  () => {
    if (!userId.value) {
      throw new Error('No user ID available');
    }
    return api.users.getById(userId.value, { include: ['permissionGroup'] });
  },
  {
    cacheKey: userId.value ? `user-${userId.value}-with-permissions` : 'no-user',
    immediate: !!userId.value,
  }
);

// Get the permission group name from the enhanced user data
const userPermissionGroup = computed(() => {
  const u = user.value as UserWithDetails | null;
  if (!u) return 'Laddar...';
  if (u.permissionGroup?.name) return u.permissionGroup.name;
  return 'Okänd grupp';
});

// DetailPage-compatible data model
const data = ref<Record<string, unknown>>({
  name: '',
  email: '',
  password: '',
  permissionGroup: '',
});

// Remove separate password data since it's now in the main form

// Store original values for reset functionality
const originalData = ref<Record<string, unknown>>({ ...data.value });

// Change detection
const hasUnsavedChanges = computed(() => {
  const fields = ['name', 'email', 'password'];
  for (const key of fields) {
    const currentValue = data.value[key];
    const originalValue = originalData.value[key];
    if (
      (currentValue === null || currentValue === undefined || currentValue === '') &&
      (originalValue === null || originalValue === undefined || originalValue === '')
    )
      continue;
    if (String(currentValue ?? '') !== String(originalValue ?? '')) return true;
  }
  return false;
});

// Loading and error states
const hasError = computed(() => userError.value !== null);
const isSaving = ref(false);

// Update data model when user data is loaded
const updateUserProfile = () => {
  const u = user.value as UserWithDetails | null;
  if (u) {
    data.value = {
      name: u.name ?? '',
      email: u.email ?? '',
      password: '', // Always empty for security
      permissionGroup: userPermissionGroup.value,
    };
    originalData.value = { ...data.value };
  } else if (isMyAccount.value && currentUser.value) {
    const currentUserTyped = currentUser.value as CurrentUser;
    data.value = {
      name: currentUserTyped.name ?? '',
      email: currentUserTyped.email ?? '',
      password: '', // Always empty for security
      permissionGroup: currentUserTyped.role ?? '',
    };
    originalData.value = { ...data.value };
  }
};

// Simple password validation
const validatePassword = (password: string) => {
  const errors: string[] = [];
  if (password.length > 0 && password.length < 8) {
    errors.push('Lösenordet måste vara minst 8 tecken');
  }
  if (password.length > 0 && !/[A-Z]/.test(password)) {
    errors.push('Lösenordet måste innehålla minst en stor bokstav');
  }
  if (password.length > 0 && !/[a-z]/.test(password)) {
    errors.push('Lösenordet måste innehålla minst en liten bokstav');
  }
  if (password.length > 0 && !/[0-9]/.test(password)) {
    errors.push('Lösenordet måste innehålla minst en siffra');
  }
  return { isValid: password.length === 0 || errors.length === 0, errors };
};

const saveChanges = async () => {
  if (!userId.value) return;

  // For regular users, we need user.value to get permissionID
  // For "My Account", we can use currentUser as fallback
  const sourceUser = user.value as UserWithDetails | null;
  if (!sourceUser && !isMyAccount.value) return;

  const currentUserTyped = currentUser.value as CurrentUser | null;
  if (isMyAccount.value && !currentUserTyped) return;

  isSaving.value = true;

  // Validate password if provided
  const passwordValue = String(data.value['password'] ?? '');
  if (passwordValue) {
    const passwordValidation = validatePassword(passwordValue);
    if (!passwordValidation.isValid) {
      showError(passwordValidation.errors.join(', '));
      isSaving.value = false;
      return;
    }
  }

  const updateData: Record<string, unknown> = {
    name: String(data.value['name'] ?? ''),
    email: String(data.value['email'] ?? ''),
    permissionID: sourceUser?.permissionID ?? sourceUser?.permissionGroup?.id, // Keep existing permission
  };

  // Only include password if it's not empty
  if (passwordValue) {
    // Update password separately using the updatePassword API
    try {
      const passwordResponse = await api.users.updatePassword(userId.value, passwordValue);
      if (!passwordResponse.success) {
        showError(passwordResponse.error?.message ?? 'Ett fel uppstod vid uppdatering av lösenord');
        isSaving.value = false;
        return;
      }
    } catch (_passwordError) {
      showError('Ett oväntat fel uppstod vid uppdatering av lösenord');
      isSaving.value = false;
      return;
    }
  }

  try {
    const response = await api.users.update(userId.value, updateData);

    if (response.success && response.data) {
      // Update local data immediately
      if (user.value) {
        // Use spread operator instead of Object.assign for better compatibility
        user.value = { ...(user.value as UserWithDetails), ...response.data } as UserWithDetails;
      }

      // If this is "my account", also update the current user in auth
      if (isMyAccount.value && currentUser.value) {
        const currentUserTyped = currentUser.value as CurrentUser;
        currentUserTyped.name = response.data.name;
        currentUserTyped.email = response.data.email;
        // Update localStorage as well - using try-catch for safety
        try {
          const userString = JSON.stringify(currentUser.value);
          localStorage.setItem('currentUser', userString);
        } catch (_storageError) {
          // Ignore localStorage errors in case it's not available
        }
      }

      success('Ändringar sparade');

      // Update original values
      originalData.value = { ...data.value };
    } else {
      showError(response.error?.message ?? 'Ett fel uppstod vid sparande');
    }
  } catch (_error) {
    showError('Ett oväntat fel uppstod vid sparande');
  } finally {
    isSaving.value = false;
  }
};

const resetChanges = () => {
  data.value = { ...originalData.value };
  // Clear password field on reset
  data.value['password'] = '';
};

// Handlers for DetailPage
const handleFieldChange = (key: string, value: unknown) => {
  data.value[key] = value as never;
};

const handleDiscard = () => {
  resetChanges();
};

const handleBack = () => {
  if (isMyAccount.value) {
    // For "My Account", go back to dashboard/home instead of /settings to avoid navigation loop
    router.push('/home');
  } else {
    // For regular user details, go back to login accounts list
    router.push('/settings/login-accounts');
  }
};

// Breadcrumbs
const breadcrumbs = computed(() => {
  if (isMyAccount.value) {
    return [
      { label: 'Hem', to: '/home' },
      { label: 'Mitt konto', to: '/settings/my-account', isCurrentPage: true },
    ];
  }
  return [
    { label: 'Inställningar', to: '/settings' },
    { label: 'Inloggningskonton', to: '/settings/login-accounts' },
    { label: 'Användardetaljer', to: route.fullPath, isCurrentPage: true },
  ];
});

// Watch for changes in user data to populate fields
watch(
  user,
  () => {
    if (user.value) {
      updateUserProfile();
    }
  },
  { immediate: true }
);

// Watch for changes in currentUser (for my account case)
watch(
  currentUser,
  () => {
    if (isMyAccount.value && currentUser.value && !user.value) {
      // Trigger a refresh when current user becomes available
      refreshUser();
    }
  },
  { immediate: true }
);

// Component lifecycle
onMounted(() => {
  // Initial update when component mounts
  if (user.value) {
    updateUserProfile();
  }
});
</script>

<template>
  <div class="w-full">
    <!-- Loading State -->
    <div v-if="isLoading" class="flex items-center justify-center py-12">
      <div class="text-center">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4" />
        <p class="text-muted-foreground">Laddar användarinformation...</p>
      </div>
    </div>

    <!-- Error State -->
    <div v-else-if="hasError" class="flex items-center justify-center py-12">
      <div class="text-center">
        <p class="text-destructive mb-2">Ett fel uppstod vid laddning av användarinformation</p>
        <Button variant="outline" @click="refreshUser">Försök igen</Button>
      </div>
    </div>

    <!-- Not Found State -->
    <div v-else-if="!user" class="flex items-center justify-center h-64">
      <div class="text-center">
        <h3 class="text-lg font-semibold text-muted-foreground">Användare hittades inte</h3>
        <p class="text-body mt-2">Den begärda användaren kunde inte hittas.</p>
        <Button class="mt-4" @click="() => router.push('/settings/login-accounts')">
          Tillbaka till användare
        </Button>
      </div>
    </div>

    <!-- Detail Page -->
    <DetailPage
      v-else
      :title="(user as UserWithDetails)?.name ?? 'Användare'"
      :breadcrumbs="breadcrumbs"
      :data="data"
      :main-fields="[
        { key: 'name', label: 'Namn', type: 'text', value: String(data['name'] ?? '') },
        { key: 'email', label: 'E-post', type: 'text', value: String(data['email'] ?? '') },
        {
          key: 'password',
          label: 'Lösenord',
          type: 'password',
          value: String(data['password'] ?? ''),
        },
        {
          key: 'permissionGroup',
          label: 'Behörighetsgrupp',
          type: 'text',
          value: String(data['permissionGroup'] ?? ''),
          readonly: true,
        },
      ]"
      :show-stats="false"
      :has-unsaved-changes="hasUnsavedChanges"
      :original-data="originalData"
      @field-change="handleFieldChange"
      @save="saveChanges"
      @discard-changes="handleDiscard"
      @back="handleBack"
    />
  </div>
</template>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.toast-enter-from {
  opacity: 0;
  transform: translateX(16px) scale(0.98);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(16px) scale(0.98);
}
</style>
