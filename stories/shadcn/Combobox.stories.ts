import type { Meta, StoryObj } from '@storybook/vue3';
import { ref, computed } from 'vue';
import { Check, ChevronsUpDown } from 'lucide-vue-next';
import Combobox from '@/ui/combobox/Combobox.vue';
import ComboboxInput from '@/ui/combobox/ComboboxInput.vue';
import ComboboxTrigger from '@/ui/combobox/ComboboxTrigger.vue';
import ComboboxList from '@/ui/combobox/ComboboxList.vue';
import ComboboxItem from '@/ui/combobox/ComboboxItem.vue';
import ComboboxItemIndicator from '@/ui/combobox/ComboboxItemIndicator.vue';
import ComboboxEmpty from '@/ui/combobox/ComboboxEmpty.vue';
import Button from '@/ui/button/Button.vue';
import Label from '@/ui/label/Label.vue';
import { cn } from '@/utils/libraryHelper';

const meta: Meta<typeof Combobox> = {
  title: 'Shadcn/Combobox',
  component: Combobox,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A styled combobox component that combines a text input with a selectable dropdown list.',
      },
    },
  },
  argTypes: {
    modelValue: {
      control: 'text',
      description: 'The selected value',
    },
    open: {
      control: 'boolean',
      description: 'Whether the combobox is open',
    },
    multiple: {
      control: 'boolean',
      description: 'Whether multiple selection is allowed',
    },
  },
  args: {
    modelValue: '',
    open: false,
    multiple: false,
  },
};

export default meta;
type Story = StoryObj<typeof Combobox>;

export const Default: Story = {
  render: args => ({
    components: {
      Combobox,
      ComboboxInput,
      ComboboxTrigger,
      ComboboxList,
      ComboboxItem,
      ComboboxItemIndicator,
      ComboboxEmpty,
      Button,
      Check,
      ChevronsUpDown,
    },
    setup() {
      const frameworks = [
        { value: 'next.js', label: 'Next.js' },
        { value: 'sveltekit', label: 'SvelteKit' },
        { value: 'nuxt.js', label: 'Nuxt.js' },
        { value: 'remix', label: 'Remix' },
        { value: 'astro', label: 'Astro' },
        { value: 'vue', label: 'Vue.js' },
        { value: 'react', label: 'React' },
      ];

      const searchTerm = ref('');
      const selectedValue = ref(args.modelValue);
      const isOpen = ref(args.open);

      const filteredFrameworks = computed(() => {
        if (!searchTerm.value) return frameworks;
        return frameworks.filter(framework =>
          framework.label.toLowerCase().includes(searchTerm.value.toLowerCase())
        );
      });

      const selectedLabel = computed(() => {
        const selected = frameworks.find(f => f.value === selectedValue.value);
        return selected ? selected.label : 'Select framework...';
      });

      return {
        args,
        frameworks,
        searchTerm,
        selectedValue,
        isOpen,
        filteredFrameworks,
        selectedLabel,
        Check,
        ChevronsUpDown,
        cn,
      };
    },
    template: `
      <div class="w-64">
        <Combobox v-bind="args" v-model="selectedValue" v-model:open="isOpen" v-model:searchTerm="searchTerm">
          <div class="relative">
            <ComboboxInput 
              :class="cn(
                'flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
                isOpen && 'rounded-b-none'
              )"
              :placeholder="selectedLabel"
              :displayValue="() => selectedLabel"
            />
            <ComboboxTrigger as-child>
              <Button 
                variant="ghost" 
                size="sm"
                class="absolute right-0 top-0 h-full px-3"
              >
                <ChevronsUpDown class="h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </ComboboxTrigger>
          </div>
          
          <div class="relative">
            <ComboboxList class="absolute top-0 z-50 w-full rounded-md border bg-popover p-1 shadow-md">
              <ComboboxEmpty class="py-6 text-center text-sm">No framework found.</ComboboxEmpty>
              <ComboboxItem
                v-for="framework in filteredFrameworks"
                :key="framework.value"
                :value="framework.value"
                class="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-accent hover:text-accent-foreground data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground"
              >
                <ComboboxItemIndicator class="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
                  <Check class="h-4 w-4" />
                </ComboboxItemIndicator>
                <span class="pl-6">{{ framework.label }}</span>
              </ComboboxItem>
            </ComboboxList>
          </div>
        </Combobox>
      </div>
    `,
  }),
};

