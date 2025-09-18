import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';
import CompanySettings from '@/pages/CompanySettings.vue';
import DetailPage from '@/components/templates/DetailPage.vue';

const meta: Meta<typeof CompanySettings> = {
  title: 'Pages/CompanySettings',
  component: CompanySettings,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Company settings page for managing company information, logo upload, and contact details.',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof CompanySettings>;

const mockCompanyData = {
  companyName: 'Acme Corporation AB',
  street: 'Storgatan 123',
  zip: '11122',
  city: 'Stockholm',
  country: 'Sverige',
  contactName: 'Maria Andersson',
  contactEmail: 'maria.andersson@acme.se',
  contactPhone: '+46 8 555 123 45',
  logoUrl:
    'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiByeD0iOCIgZmlsbD0iIzMzNzNkYyIvPgo8cGF0aCBkPSJNMjAgMTJMMjggMjBIMjBWMTJaIiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBkPSJNMjAgMjhMMTIgMjBIMjBWMjhaIiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4=',
};

export const Default: Story = {
  render: () => ({
    components: { CompanySettings },
    template: `<CompanySettings />`,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Default company settings page with loaded company data.',
      },
    },
  },
};

export const WithUnsavedChanges: Story = {
  render: () => ({
    components: { DetailPage },
    setup() {
      const data = ref({
        companyName: 'Acme Corporation AB (Modified)',
        street: 'Nya gatan 456',
        zip: '11133',
        city: 'Göteborg',
        country: 'Sverige',
        contactName: 'Erik Johansson',
        contactEmail: 'erik.johansson@acme.se',
        contactPhone: '+46 31 555 678 90',
        logoUrl: mockCompanyData.logoUrl,
      });

      const originalData = ref({
        ...mockCompanyData,
      });

      const breadcrumbs = [
        { label: 'Inställningar', to: '/settings' },
        { label: 'Företagsinställningar', to: '/settings/company-settings', isCurrentPage: true },
      ];

      const mainFields = [
        { key: 'companyName', label: 'Företagsnamn', type: 'text', value: data.value.companyName },
        { key: 'street', label: 'Adress', type: 'text', value: data.value.street },
        { key: 'zip', label: 'Postnummer', type: 'text', value: data.value.zip },
        { key: 'city', label: 'Ort', type: 'text', value: data.value.city },
        { key: 'country', label: 'Land', type: 'text', value: data.value.country },
        { key: 'contactName', label: 'Kontaktperson', type: 'text', value: data.value.contactName },
        {
          key: 'contactEmail',
          label: 'Kontakt e-post',
          type: 'text',
          value: data.value.contactEmail,
        },
        {
          key: 'contactPhone',
          label: 'Kontakt telefon',
          type: 'text',
          value: data.value.contactPhone,
        },
      ];

      const descriptionSections = [
        {
          title: 'Om vyn',
          paragraphs: [
            'Här konfigurerar du företagsuppgifter som används i hela systemet.',
            'Logotypen visas överst i sidomenyn när den laddas upp.',
          ],
        },
        {
          title: 'Tips',
          paragraphs: ['Använd PNG med transparens för bästa resultat.'],
        },
      ];

      const handleFieldChange = (key: string, value: unknown) => {
        data.value[key] = value;
        console.log(`Field ${key} changed to:`, value);
      };

      const handleSave = () => {
        console.log('Save company settings:', data.value);
      };

      const handleDiscard = () => {
        data.value = { ...originalData.value };
        console.log('Changes discarded');
      };

      const handleBack = () => {
        console.log('Back clicked');
      };

      return {
        data,
        originalData,
        breadcrumbs,
        mainFields,
        descriptionSections,
        handleFieldChange,
        handleSave,
        handleDiscard,
        handleBack,
      };
    },
    template: `
      <DetailPage
        title="Företagsinställningar"
        :breadcrumbs="breadcrumbs"
        :data="data"
        :main-fields="mainFields"
        :description-sections="descriptionSections"
        :show-stats="false"
        :has-unsaved-changes="true"
        :original-data="originalData"
        @field-change="handleFieldChange"
        @save="handleSave"
        @discard-changes="handleDiscard"
        @back="handleBack"
      >
        <template #main-content="{ data: d }">
          <div class="bg-background rounded-lg border p-4">
            <h3 class="text-sm font-semibold flex items-center text-foreground/80 mb-2 gap-2">
              Logotyp
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="flex items-center">
                <img :src="d.logoUrl" alt="Logotyp" class="h-10 object-contain" />
              </div>
              <div class="space-y-1">
                <div class="flex items-center gap-2">
                  <button
                    class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-xs font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-8 px-3"
                    @click="() => console.log('Upload logo clicked')"
                  >
                    <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                    Välj fil
                  </button>
                  <span class="text-xs text-foreground/70">company-logo.png</span>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-background rounded-lg border p-4 mt-4">
            <h3 class="text-sm font-semibold flex items-center text-foreground/80 mb-2 gap-2">
              Grundläggande information
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2 gap-x-4">
              <div v-for="field in mainFields" :key="field.key" class="space-y-1">
                <label class="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">{{ field.label }}</label>
                <input
                  :value="d[field.key]"
                  class="flex h-8 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  @input="(e) => handleFieldChange(field.key, (e.target as HTMLInputElement).value)"
                />
              </div>
            </div>
          </div>
        </template>
      </DetailPage>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Shows the company settings page with unsaved changes and custom template sections.',
      },
    },
  },
};

export const WithNewLogo: Story = {
  render: () => ({
    components: { CompanySettings },
    template: `<CompanySettings />`,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates the company settings page after a new logo has been uploaded.',
      },
    },
  },
};

export const MinimalCompanyInfo: Story = {
  render: () => ({
    components: { DetailPage },
    setup() {
      const data = ref({
        companyName: 'Startup AB',
        street: '',
        zip: '',
        city: 'Stockholm',
        country: 'Sverige',
        contactName: '',
        contactEmail: 'info@startup.se',
        contactPhone: '',
        logoUrl:
          'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSI+CjxyZWN0IHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcng9IjgiIGZpbGw9IiNmM2Y0ZjYiLz4KPHRleHQgeD0iMjAiIHk9IjI1IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTYiIGZpbGw9IiM2YjcyODAiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlM8L3RleHQ+Cjwvc3ZnPg==',
      });

      const originalData = ref({ ...data.value });

      const breadcrumbs = [
        { label: 'Inställningar', to: '/settings' },
        { label: 'Företagsinställningar', to: '/settings/company-settings', isCurrentPage: true },
      ];

      const mainFields = [
        { key: 'companyName', label: 'Företagsnamn', type: 'text', value: data.value.companyName },
        { key: 'street', label: 'Adress', type: 'text', value: data.value.street },
        { key: 'zip', label: 'Postnummer', type: 'text', value: data.value.zip },
        { key: 'city', label: 'Ort', type: 'text', value: data.value.city },
        { key: 'country', label: 'Land', type: 'text', value: data.value.country },
        { key: 'contactName', label: 'Kontaktperson', type: 'text', value: data.value.contactName },
        {
          key: 'contactEmail',
          label: 'Kontakt e-post',
          type: 'text',
          value: data.value.contactEmail,
        },
        {
          key: 'contactPhone',
          label: 'Kontakt telefon',
          type: 'text',
          value: data.value.contactPhone,
        },
      ];

      const descriptionSections = [
        {
          title: 'Om vyn',
          paragraphs: [
            'Här konfigurerar du företagsuppgifter som används i hela systemet.',
            'Logotypen visas överst i sidomenyn när den laddas upp.',
          ],
        },
        {
          title: 'Tips',
          paragraphs: ['Använd PNG med transparens för bästa resultat.'],
        },
      ];

      return {
        data,
        originalData,
        breadcrumbs,
        mainFields,
        descriptionSections,
      };
    },
    template: `
      <DetailPage
        title="Företagsinställningar"
        :breadcrumbs="breadcrumbs"
        :data="data"
        :main-fields="mainFields"
        :description-sections="descriptionSections"
        :show-stats="false"
        :has-unsaved-changes="false"
        :original-data="originalData"
      />
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Shows a company settings page with minimal information filled in, typical for a new startup.',
      },
    },
  },
};

