import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';
import PermissionGroupDetail from '@/pages/PermissionGroupDetail.vue';
import DetailPage from '@/components/templates/DetailPage.vue';
import DualListSelector from '@/components/common/DualListSelector.vue';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';
import { ArrowLeft, Building2, Copy, FileText, Settings, Shield, Users } from 'lucide-vue-next';
import type { DualListItem } from '@/types/ui';

const meta: Meta<typeof PermissionGroupDetail> = {
  title: 'Pages/PermissionGroupDetail',
  component: PermissionGroupDetail,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Permission group detail page for managing individual permission groups, their permissions, and viewing group statistics. Uses the DetailPage template with custom permission management interface.',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof PermissionGroupDetail>;

// Mock permission group data
const mockAdministratorGroup = {
  id: 1,
  name: 'Administratör',
  administreraInloggningskonton: true,
  hanteraAnvandare: true,
  laddaUppOchRedigera: true,
  visaOchLaddaNer: true,
  lasaPubliceradeNyheter: true,
  publiceranyheter: true,
  administreraKategorier: true,
  redigeraVerksamheter: true,
  skapaVerksamheter: true,
};

const mockDocumentGroup = {
  id: 2,
  name: 'Full tillgång till dokument',
  administreraInloggningskonton: false,
  hanteraAnvandare: false,
  laddaUppOchRedigera: true,
  visaOchLaddaNer: true,
  lasaPubliceradeNyheter: true,
  publiceranyheter: false,
  administreraKategorier: false,
  redigeraVerksamheter: false,
  skapaVerksamheter: false,
};

const mockReadOnlyGroup = {
  id: 3,
  name: 'Tillgång till dokument',
  administreraInloggningskonton: false,
  hanteraAnvandare: false,
  laddaUppOchRedigera: false,
  visaOchLaddaNer: true,
  lasaPubliceradeNyheter: true,
  publiceranyheter: false,
  administreraKategorier: false,
  redigeraVerksamheter: false,
  skapaVerksamheter: false,
};

// All permission definitions for the dual list selector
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

const categoryIcons = {
  Användarhantering: Users,
  Dokumenthantering: FileText,
  Nyhetshantering: FileText,
  Systemadministration: Settings,
  Verksamhetshantering: Building2,
};

export const Default: Story = {
  render: () => ({
    components: { PermissionGroupDetail },
    setup() {
      // Mock the route params and API call
      return {};
    },
    template: `<PermissionGroupDetail />`,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Default permission group detail page. In actual usage, this loads data based on route parameters.',
      },
    },
  },
};