export const WithLabel: Story = {
  render: args => ({
    components: {
      Combobox,
      ComboboxInput,
      ComboboxTrigger,
      ComboboxList,
      ComboboxItem,
      ComboboxItemIndicator,
      ComboboxEmpty,
      Button,
      Label,
      Check,
      ChevronsUpDown,
    },
    setup() {
      const languages = [
        { value: 'javascript', label: 'JavaScript' },
        { value: 'typescript', label: 'TypeScript' },
        { value: 'python', label: 'Python' },
        { value: 'java', label: 'Java' },
        { value: 'csharp', label: 'C#' },
        { value: 'go', label: 'Go' },
        { value: 'rust', label: 'Rust' },
      ];

      const searchTerm = ref('');
      const selectedValue = ref(args.modelValue);
      const isOpen = ref(args.open);

      const filteredLanguages = computed(() => {
        if (!searchTerm.value) return languages;
        return languages.filter(lang =>
          lang.label.toLowerCase().includes(searchTerm.value.toLowerCase())
        );
      });

      const selectedLabel = computed(() => {
        const selected = languages.find(l => l.value === selectedValue.value);
        return selected ? selected.label : 'Select language...';
      });

      return {
        args,
        languages,
        searchTerm,
        selectedValue,
        isOpen,
        filteredLanguages,
        selectedLabel,
        Check,
        ChevronsUpDown,
        cn,
      };
    },
    template: `
      <div class="space-y-2 w-64">
        <Label for="language-combobox">Programming Language</Label>
        <Combobox v-bind="args" v-model="selectedValue" v-model:open="isOpen" v-model:searchTerm="searchTerm">
          <div class="relative">
            <ComboboxInput 
              id="language-combobox"
              :class="cn(
                'flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
                isOpen && 'rounded-b-none'
              )"
              :placeholder="selectedLabel"
              :displayValue="() => selectedLabel"
            />
            <ComboboxTrigger as-child>
              <Button 
                variant="ghost" 
                size="sm"
                class="absolute right-0 top-0 h-full px-3"
              >
                <ChevronsUpDown class="h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </ComboboxTrigger>
          </div>
          
          <div class="relative">
            <ComboboxList class="absolute top-0 z-50 w-full rounded-md border bg-popover p-1 shadow-md">
              <ComboboxEmpty class="py-6 text-center text-sm">No language found.</ComboboxEmpty>
              <ComboboxItem
                v-for="language in filteredLanguages"
                :key="language.value"
                :value="language.value"
                class="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-accent hover:text-accent-foreground data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground"
              >
                <ComboboxItemIndicator class="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
                  <Check class="h-4 w-4" />
                </ComboboxItemIndicator>
                <span class="pl-6">{{ language.label }}</span>
              </ComboboxItem>
            </ComboboxList>
          </div>
        </Combobox>
      </div>
    `,
  }),
};

export const LargeDataset: Story = {
  render: args => ({
    components: {
      Combobox,
      ComboboxInput,
      ComboboxTrigger,
      ComboboxList,
      ComboboxItem,
      ComboboxItemIndicator,
      ComboboxEmpty,
      Button,
      Label,
      Check,
      ChevronsUpDown,
    },
    setup() {
      const countries = [
        'Afghanistan',
        'Albania',
        'Algeria',
        'Argentina',
        'Australia',
        'Austria',
        'Bangladesh',
        'Belgium',
        'Brazil',
        'Bulgaria',
        'Cambodia',
        'Canada',
        'Chile',
        'China',
        'Colombia',
        'Croatia',
        'Czech Republic',
        'Denmark',
        'Egypt',
        'Estonia',
        'Finland',
        'France',
        'Germany',
        'Ghana',
        'Greece',
        'Hungary',
        'Iceland',
        'India',
        'Indonesia',
        'Iran',
        'Iraq',
        'Ireland',
        'Israel',
        'Italy',
        'Japan',
        'Jordan',
        'Kenya',
        'South Korea',
        'Latvia',
        'Lebanon',
        'Lithuania',
        'Malaysia',
        'Mexico',
        'Morocco',
        'Netherlands',
        'New Zealand',
        'Nigeria',
        'Norway',
        'Pakistan',
        'Philippines',
        'Poland',
        'Portugal',
        'Romania',
        'Russia',
        'Saudi Arabia',
        'Singapore',
        'Slovakia',
        'Slovenia',
        'South Africa',
        'Spain',
        'Sweden',
        'Switzerland',
        'Thailand',
        'Turkey',
        'Ukraine',
        'United Arab Emirates',
        'United Kingdom',
        'United States',
        'Uruguay',
        'Venezuela',
        'Vietnam',
        'Zimbabwe',
      ].map(country => ({ value: country.toLowerCase().replace(/\\s+/g, '-'), label: country }));

      const searchTerm = ref('');
      const selectedValue = ref(args.modelValue);
      const isOpen = ref(args.open);

      const filteredCountries = computed(() => {
        if (!searchTerm.value) return countries.slice(0, 10); // Show only first 10 initially
        return countries.filter(country =>
          country.label.toLowerCase().includes(searchTerm.value.toLowerCase())
        );
      });

      const selectedLabel = computed(() => {
        const selected = countries.find(c => c.value === selectedValue.value);
        return selected ? selected.label : 'Select country...';
      });

      return {
        args,
        countries,
        searchTerm,
        selectedValue,
        isOpen,
        filteredCountries,
        selectedLabel,
        Check,
        ChevronsUpDown,
        cn,
      };
    },
    template: `
      <div class="space-y-2 w-64">
        <Label for="country-combobox">Country</Label>
        <Combobox v-bind="args" v-model="selectedValue" v-model:open="isOpen" v-model:searchTerm="searchTerm">
          <div class="relative">
            <ComboboxInput 
              id="country-combobox"
              :class="cn(
                'flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
                isOpen && 'rounded-b-none'
              )"
              :placeholder="selectedLabel"
              :displayValue="() => selectedLabel"
            />
            <ComboboxTrigger as-child>
              <Button 
                variant="ghost" 
                size="sm"
                class="absolute right-0 top-0 h-full px-3"
              >
                <ChevronsUpDown class="h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </ComboboxTrigger>
          </div>
          
          <div class="relative">
            <ComboboxList class="absolute top-0 z-50 w-full max-h-60 overflow-auto rounded-md border bg-popover p-1 shadow-md">
              <ComboboxEmpty class="py-6 text-center text-sm">No country found.</ComboboxEmpty>
              <ComboboxItem
                v-for="country in filteredCountries"
                :key="country.value"
                :value="country.value"
                class="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-accent hover:text-accent-foreground data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground"
              >
                <ComboboxItemIndicator class="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
                  <Check class="h-4 w-4" />
                </ComboboxItemIndicator>
                <span class="pl-6">{{ country.label }}</span>
              </ComboboxItem>
            </ComboboxList>
          </div>
        </Combobox>
        <p class="text-xs text-muted-foreground">
          Type to search through {{ countries.length }} countries
        </p>
      </div>
    `,
  }),
};