export const ReadOnlyMode: Story = {
  render: () => ({
    components: { DetailPage },
    setup() {
      const data = ref({
        ...mockCompanyData,
      });

      const breadcrumbs = [
        { label: 'Inställningar', to: '/settings' },
        { label: 'Företagsinställningar', to: '/settings/company-settings', isCurrentPage: true },
      ];

      const mainFields = [
        {
          key: 'companyName',
          label: 'Företagsnamn',
          type: 'text',
          value: data.value.companyName,
          readonly: true,
        },
        { key: 'street', label: 'Adress', type: 'text', value: data.value.street, readonly: true },
        { key: 'zip', label: 'Postnummer', type: 'text', value: data.value.zip, readonly: true },
        { key: 'city', label: 'Ort', type: 'text', value: data.value.city, readonly: true },
        { key: 'country', label: 'Land', type: 'text', value: data.value.country, readonly: true },
        {
          key: 'contactName',
          label: 'Kontaktperson',
          type: 'text',
          value: data.value.contactName,
          readonly: true,
        },
        {
          key: 'contactEmail',
          label: 'Kontakt e-post',
          type: 'text',
          value: data.value.contactEmail,
          readonly: true,
        },
        {
          key: 'contactPhone',
          label: 'Kontakt telefon',
          type: 'text',
          value: data.value.contactPhone,
          readonly: true,
        },
      ];

      const descriptionSections = [
        {
          title: 'Om vyn',
          paragraphs: [
            'Här visas företagsuppgifter som används i hela systemet.',
            'Kontakta administratören för att ändra dessa uppgifter.',
          ],
        },
      ];

      return {
        data,
        breadcrumbs,
        mainFields,
        descriptionSections,
      };
    },
    template: `
      <DetailPage
        title="Företagsinställningar"
        :breadcrumbs="breadcrumbs"
        :data="data"
        :main-fields="mainFields"
        :description-sections="descriptionSections"
        :show-stats="false"
        :has-unsaved-changes="false"
        readonly
      />
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Shows the company settings in read-only mode for users without edit permissions.',
      },
    },
  },
};

export const MobileView: Story = {
  render: () => ({
    components: { CompanySettings },
    template: `<CompanySettings />`,
  }),
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
    docs: {
      description: {
        story: 'Shows how the company settings page adapts to mobile screen sizes.',
      },
    },
  },
};
