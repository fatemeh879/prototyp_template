<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import DetailPage from '@/components/templates/DetailPage.vue';
import { Switch } from '@/ui/switch';
import { Label } from '@/ui/label';
import { Button } from '@/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';
import { Building2, FileText, Settings, Shield, Users } from 'lucide-vue-next';
import { useApiItem } from '@/composables/useApi';
import type { DetailedPermissionGroup } from '@/types/domain';
import api from '@/api';

const route = useRoute();
const router = useRouter();

// Get permission group ID from route params
const permissionGroupId = computed(() => route.params['id'] as string);

// Breadcrumbs (match DetailPage prop types strictly)
const breadcrumbs = computed(() => [
  { label: 'Inställningar', to: '/settings' },
  { label: 'Användare', to: '/settings/users' },
  { label: 'Behörighetsgrupper', to: '/settings/permission-groups' },
  { label: 'Gruppdetaljer', to: route.fullPath, isCurrentPage: true },
]);

// Fetch permission group data
const {
  data: permissionGroup,
  loading: isLoading,
  error: permissionGroupError,
  refresh: refreshPermissionGroup,
} = useApiItem(
  () => {
    if (!permissionGroupId.value) {
      throw new Error('No permission group ID available');
    }
    return api.permissionGroups.getById(permissionGroupId.value);
  },
  {
    cacheKey: permissionGroupId.value ? `permission-group-${permissionGroupId.value}` : 'no-group',
    immediate: !!permissionGroupId.value,
  }
);

// Type the permission group data
const typedPermissionGroup = computed(() => {
  return permissionGroup.value as DetailedPermissionGroup | null;
});

// Convert to DetailPage data format for consumption by DetailPage
const detailPageData = computed<Record<string, unknown>>(() => {
  const group = typedPermissionGroup.value;
  if (!group) return {};
  return {
    ...group,
    type: group.name === 'Administratör' ? 'Systemgrupp' : 'Anpassad grupp',
  } as Record<string, unknown>;
});

// Extract commonly used fields as typed computed values
const groupId = computed(() => (typedPermissionGroup.value ? typedPermissionGroup.value.id : ''));
const groupName = computed(() =>
  typedPermissionGroup.value ? typedPermissionGroup.value.name : ''
);
const groupType = computed(() =>
  typedPermissionGroup.value && typedPermissionGroup.value.name === 'Administratör'
    ? 'Systemgrupp'
    : typedPermissionGroup.value
      ? 'Anpassad grupp'
      : ''
);

// Define all permissions with categories
const allPermissionDefinitions = [
  {
    key: 'administreraInloggningskonton',
    label: 'Administrera inloggningskonton',
    description: 'Skapa, redigera och ta bort inloggningskonton',
    category: 'Användarhantering',
  },
  {
    key: 'hanteraAnvandare',
    label: 'Hantera användare',
    description: 'Hantera användaruppgifter och inställningar',
    category: 'Användarhantering',
  },
  {
    key: 'laddaUppOchRedigera',
    label: 'Ladda upp och redigera',
    description: 'Ladda upp och redigera dokument',
    category: 'Dokumenthantering',
  },
  {
    key: 'visaOchLaddaNer',
    label: 'Visa och ladda ner',
    description: 'Visa och ladda ner dokument',
    category: 'Dokumenthantering',
  },
  {
    key: 'lasaPubliceradeNyheter',
    label: 'Läsa publicerade nyheter',
    description: 'Läsa och visa publicerade nyheter',
    category: 'Nyhetshantering',
  },
  {
    key: 'publiceranyheter',
    label: 'Publicera nyheter',
    description: 'Skapa och publicera nyheter',
    category: 'Nyhetshantering',
  },
  {
    key: 'administreraKategorier',
    label: 'Administrera kategorier',
    description: 'Hantera systemkategorier och struktur',
    category: 'Systemadministration',
  },
  {
    key: 'redigeraVerksamheter',
    label: 'Redigera verksamheter',
    description: 'Redigera befintliga verksamheter',
    category: 'Verksamhetshantering',
  },
  {
    key: 'skapaVerksamheter',
    label: 'Skapa verksamheter',
    description: 'Skapa nya verksamheter',
    category: 'Verksamhetshantering',
  },
];