export const MultipleSelection: Story = {
  render: args => ({
    components: {
      Combobox,
      ComboboxInput,
      ComboboxTrigger,
      ComboboxList,
      ComboboxItem,
      ComboboxItemIndicator,
      ComboboxEmpty,
      Button,
      Label,
      Check,
      ChevronsUpDown,
    },
    setup() {
      const skills = [
        { value: 'html', label: 'HTML' },
        { value: 'css', label: 'CSS' },
        { value: 'javascript', label: 'JavaScript' },
        { value: 'typescript', label: 'TypeScript' },
        { value: 'react', label: 'React' },
        { value: 'vue', label: 'Vue.js' },
        { value: 'node', label: 'Node.js' },
        { value: 'python', label: 'Python' },
        { value: 'sql', label: 'SQL' },
        { value: 'git', label: 'Git' },
      ];

      const searchTerm = ref('');
      const selectedValues = ref(Array.isArray(args.modelValue) ? args.modelValue : []);
      const isOpen = ref(args.open);

      const filteredSkills = computed(() => {
        if (!searchTerm.value) return skills;
        return skills.filter(skill =>
          skill.label.toLowerCase().includes(searchTerm.value.toLowerCase())
        );
      });

      const selectedLabels = computed(() => {
        if (selectedValues.value.length === 0) return 'Select skills...';
        if (selectedValues.value.length === 1) {
          const selected = skills.find(s => s.value === selectedValues.value[0]);
          return selected ? selected.label : 'Select skills...';
        }
        return `${selectedValues.value.length} skills selected`;
      });

      return {
        args,
        skills,
        searchTerm,
        selectedValues,
        isOpen,
        filteredSkills,
        selectedLabels,
        Check,
        ChevronsUpDown,
        cn,
      };
    },
    template: `
      <div class="space-y-2 w-64">
        <Label for="skills-combobox">Skills</Label>
        <Combobox v-bind="args" v-model="selectedValues" v-model:open="isOpen" v-model:searchTerm="searchTerm" multiple>
          <div class="relative">
            <ComboboxInput 
              id="skills-combobox"
              :class="cn(
                'flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
                isOpen && 'rounded-b-none'
              )"
              :placeholder="selectedLabels"
              :displayValue="() => selectedLabels"
            />
            <ComboboxTrigger as-child>
              <Button 
                variant="ghost" 
                size="sm"
                class="absolute right-0 top-0 h-full px-3"
              >
                <ChevronsUpDown class="h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </ComboboxTrigger>
          </div>
          
          <div class="relative">
            <ComboboxList class="absolute top-0 z-50 w-full rounded-md border bg-popover p-1 shadow-md">
              <ComboboxEmpty class="py-6 text-center text-sm">No skills found.</ComboboxEmpty>
              <ComboboxItem
                v-for="skill in filteredSkills"
                :key="skill.value"
                :value="skill.value"
                class="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-accent hover:text-accent-foreground data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground"
              >
                <ComboboxItemIndicator class="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
                  <Check class="h-4 w-4" />
                </ComboboxItemIndicator>
                <span class="pl-6">{{ skill.label }}</span>
              </ComboboxItem>
            </ComboboxList>
          </div>
        </Combobox>
        <div v-if="selectedValues.length > 0" class="text-xs text-muted-foreground">
          Selected: {{ selectedValues.map(v => skills.find(s => s.value === v)?.label).join(', ') }}
        </div>
      </div>
    `,
  }),
};