export const AdministratorGroup: Story = {
  render: () => ({
    components: { DetailPage, DualListSelector, Card, CardContent, CardHeader, CardTitle },
    setup() {
      const data = ref(mockAdministratorGroup);

      const breadcrumbs = [
        { label: 'Inställningar', to: '/settings' },
        { label: 'Användare', to: '/settings/users' },
        { label: 'Behörighetsgrupper', to: '/settings/permission-groups' },
        { label: 'Gruppdetaljer', to: '/settings/permission-groups/1', isCurrentPage: true },
      ];

      const sidebarFields = [
        { key: 'id', label: 'Grupp-ID', type: 'text', value: '1', readonly: true },
        { key: 'name', label: 'Gruppnamn', type: 'text', value: 'Administratör', readonly: true },
        { key: 'type', label: 'Typ', type: 'text', value: 'Systemgrupp', readonly: true },
      ];

      const stats = [
        { label: 'Behörigheter', value: '9/9' },
        { label: 'Aktiva användare', value: '1' },
        { label: 'Systemgrupp', value: 'Ja' },
      ];

      const descriptionSections = [
        {
          title: 'Om behörighetsgruppen',
          paragraphs: [
            'Administratör är en systemgrupp med 9 av 9 möjliga behörigheter.',
            'Behörigheter organiseras i kategorier för enklare hantering och översikt.',
          ],
        },
        {
          title: 'Information',
          paragraphs: ['Systemgrupper kan inte redigeras eller tas bort.'],
        },
      ];

      // Get selected permissions for administrator group
      const selectedPermissions = ref<DualListItem[]>(
        allPermissionDefinitions.map(permission => ({
          id: permission.key,
          label: permission.label,
          description: permission.description,
          category: permission.category,
        }))
      );

      const allAvailablePermissions = allPermissionDefinitions.map(permission => ({
        id: permission.key,
        label: permission.label,
        description: permission.description,
        category: permission.category,
      }));

      const handleBack = () => console.log('Back clicked');
      const handleDuplicate = () => console.log('Duplicate clicked');

      return {
        data,
        breadcrumbs,
        sidebarFields,
        stats,
        descriptionSections,
        selectedPermissions,
        allAvailablePermissions,
        categoryIcons,
        Shield,
        Copy,
        ArrowLeft,
        handleBack,
        handleDuplicate,
      };
    },
    template: `
      <DetailPage
        title="Administratör"
        :breadcrumbs="breadcrumbs"
        :data="data"
        :sidebar-fields="sidebarFields"
        :description-sections="descriptionSections"
        :show-stats="true"
        :stats="stats"
        :readonly="true"
        :has-unsaved-changes="false"
        @back="handleBack"
      >
        <template #action-buttons>
          <button
            class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 gap-2"
            @click="handleBack"
          >
            <ArrowLeft class="h-4 w-4" />
            Tillbaka
          </button>

          <button
            class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 gap-2"
            @click="handleDuplicate"
          >
            <Copy class="h-4 w-4" />
            Duplicera grupp
          </button>
        </template>

        <template #main-content>
          <Card class="bg-white rounded-lg border">
            <CardHeader class="pb-4">
              <CardTitle class="text-lg font-semibold flex items-center gap-2">
                <Shield class="h-5 w-5 text-blue-600" />
                Behörigheter för gruppen
              </CardTitle>
              <p class="text-sm text-gray-600">
                Systemgruppen Administratör har alla tillgängliga behörigheter och kan inte redigeras.
              </p>
            </CardHeader>

            <CardContent class="pt-0">
              <DualListSelector
                :available-items="allAvailablePermissions"
                :selected-items="selectedPermissions"
                available-title="Inaktiva behörigheter"
                selected-title="Aktiva behörigheter"
                :category-icons="categoryIcons"
                :readonly="true"
              />
            </CardContent>
          </Card>
        </template>
      </DetailPage>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Shows the Administrator system group with all permissions granted and read-only mode enabled.',
      },
    },
  },
};

export const CustomGroupWithPartialPermissions: Story = {
  render: () => ({
    components: { DetailPage, DualListSelector, Card, CardContent, CardHeader, CardTitle },
    setup() {
      const data = ref(mockDocumentGroup);

      const breadcrumbs = [
        { label: 'Inställningar', to: '/settings' },
        { label: 'Användare', to: '/settings/users' },
        { label: 'Behörighetsgrupper', to: '/settings/permission-groups' },
        { label: 'Gruppdetaljer', to: '/settings/permission-groups/2', isCurrentPage: true },
      ];

      const sidebarFields = [
        { key: 'id', label: 'Grupp-ID', type: 'text', value: '2', readonly: true },
        {
          key: 'name',
          label: 'Gruppnamn',
          type: 'text',
          value: 'Full tillgång till dokument',
          readonly: true,
        },
        { key: 'type', label: 'Typ', type: 'text', value: 'Anpassad grupp', readonly: true },
      ];

      const stats = [
        { label: 'Behörigheter', value: '3/9' },
        { label: 'Aktiva användare', value: '2' },
        { label: 'Systemgrupp', value: 'Nej' },
      ];

      const descriptionSections = [
        {
          title: 'Om behörighetsgruppen',
          paragraphs: [
            'Full tillgång till dokument är en anpassad grupp med 3 av 9 möjliga behörigheter.',
            'Behörigheter organiseras i kategorier för enklare hantering och översikt.',
          ],
        },
        {
          title: 'Information',
          paragraphs: ['Anpassade grupper kan dupliceras för att skapa nya behörighetsgrupper.'],
        },
      ];

      // Get selected permissions for document group
      const selectedPermissions = ref<DualListItem[]>([
        {
          id: 'laddaUppOchRedigera',
          label: 'Ladda upp och redigera',
          description: 'Ladda upp och redigera dokument',
          category: 'Dokumenthantering',
        },
        {
          id: 'visaOchLaddaNer',
          label: 'Visa och ladda ner',
          description: 'Visa och ladda ner dokument',
          category: 'Dokumenthantering',
        },
        {
          id: 'lasaPubliceradeNyheter',
          label: 'Läsa publicerade nyheter',
          description: 'Läsa och visa publicerade nyheter',
          category: 'Nyhetshantering',
        },
      ]);

      const allAvailablePermissions = allPermissionDefinitions.map(permission => ({
        id: permission.key,
        label: permission.label,
        description: permission.description,
        category: permission.category,
      }));

      const handleBack = () => console.log('Back clicked');
      const handleSave = () => console.log('Save clicked');
      const handleDiscard = () => console.log('Discard clicked');
      const handleDuplicate = () => console.log('Duplicate clicked');
      const handlePermissionChange = (newPermissions: DualListItem[]) => {
        selectedPermissions.value = newPermissions;
        console.log('Permissions changed:', newPermissions);
      };

      return {
        data,
        breadcrumbs,
        sidebarFields,
        stats,
        descriptionSections,
        selectedPermissions,
        allAvailablePermissions,
        categoryIcons,
        Shield,
        Copy,
        ArrowLeft,
        handleBack,
        handleSave,
        handleDiscard,
        handleDuplicate,
        handlePermissionChange,
      };
    },
    template: `
      <DetailPage
        title="Full tillgång till dokument"
        :breadcrumbs="breadcrumbs"
        :data="data"
        :sidebar-fields="sidebarFields"
        :description-sections="descriptionSections"
        :show-stats="true"
        :stats="stats"
        :readonly="false"
        :has-unsaved-changes="false"
        @back="handleBack"
        @save="handleSave"
        @discard-changes="handleDiscard"
      >
        <template #action-buttons>
          <button
            class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 gap-2"
            @click="handleBack"
          >
            <ArrowLeft class="h-4 w-4" />
            Tillbaka
          </button>

          <button
            class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 gap-2"
            @click="handleDuplicate"
          >
            <Copy class="h-4 w-4" />
            Duplicera grupp
          </button>
        </template>

        <template #main-content>
          <Card class="bg-white rounded-lg border">
            <CardHeader class="pb-4">
              <CardTitle class="text-lg font-semibold flex items-center gap-2">
                <Shield class="h-5 w-5 text-blue-600" />
                Behörigheter för gruppen
              </CardTitle>
              <p class="text-sm text-gray-600">
                Dra behörigheter mellan listorna för att hantera gruppens åtkomst. Inaktiva behörigheter till vänster, aktiva till höger.
              </p>
            </CardHeader>

            <CardContent class="pt-0">
              <DualListSelector
                :available-items="allAvailablePermissions"
                :selected-items="selectedPermissions"
                available-title="Inaktiva behörigheter"
                selected-title="Aktiva behörigheter"
                :category-icons="categoryIcons"
                :readonly="false"
                @update:selected-items="handlePermissionChange"
              />
            </CardContent>
          </Card>
        </template>
      </DetailPage>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Shows a custom permission group with partial permissions that can be edited by dragging items between lists.',
      },
    },
  },
};