// Category icons mapping
const categoryIcons: Record<string, unknown> = {
  Användarhantering: Users,
  Dokumenthantering: FileText,
  Nyhetshantering: FileText,
  Systemadministration: Settings,
  Verksamhetshantering: Building2,
};

// Permission state management
const permissionStates = ref<Record<string, boolean>>({});
const originalPermissionStates = ref<Record<string, boolean>>({});
const isDirty = ref(false);

// Update permission states when data is loaded
const updatePermissionStates = () => {
  if (!typedPermissionGroup.value) {
    permissionStates.value = {};
    originalPermissionStates.value = {};
    return;
  }

  const states: Record<string, boolean> = {};
  allPermissionDefinitions.forEach(permission => {
    const permissionGroup = typedPermissionGroup.value;
    if (!permissionGroup) return;
    const isGranted = permissionGroup[permission.key as keyof DetailedPermissionGroup] as boolean;
    states[permission.key] = !!isGranted;
  });
  permissionStates.value = { ...states };
  originalPermissionStates.value = { ...states };
  isDirty.value = false;
};

// Watch for data changes and update permission states
watch(
  typedPermissionGroup,
  newGroup => {
    if (newGroup) {
      updatePermissionStates();
    }
  },
  { immediate: true }
);

// Count granted permissions
const grantedPermissionsCount = computed(() => {
  return Object.values(permissionStates.value).filter(Boolean).length;
});

// Total permissions count
const totalPermissionsCount = computed(() => {
  return allPermissionDefinitions.length;
});

// Sidebar fields (right column - group information)
const sidebarFields = computed(() => [
  {
    key: 'id',
    label: 'Grupp-ID',
    type: 'text' as const,
    value: String(groupId.value ?? ''),
    readonly: true,
  },
  {
    key: 'name',
    label: 'Gruppnamn',
    type: 'text' as const,
    value: String(groupName.value ?? ''),
    readonly: true,
  },
  {
    key: 'type',
    label: 'Typ',
    type: 'text' as const,
    value: String(groupType.value ?? ''),
    readonly: true,
  },
]);

// Statistics
const stats = computed(() => {
  if (!typedPermissionGroup.value) {
    return [
      { label: 'Behörigheter', value: '0/0' },
      { label: 'Aktiva användare', value: '0' },
      { label: 'Systemgrupp', value: 'Nej' },
    ];
  }

  const isSystemGroup = typedPermissionGroup.value.name === 'Administratör';

  return [
    {
      label: 'Behörigheter',
      value: `${grantedPermissionsCount.value}/${totalPermissionsCount.value}`,
    },
    {
      label: 'Aktiva användare',
      value: isSystemGroup ? '1' : '2', // Mock data based on existing users
    },
    {
      label: 'Systemgrupp',
      value: isSystemGroup ? 'Ja' : 'Nej',
    },
  ];
});

// Check if permissions have changed
const checkDirtyState = () => {
  const hasChanges = Object.keys(permissionStates.value).some(
    key => permissionStates.value[key] !== originalPermissionStates.value[key]
  );
  isDirty.value = hasChanges;
};

// Handle permission changes
const handlePermissionChange = (permissionKey: string, value: boolean) => {
  permissionStates.value[permissionKey] = value;
  checkDirtyState();
};

// Save changes
const handleSave = async () => {
  if (!typedPermissionGroup.value || !isDirty.value) return;

  try {
    // Create updated permission group object
    const updatedGroup = { ...typedPermissionGroup.value };

    // Reset all permissions to false first
    allPermissionDefinitions.forEach(permission => {
      (updatedGroup as Record<string, unknown>)[permission.key] = false;
    });

    // Set permissions based on current states
    Object.entries(permissionStates.value).forEach(([key, value]) => {
      (updatedGroup as Record<string, unknown>)[key] = value;
    });

    // TODO: Replace with actual API call
    console.log('Saving permission group:', updatedGroup);

    // Update original state
    originalPermissionStates.value = { ...permissionStates.value };
    isDirty.value = false;

    // Show success message (you might want to use a toast here)
    console.log('Permissions saved successfully');
  } catch (error) {
    console.error('Error saving permissions:', error);
    // Handle error (show toast, etc.)
  }
};

