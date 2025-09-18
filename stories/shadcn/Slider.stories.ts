import type { Meta, StoryObj } from '@storybook/vue3';
import { ref, computed } from 'vue';
import { Volume2, Sun, Settings } from 'lucide-vue-next';
import Slider from '@/ui/slider/Slider.vue';
import Label from '@/ui/label/Label.vue';

const meta: Meta<typeof Slider> = {
  title: 'Shadcn/Slider',
  component: Slider,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A styled slider component for selecting values from a range with smooth dragging interaction.',
      },
    },
  },
  argTypes: {
    modelValue: {
      control: { type: 'range', min: 0, max: 100, step: 1 },
      description: 'The slider value(s)',
    },
    min: {
      control: 'number',
      description: 'The minimum value',
    },
    max: {
      control: 'number',
      description: 'The maximum value',
    },
    step: {
      control: 'number',
      description: 'The step interval',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the slider is disabled',
    },
  },
  args: {
    modelValue: [50],
    min: 0,
    max: 100,
    step: 1,
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof Slider>;

export const Default: Story = {
  render: args => ({
    components: { Slider },
    setup() {
      const value = ref(args.modelValue);
      return { args, value };
    },
    template: `
      <div class="w-64 space-y-4">
        <div class="text-sm">Value: {{ value[0] }}</div>
        <Slider v-bind="args" v-model="value" />
      </div>
    `,
  }),
};

export const WithLabel: Story = {
  render: args => ({
    components: { Slider, Label },
    setup() {
      const value = ref([75]);
      return { args, value };
    },
    template: `
      <div class="w-64 space-y-4">
        <Label for="volume-slider" class="text-sm font-medium">
          Volume: {{ value[0] }}%
        </Label>
        <Slider 
          id="volume-slider"
          v-bind="args" 
          v-model="value" 
          :max="100" 
          :min="0" 
          :step="1"
        />
      </div>
    `,
  }),
};

export const Range: Story = {
  render: args => ({
    components: { Slider, Label },
    setup() {
      const value = ref([25, 75]);
      const priceText = computed(() => `Price Range: $${value.value[0]} - $${value.value[1]}`);
      return { args, value, priceText };
    },
    template: `
      <div class="w-64 space-y-4">
        <Label class="text-sm font-medium">
          {{ priceText }}
        </Label>
        <Slider 
          v-bind="args" 
          v-model="value" 
          :max="100" 
          :min="0" 
          :step="1"
        />
        <div class="flex justify-between text-xs text-muted-foreground">
          <span>$0</span>
          <span>$100</span>
        </div>
      </div>
    `,
  }),
};

export const VolumeControl: Story = {
  render: args => ({
    components: { Slider, Label, Volume2 },
    setup() {
      const volume = ref([65]);

      const getVolumeIcon = (vol: number) => {
        // This would typically return different volume icons based on level
        return Volume2;
      };

      return { args, volume, getVolumeIcon, Volume2 };
    },
    template: `
      <div class="w-80 p-4 border rounded-lg space-y-4">
        <div class="flex items-center space-x-3">
          <Volume2 class="h-5 w-5" />
          <div class="flex-1 space-y-2">
            <div class="flex justify-between">
              <Label class="text-sm font-medium">Volume</Label>
              <span class="text-sm text-muted-foreground">{{ volume[0] }}%</span>
            </div>
            <Slider 
              v-bind="args" 
              v-model="volume" 
              :max="100" 
              :min="0" 
              :step="1"
            />
          </div>
        </div>
      </div>
    `,
  }),
};

export const SettingsPanel: Story = {
  render: args => ({
    components: { Slider, Label, Volume2, Sun, Settings },
    setup() {
      const volume = ref([80]);
      const brightness = ref([60]);
      const quality = ref([75]);

      return { args, volume, brightness, quality, Volume2, Sun, Settings };
    },
    template: `
      <div class="w-80 p-6 border rounded-lg space-y-6">
        <div class="flex items-center space-x-2">
          <Settings class="h-5 w-5" />
          <h3 class="font-semibold">System Settings</h3>
        </div>
        
        <div class="space-y-6">
          <div class="space-y-3">
            <div class="flex items-center space-x-2">
              <Volume2 class="h-4 w-4" />
              <Label class="text-sm font-medium flex-1">Volume</Label>
              <span class="text-sm text-muted-foreground w-12 text-right">{{ volume[0] }}%</span>
            </div>
            <Slider v-bind="args" v-model="volume" :max="100" :min="0" />
          </div>
          
          <div class="space-y-3">
            <div class="flex items-center space-x-2">
              <Sun class="h-4 w-4" />
              <Label class="text-sm font-medium flex-1">Brightness</Label>
              <span class="text-sm text-muted-foreground w-12 text-right">{{ brightness[0] }}%</span>
            </div>
            <Slider v-bind="args" v-model="brightness" :max="100" :min="10" />
          </div>
          
          <div class="space-y-3">
            <div class="flex items-center space-x-2">
              <div class="h-4 w-4 rounded-full bg-gradient-to-r from-red-400 to-green-400"></div>
              <Label class="text-sm font-medium flex-1">Quality</Label>
              <span class="text-sm text-muted-foreground w-12 text-right">{{ quality[0] }}%</span>
            </div>
            <Slider v-bind="args" v-model="quality" :max="100" :min="0" :step="5" />
          </div>
        </div>
      </div>
    `,
  }),
};

export const CustomSteps: Story = {
  render: args => ({
    components: { Slider, Label },
    setup() {
      const fontSize = ref([16]);
      const steps = [12, 14, 16, 18, 20, 24, 28, 32];

      return { args, fontSize, steps };
    },
    template: `
      <div class="w-64 space-y-4">
        <Label class="text-sm font-medium">
          Font Size: {{ fontSize[0] }}px
        </Label>
        <Slider 
          v-bind="args" 
          v-model="fontSize" 
          :min="12"
          :max="32"
          :step="2"
        />
        <div class="text-center border rounded p-2" :style="{ fontSize: fontSize[0] + 'px' }">
          Sample Text
        </div>
      </div>
    `,
  }),
};

export const Disabled: Story = {
  render: args => ({
    components: { Slider, Label },
    setup() {
      const value = ref([45]);
      return { args, value };
    },
    template: `
      <div class="w-64 space-y-4">
        <Label class="text-sm font-medium text-muted-foreground">
          Disabled Slider: {{ value[0] }}
        </Label>
        <Slider 
          v-bind="args" 
          v-model="value" 
          disabled
        />
      </div>
    `,
  }),
};

export const ColorTemperature: Story = {
  render: args => ({
    components: { Slider, Label },
    setup() {
      const temperature = ref([3500]);

      const getTemperatureColor = (temp: number) => {
        // Simplified color mapping
        if (temp < 3000) return 'from-orange-400 to-red-400';
        if (temp < 4000) return 'from-yellow-300 to-orange-400';
        if (temp < 5000) return 'from-yellow-200 to-yellow-300';
        if (temp < 6000) return 'from-white to-yellow-200';
        return 'from-blue-200 to-white';
      };

      const getTemperatureLabel = (temp: number) => {
        if (temp < 3000) return 'Warm';
        if (temp < 5000) return 'Neutral';
        return 'Cool';
      };

      return { args, temperature, getTemperatureColor, getTemperatureLabel };
    },
    template: `
      <div class="w-80 p-4 border rounded-lg space-y-4">
        <div class="space-y-2">
          <div class="flex justify-between items-center">
            <Label class="text-sm font-medium">Color Temperature</Label>
            <div class="text-sm text-muted-foreground">
              {{ temperature[0] }}K ({{ getTemperatureLabel(temperature[0]) }})
            </div>
          </div>
          <Slider 
            v-bind="args" 
            v-model="temperature" 
            :min="2000"
            :max="7000"
            :step="100"
          />
          <div class="flex justify-between text-xs text-muted-foreground">
            <span>2000K (Warm)</span>
            <span>7000K (Cool)</span>
          </div>
        </div>
        
        <div class="h-16 rounded border-2 transition-all duration-300"
             :class="\`bg-gradient-to-r \${getTemperatureColor(temperature[0])}\`">
          <div class="h-full flex items-center justify-center text-sm font-medium text-gray-800">
            Preview
          </div>
        </div>
      </div>
    `,
  }),
};