export const WithUnsavedChanges: Story = {
  render: () => ({
    components: { DetailPage, DualListSelector, Card, CardContent, CardHeader, CardTitle },
    setup() {
      const data = ref(mockReadOnlyGroup);
      const hasUnsavedChanges = ref(true);

      const breadcrumbs = [
        { label: 'Inställningar', to: '/settings' },
        { label: 'Användare', to: '/settings/users' },
        { label: 'Behörighetsgrupper', to: '/settings/permission-groups' },
        { label: 'Gruppdetaljer', to: '/settings/permission-groups/3', isCurrentPage: true },
      ];

      const sidebarFields = [
        { key: 'id', label: 'Grupp-ID', type: 'text', value: '3', readonly: true },
        {
          key: 'name',
          label: 'Gruppnamn',
          type: 'text',
          value: 'Tillgång till dokument',
          readonly: true,
        },
        { key: 'type', label: 'Typ', type: 'text', value: 'Anpassad grupp', readonly: true },
      ];

      const stats = [
        { label: 'Behörigheter', value: '3/9' },
        { label: 'Aktiva användare', value: '2' },
        { label: 'Systemgrupp', value: 'Nej' },
      ];

      const descriptionSections = [
        {
          title: 'Om behörighetsgruppen',
          paragraphs: [
            'Tillgång till dokument är en anpassad grupp med 3 av 9 möjliga behörigheter.',
            'Behörigheter organiseras i kategorier för enklare hantering och översikt.',
          ],
        },
        {
          title: 'Information',
          paragraphs: ['Anpassade grupper kan dupliceras för att skapa nya behörighetsgrupper.'],
        },
      ];

      // Modified permissions to show unsaved changes
      const selectedPermissions = ref<DualListItem[]>([
        {
          id: 'visaOchLaddaNer',
          label: 'Visa och ladda ner',
          description: 'Visa och ladda ner dokument',
          category: 'Dokumenthantering',
        },
        {
          id: 'lasaPubliceradeNyheter',
          label: 'Läsa publicerade nyheter',
          description: 'Läsa och visa publicerade nyheter',
          category: 'Nyhetshantering',
        },
        {
          id: 'laddaUppOchRedigera',
          label: 'Ladda upp och redigera',
          description: 'Ladda upp och redigera dokument',
          category: 'Dokumenthantering',
        },
        {
          id: 'hanteraAnvandare',
          label: 'Hantera användare',
          description: 'Hantera användaruppgifter och inställningar',
          category: 'Användarhantering',
        },
      ]);

      const allAvailablePermissions = allPermissionDefinitions.map(permission => ({
        id: permission.key,
        label: permission.label,
        description: permission.description,
        category: permission.category,
      }));

      const handleBack = () => console.log('Back clicked');
      const handleSave = () => {
        hasUnsavedChanges.value = false;
        console.log('Changes saved');
      };
      const handleDiscard = () => {
        hasUnsavedChanges.value = false;
        console.log('Changes discarded');
      };

      return {
        data,
        breadcrumbs,
        sidebarFields,
        stats,
        descriptionSections,
        selectedPermissions,
        allAvailablePermissions,
        categoryIcons,
        hasUnsavedChanges,
        Shield,
        ArrowLeft,
        handleBack,
        handleSave,
        handleDiscard,
      };
    },
    template: `
      <DetailPage
        title="Tillgång till dokument"
        :breadcrumbs="breadcrumbs"
        :data="data"
        :sidebar-fields="sidebarFields"
        :description-sections="descriptionSections"
        :show-stats="true"
        :stats="stats"
        :readonly="false"
        :has-unsaved-changes="hasUnsavedChanges"
        @back="handleBack"
        @save="handleSave"
        @discard-changes="handleDiscard"
      >
        <template #action-buttons>
          <button
            class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 gap-2"
            @click="handleBack"
          >
            <ArrowLeft class="h-4 w-4" />
            Tillbaka
          </button>

          <button
            v-if="hasUnsavedChanges"
            class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2"
            @click="handleDiscard"
          >
            Ångra ändringar
          </button>

          <button
            v-if="hasUnsavedChanges"
            class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
            @click="handleSave"
          >
            Spara ändringar
          </button>
        </template>

        <template #main-content>
          <Card class="bg-white rounded-lg border">
            <CardHeader class="pb-4">
              <CardTitle class="text-lg font-semibold flex items-center gap-2">
                <Shield class="h-5 w-5 text-blue-600" />
                Behörigheter för gruppen
              </CardTitle>
              <p class="text-sm text-gray-600">
                Dra behörigheter mellan listorna för att hantera gruppens åtkomst. Inaktiva behörigheter till vänster, aktiva till höger.
              </p>
            </CardHeader>

            <CardContent class="pt-0">
              <DualListSelector
                :available-items="allAvailablePermissions"
                :selected-items="selectedPermissions"
                available-title="Inaktiva behörigheter"
                selected-title="Aktiva behörigheter"
                :category-icons="categoryIcons"
                :readonly="false"
              />
            </CardContent>
          </Card>
        </template>
      </DetailPage>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Shows the permission group detail page with unsaved changes, displaying save and discard action buttons.',
      },
    },
  },
};

export const LoadingState: Story = {
  render: () => ({
    template: `
      <div class="w-full">
        <div class="flex items-center justify-center py-12">
          <div class="text-center">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4" />
            <p class="text-muted-foreground">Laddar behörighetsgrupp...</p>
          </div>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Loading state shown while fetching permission group data from the API.',
      },
    },
  },
};