// Discard changes
const handleDiscard = () => {
  permissionStates.value = { ...originalPermissionStates.value };
  isDirty.value = false;
};

// Methods
const goBack = () => {
  router.push('/settings/permission-groups');
};

// Updated readonly check
const isReadonly = computed(() => {
  return groupType.value === 'Systemgrupp';
});

// Group permissions by category for form display
const groupedPermissions = computed(() => {
  const groups: Record<string, typeof allPermissionDefinitions> = {};
  allPermissionDefinitions.forEach(permission => {
    const { category } = permission;
    groups[category] ??= [];
    groups[category].push(permission);
  });
  return groups;
});
</script>

<template>
  <div class="w-full">
    <!-- Loading State -->
    <div v-if="isLoading" class="flex items-center justify-center py-12">
      <div class="text-center">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4" />
        <p class="text-muted-foreground">Laddar behörighetsgrupp...</p>
      </div>
    </div>

    <!-- Error State -->
    <div v-else-if="permissionGroupError" class="flex items-center justify-center py-12">
      <div class="text-center">
        <p class="text-destructive mb-2">Ett fel uppstod vid laddning av behörighetsgruppen</p>
        <Button variant="outline" @click="refreshPermissionGroup">Försök igen</Button>
      </div>
    </div>

    <!-- Not Found State -->
    <div v-else-if="!typedPermissionGroup" class="flex items-center justify-center h-64">
      <div class="text-center">
        <h3 class="text-lg font-semibold text-muted-foreground">Behörighetsgrupp hittades inte</h3>
        <p class="text-caption mt-2">Den begärda behörighetsgruppen kunde inte hittas.</p>
        <Button class="mt-4" @click="goBack">Tillbaka till behörighetsgrupper</Button>
      </div>
    </div>

    <!-- Detail Page -->
    <DetailPage
      v-else
      :title="typedPermissionGroup.name"
      :breadcrumbs="breadcrumbs"
      :data="detailPageData"
      :sidebar-fields="sidebarFields"
      show-stats
      :stats="stats"
      :readonly="isReadonly"
      :has-unsaved-changes="isDirty"
      @back="goBack"
      @save="handleSave"
      @discard-changes="handleDiscard"
    >
      <template #main-content>
        <!-- Permissions Management Form -->
        <Card class="bg-background rounded-lg border">
          <CardHeader class="pb-4">
            <CardTitle class="text-lg font-semibold flex items-center gap-2">
              <Shield class="h-5 w-5 text-blue-600" />
              Behörigheter för gruppen
            </CardTitle>
            <p class="text-caption text-gray-600">
              Aktivera eller inaktivera behörigheter för denna grupp med hjälp av växlarna nedan.
            </p>
          </CardHeader>

          <CardContent class="pt-0 space-y-6">
            <!-- Permission Categories -->
            <div
              v-for="(permissions, category) in groupedPermissions"
              :key="category"
              class="space-y-3"
            >
              <!-- Category Header -->
              <div class="flex items-center gap-2 pb-2 border-b border-border">
                <component
                  :is="categoryIcons[category]"
                  v-if="categoryIcons[category]"
                  class="h-5 w-5 text-primary"
                />
                <h4 class="text-heading-sm font-semibold text-foreground">{{ category }}</h4>
              </div>

              <!-- Permissions in Category -->
              <div class="space-y-3">
                <div
                  v-for="permission in permissions"
                  :key="permission.key"
                  class="flex items-center gap-3"
                >
                  <Switch
                    :id="permission.key"
                    :model-value="permissionStates[permission.key] || false"
                    :disabled="isReadonly"
                    @update:model-value="handlePermissionChange(permission.key, $event)"
                  />
                  <div class="flex-1 bg-card/50 rounded-lg border border-border/50 p-2">
                    <Label
                      class="text-body font-medium text-foreground cursor-pointer"
                      :for="permission.key"
                    >
                      {{ permission.label }}
                    </Label>
                    <p
                      v-if="permission.description"
                      class="text-caption text-muted-foreground mt-1"
                    >
                      {{ permission.description }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </template>
    </DetailPage>
  </div>
</template>
