import type { Meta, StoryObj } from '@storybook/vue3';
import { ref, onMounted, onUnmounted } from 'vue';
import Progress from '@/ui/progress/Progress.vue';

const meta: Meta<typeof Progress> = {
  title: 'Shadcn/Progress',
  component: Progress,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A styled progress component for showing completion progress with customizable values and animations.',
      },
    },
  },
  argTypes: {
    modelValue: {
      control: { type: 'range', min: 0, max: 100, step: 1 },
      description: 'The progress value (0-100)',
    },
    max: {
      control: 'number',
      description: 'The maximum value',
    },
  },
  args: {
    modelValue: 50,
    max: 100,
  },
};

export default meta;
type Story = StoryObj<typeof Progress>;

export const Default: Story = {
  render: args => ({
    components: { Progress },
    setup() {
      return { args };
    },
    template: '<Progress v-bind="args" class="w-64" />',
  }),
};

export const DifferentValues: Story = {
  render: args => ({
    components: { Progress },
    setup() {
      return { args };
    },
    template: `
      <div class="space-y-4 w-64">
        <div class="space-y-2">
          <div class="text-sm font-medium">0%</div>
          <Progress v-bind="args" :modelValue="0" />
        </div>
        <div class="space-y-2">
          <div class="text-sm font-medium">25%</div>
          <Progress v-bind="args" :modelValue="25" />
        </div>
        <div class="space-y-2">
          <div class="text-sm font-medium">50%</div>
          <Progress v-bind="args" :modelValue="50" />
        </div>
        <div class="space-y-2">
          <div class="text-sm font-medium">75%</div>
          <Progress v-bind="args" :modelValue="75" />
        </div>
        <div class="space-y-2">
          <div class="text-sm font-medium">100%</div>
          <Progress v-bind="args" :modelValue="100" />
        </div>
      </div>
    `,
  }),
};

export const WithLabels: Story = {
  render: args => ({
    components: { Progress },
    setup() {
      const tasks = [
        { name: 'Setup Project', progress: 100 },
        { name: 'Install Dependencies', progress: 100 },
        { name: 'Configure Build', progress: 75 },
        { name: 'Write Tests', progress: 45 },
        { name: 'Deploy App', progress: 0 },
      ];
      return { args, tasks };
    },
    template: `
      <div class="space-y-4 w-80">
        <h3 class="font-semibold">Project Setup Progress</h3>
        <div v-for="task in tasks" :key="task.name" class="space-y-2">
          <div class="flex justify-between text-sm">
            <span>{{ task.name }}</span>
            <span class="text-muted-foreground">{{ task.progress }}%</span>
          </div>
          <Progress v-bind="args" :modelValue="task.progress" />
        </div>
      </div>
    `,
  }),
};

export const Animated: Story = {
  render: args => ({
    components: { Progress },
    setup() {
      const progress = ref(0);
      let interval: NodeJS.Timeout;

      onMounted(() => {
        interval = setInterval(() => {
          progress.value = progress.value >= 100 ? 0 : progress.value + 1;
        }, 50);
      });

      onUnmounted(() => {
        if (interval) clearInterval(interval);
      });

      return { args, progress };
    },
    template: `
      <div class="space-y-4 w-64">
        <div class="text-sm font-medium">Loading... {{ progress }}%</div>
        <Progress v-bind="args" :modelValue="progress" />
      </div>
    `,
  }),
};

export const FileUpload: Story = {
  render: args => ({
    components: { Progress },
    setup() {
      const files = [
        { name: 'document.pdf', progress: 100, size: '2.1 MB' },
        { name: 'image.jpg', progress: 67, size: '856 KB' },
        { name: 'video.mp4', progress: 23, size: '15.3 MB' },
        { name: 'archive.zip', progress: 0, size: '4.7 MB' },
      ];

      const getStatusText = (progress: number) => {
        if (progress === 0) return 'Pending';
        if (progress === 100) return 'Complete';
        return 'Uploading';
      };

      return { args, files, getStatusText };
    },
    template: `
      <div class="space-y-4 w-80">
        <h3 class="font-semibold">File Uploads</h3>
        <div v-for="file in files" :key="file.name" class="space-y-2 p-3 border rounded-lg">
          <div class="flex justify-between items-start">
            <div>
              <div class="text-sm font-medium">{{ file.name }}</div>
              <div class="text-xs text-muted-foreground">{{ file.size }}</div>
            </div>
            <div class="text-xs">{{ getStatusText(file.progress) }}</div>
          </div>
          <Progress v-bind="args" :modelValue="file.progress" class="h-2" />
          <div v-if="file.progress > 0 && file.progress < 100" class="text-xs text-muted-foreground">
            {{ file.progress }}% uploaded
          </div>
        </div>
      </div>
    `,
  }),
};