export const ErrorState: Story = {
  render: () => ({
    setup() {
      const handleRetry = () => console.log('Retry clicked');
      return { handleRetry };
    },
    template: `
      <div class="w-full">
        <div class="flex items-center justify-center py-12">
          <div class="text-center">
            <p class="text-destructive mb-2">Ett fel uppstod vid laddning av behörighetsgruppen</p>
            <button
              class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2"
              @click="handleRetry"
            >
              Försök igen
            </button>
          </div>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Error state displayed when the API call to fetch permission group data fails.',
      },
    },
  },
};

export const NotFoundState: Story = {
  render: () => ({
    setup() {
      const handleBack = () => console.log('Back to permission groups clicked');
      return { handleBack };
    },
    template: `
      <div class="w-full">
        <div class="flex items-center justify-center h-64">
          <div class="text-center">
            <h3 class="text-lg font-semibold text-muted-foreground">Behörighetsgrupp hittades inte</h3>
            <p class="text-sm text-muted-foreground mt-2">
              Den begärda behörighetsgruppen kunde inte hittas.
            </p>
            <button
              class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 mt-4"
              @click="handleBack"
            >
              Tillbaka till behörighetsgrupper
            </button>
          </div>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'State shown when the requested permission group ID does not exist.',
      },
    },
  },
};

