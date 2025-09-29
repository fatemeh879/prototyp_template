<script setup lang="ts">
import { computed, ref } from 'vue';
import DetailPage from '@/components/templates/DetailPage.vue';
import companyDefaults from '@/assets/data/companySettings.json';
import { useToast } from '@/composables/useToast';
import { useCompanySettings } from '@/composables/useCompanySettings';
import { Input } from '@/ui/input';
import { Label } from '@/ui/label';
import { Button } from '@/ui/button';
import { Upload } from 'lucide-vue-next';
import VismaLogin from '@/components/common/VismaLogin.vue';
import EmailTestComponent from '@/components/features/email/EmailTestComponent.vue';

const { success, error } = useToast();

const { updateSettings, setLogoUrl } = useCompanySettings();
const fileInputRef = ref<HTMLInputElement | null>(null);

const data = ref<Record<string, unknown>>({
  companyName: companyDefaults.companyName,
  street: companyDefaults.address.street,
  zip: companyDefaults.address.zip,
  city: companyDefaults.address.city,
  country: companyDefaults.address.country,
  contactName: companyDefaults.contact.name,
  contactEmail: companyDefaults.contact.email,
  contactPhone: companyDefaults.contact.phone,
  logoUrl: companyDefaults.logoUrl,
});

// Breadcrumbs for header
const breadcrumbs = computed(() => [
  { label: 'Inställningar', to: '/settings' },
  { label: 'Företagsinställningar', to: '/settings/company-settings', isCurrentPage: true },
]);

// Track original data for change detection
const originalData = ref<Record<string, unknown>>({ ...data.value });

const mainFields = [
  {
    key: 'companyName',
    label: 'Företagsnamn',
    type: 'text' as const,
    value: String(data.value['companyName'] ?? ''),
  },
  {
    key: 'street',
    label: 'Adress',
    type: 'text' as const,
    value: String(data.value['street'] ?? ''),
  },
  {
    key: 'zip',
    label: 'Postnummer',
    type: 'text' as const,
    value: String(data.value['zip'] ?? ''),
  },
  { key: 'city', label: 'Ort', type: 'text' as const, value: String(data.value['city'] ?? '') },
  {
    key: 'country',
    label: 'Land',
    type: 'text' as const,
    value: String(data.value['country'] ?? ''),
  },
  {
    key: 'contactName',
    label: 'Kontaktperson',
    type: 'text' as const,
    value: String(data.value['contactName'] ?? ''),
  },
  {
    key: 'contactEmail',
    label: 'Kontakt e-post',
    type: 'text' as const,
    value: String(data.value['contactEmail'] ?? ''),
  },
  {
    key: 'contactPhone',
    label: 'Kontakt telefon',
    type: 'text' as const,
    value: String(data.value['contactPhone'] ?? ''),
  },
];

const handleFieldChange = (key: string, value: unknown) => {
  data.value[key] = value as never;
};

// Change detection similar to other detail pages
const isDirty = computed(() => {
  const keys = mainFields.map(f => f.key);
  for (const key of keys) {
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

const handleSave = () => {
  try {
    // Placeholder: här skulle vi spara till backend eller localStorage
    updateSettings({
      companyName: String(data.value['companyName'] ?? ''),
      street: String(data.value['street'] ?? ''),
      zip: String(data.value['zip'] ?? ''),
      city: String(data.value['city'] ?? ''),
      country: String(data.value['country'] ?? ''),
      contactName: String(data.value['contactName'] ?? ''),
      contactEmail: String(data.value['contactEmail'] ?? ''),
      contactPhone: String(data.value['contactPhone'] ?? ''),
      logoUrl: String(data.value['logoUrl'] ?? ''),
    });
    // Update baseline after save
    originalData.value = { ...data.value };
    success('Sparat', 'Företagsinställningarna har sparats.');
  } catch (_error) {
    error('Fel', 'Kunde inte spara företagsinställningarna.');
  }
};

const handleDiscard = () => {
  data.value = { ...originalData.value };
};

const fileName = ref<string>('');

const handleLogoChange = (event: Event) => {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  if (!file) return;
  if (!file.type.includes('png')) {
    error('Ogiltig fil', 'Logotyp måste vara en PNG med transparens.');
    return;
  }
  fileName.value = file.name;
  const reader = new FileReader();
  reader.onload = () => {
    data.value['logoUrl'] = reader.result as string;
    setLogoUrl(String(data.value['logoUrl']));
    success('Logotyp uppladdad', 'Förhandsvisas nu och används i sidomenyn.');
  };
  reader.readAsDataURL(file);
};
</script>

<template>
  <div class="w-full">
    <DetailPage
      title="Företagsinställningar"
      :breadcrumbs="breadcrumbs"
      :data="data"
      :main-fields="mainFields"
      :show-stats="false"
      :has-unsaved-changes="isDirty"
      :original-data="originalData"
      @field-change="handleFieldChange"
      @save="handleSave"
      @discard-changes="handleDiscard"
      @back="$router.back()"
    >
      <template #main-content="{ data: d }">
        <div class="bg-background rounded-lg border p-4">
          <h3 class="text-body font-semibold flex items-center text-foreground/80 mb-2 gap-2">
            Logotyp
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="flex items-center">
              <img :src="d['logoUrl'] as string" alt="Logotyp" class="h-10 object-contain" />
            </div>
            <div class="space-y-1">
              <div class="flex items-center gap-2">
                <input
                  id="company-logo"
                  ref="fileInputRef"
                  type="file"
                  accept="image/png"
                  class="hidden"
                  @change="handleLogoChange"
                />
                <Button
                  type="button"
                  variant="default"
                  size="sm"
                  class="h-8 text-form-input"
                  @click="() => (fileInputRef as HTMLInputElement | null)?.click()"
                >
                  <Upload class="h-4 w-4 mr-2" />
                  Välj fil
                </Button>
                <span v-if="fileName" class="text-caption text-foreground/70">{{ fileName }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-background rounded-lg border p-4 mt-4">
          <h3 class="text-body font-semibold flex items-center text-foreground/80 mb-2 gap-2">
            Grundläggande information
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2 gap-x-4">
            <div v-for="field in mainFields" :key="field.key" class="space-y-1">
              <Label class="label-xs">{{ field.label }}</Label>
              <Input
                v-if="field.type === 'text'"
                :model-value="String(d[field.key] ?? '')"
                class="form-xs"
                @update:model-value="val => handleFieldChange(field.key, val)"
              />
            </div>
          </div>
        </div>

        <!-- Visma Integration Section -->
        <VismaLogin />

        <!-- Email Integration Section -->
        <EmailTestComponent />
      </template>
    </DetailPage>
  </div>
</template>