export const CustomSizes: Story = {
  render: args => ({
    components: { Progress },
    setup() {
      return { args };
    },
    template: `
      <div class="space-y-6 w-64">
        <div class="space-y-2">
          <div class="text-sm font-medium">Small (h-1)</div>
          <Progress v-bind="args" :modelValue="65" class="h-1" />
        </div>
        <div class="space-y-2">
          <div class="text-sm font-medium">Default (h-2)</div>
          <Progress v-bind="args" :modelValue="65" class="h-2" />
        </div>
        <div class="space-y-2">
          <div class="text-sm font-medium">Large (h-3)</div>
          <Progress v-bind="args" :modelValue="65" class="h-3" />
        </div>
        <div class="space-y-2">
          <div class="text-sm font-medium">Extra Large (h-4)</div>
          <Progress v-bind="args" :modelValue="65" class="h-4" />
        </div>
      </div>
    `,
  }),
};

export const StepProgress: Story = {
  render: args => ({
    components: { Progress },
    setup() {
      const currentStep = ref(2);
      const totalSteps = 5;
      const steps = [
        'Account Details',
        'Personal Information',
        'Address',
        'Payment Method',
        'Confirmation',
      ];

      const progressValue = (currentStep.value / totalSteps) * 100;

      const nextStep = () => {
        if (currentStep.value < totalSteps) {
          currentStep.value += 1;
        }
      };

      const prevStep = () => {
        if (currentStep.value > 1) {
          currentStep.value -= 1;
        }
      };

      return { args, currentStep, totalSteps, steps, progressValue, nextStep, prevStep };
    },
    template: `
      <div class="space-y-6 w-96">
        <div class="space-y-2">
          <div class="flex justify-between text-sm">
            <span>Step {{ currentStep }} of {{ totalSteps }}</span>
            <span>{{ Math.round(progressValue) }}%</span>
          </div>
          <Progress v-bind="args" :modelValue="progressValue" />
        </div>
        
        <div class="space-y-2">
          <div class="text-sm font-medium">{{ steps[currentStep - 1] }}</div>
          <div class="text-xs text-muted-foreground">
            Complete this step to continue with your registration.
          </div>
        </div>
        
        <div class="flex gap-2">
          <button 
            @click="prevStep" 
            :disabled="currentStep === 1"
            class="px-3 py-1 text-sm border rounded disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <button 
            @click="nextStep" 
            :disabled="currentStep === totalSteps"
            class="px-3 py-1 text-sm bg-primary text-primary-foreground rounded disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    `,
  }),
};

export const SkillLevels: Story = {
  render: args => ({
    components: { Progress },
    setup() {
      const skills = [
        { name: 'JavaScript', level: 90 },
        { name: 'TypeScript', level: 85 },
        { name: 'Vue.js', level: 88 },
        { name: 'React', level: 75 },
        { name: 'Node.js', level: 70 },
        { name: 'Python', level: 60 },
        { name: 'Docker', level: 65 },
        { name: 'AWS', level: 55 },
      ];

      const getLevelText = (level: number) => {
        if (level >= 90) return 'Expert';
        if (level >= 75) return 'Advanced';
        if (level >= 60) return 'Intermediate';
        if (level >= 40) return 'Beginner';
        return 'Learning';
      };

      return { args, skills, getLevelText };
    },
    template: `
      <div class="space-y-4 w-80">
        <h3 class="font-semibold">Technical Skills</h3>
        <div v-for="skill in skills" :key="skill.name" class="space-y-2">
          <div class="flex justify-between text-sm">
            <span class="font-medium">{{ skill.name }}</span>
            <span class="text-muted-foreground">{{ getLevelText(skill.level) }}</span>
          </div>
          <Progress v-bind="args" :modelValue="skill.level" />
        </div>
      </div>
    `,
  }),
};