export const MobileView: Story = {
  render: () => ({
    components: { DetailPage, DualListSelector, Card, CardContent, CardHeader, CardTitle },
    setup() {
      const data = ref(mockDocumentGroup);

      const breadcrumbs = [
        { label: 'Inställningar', to: '/settings' },
        { label: 'Användare', to: '/settings/users' },
        { label: 'Behörighetsgrupper', to: '/settings/permission-groups' },
        { label: 'Gruppdetaljer', to: '/settings/permission-groups/2', isCurrentPage: true },
      ];

      const sidebarFields = [
        { key: 'id', label: 'Grupp-ID', type: 'text', value: '2', readonly: true },
        {
          key: 'name',
          label: 'Gruppnamn',
          type: 'text',
          value: 'Full tillgång till dokument',
          readonly: true,
        },
        { key: 'type', label: 'Typ', type: 'text', value: 'Anpassad grupp', readonly: true },
      ];

      const stats = [
        { label: 'Behörigheter', value: '3/9' },
        { label: 'Aktiva användare', value: '2' },
        { label: 'Systemgrupp', value: 'Nej' },
      ];

      const descriptionSections = [
        {
          title: 'Om behörighetsgruppen',
          paragraphs: [
            'Full tillgång till dokument är en anpassad grupp med 3 av 9 möjliga behörigheter.',
            'Behörigheter organiseras i kategorier för enklare hantering och översikt.',
          ],
        },
        {
          title: 'Information',
          paragraphs: ['Anpassade grupper kan dupliceras för att skapa nya behörighetsgrupper.'],
        },
      ];

      const selectedPermissions = ref<DualListItem[]>([
        {
          id: 'laddaUppOchRedigera',
          label: 'Ladda upp och redigera',
          description: 'Ladda upp och redigera dokument',
          category: 'Dokumenthantering',
        },
        {
          id: 'visaOchLaddaNer',
          label: 'Visa och ladda ner',
          description: 'Visa och ladda ner dokument',
          category: 'Dokumenthantering',
        },
        {
          id: 'lasaPubliceradeNyheter',
          label: 'Läsa publicerade nyheter',
          description: 'Läsa och visa publicerade nyheter',
          category: 'Nyhetshantering',
        },
      ]);

      const allAvailablePermissions = allPermissionDefinitions.map(permission => ({
        id: permission.key,
        label: permission.label,
        description: permission.description,
        category: permission.category,
      }));

      return {
        data,
        breadcrumbs,
        sidebarFields,
        stats,
        descriptionSections,
        selectedPermissions,
        allAvailablePermissions,
        categoryIcons,
        Shield,
        Copy,
        ArrowLeft,
      };
    },
    template: `
      <DetailPage
        title="Full tillgång till dokument"
        :breadcrumbs="breadcrumbs"
        :data="data"
        :sidebar-fields="sidebarFields"
        :description-sections="descriptionSections"
        :show-stats="true"
        :stats="stats"
        :readonly="false"
        :has-unsaved-changes="false"
      >
        <template #main-content>
          <Card class="bg-white rounded-lg border">
            <CardHeader class="pb-4">
              <CardTitle class="text-lg font-semibold flex items-center gap-2">
                <Shield class="h-5 w-5 text-blue-600" />
                Behörigheter för gruppen
              </CardTitle>
              <p class="text-sm text-gray-600">
                Dra behörigheter mellan listorna för att hantera gruppens åtkomst.
              </p>
            </CardHeader>

            <CardContent class="pt-0">
              <DualListSelector
                :available-items="allAvailablePermissions"
                :selected-items="selectedPermissions"
                available-title="Inaktiva behörigheter"
                selected-title="Aktiva behörigheter"
                :category-icons="categoryIcons"
                :readonly="false"
              />
            </CardContent>
          </Card>
        </template>
      </DetailPage>
    `,
  }),
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
    docs: {
      description: {
        story:
          'Shows how the permission group detail page adapts to mobile screen sizes with responsive design.',
      },
    },
  },
};
