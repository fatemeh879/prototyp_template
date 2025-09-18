import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';
import Calendar from '@/ui/calendar/Calendar.vue';
import Button from '@/ui/button/Button.vue';
import Popover from '@/ui/popover/Popover.vue';
import PopoverContent from '@/ui/popover/PopoverContent.vue';
import PopoverTrigger from '@/ui/popover/PopoverTrigger.vue';
import { CalendarIcon } from 'lucide-vue-next';

const meta: Meta<typeof Calendar> = {
  title: 'Shadcn/Calendar',
  component: Calendar,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A styled calendar component for date selection with keyboard navigation and accessibility.',
      },
    },
  },
  argTypes: {
    modelValue: {
      control: 'date',
      description: 'The selected date(s)',
    },
    multiple: {
      control: 'boolean',
      description: 'Whether multiple dates can be selected',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the calendar is disabled',
    },
  },
  args: {
    multiple: false,
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof Calendar>;

export const Default: Story = {
  render: args => ({
    components: { Calendar },
    setup() {
      const date = ref(new Date());
      return { args, date };
    },
    template: '<Calendar v-bind="args" v-model="date" />',
  }),
};

export const WithDatePicker: Story = {
  render: args => ({
    components: { Calendar, Button, Popover, PopoverContent, PopoverTrigger, CalendarIcon },
    setup() {
      const date = ref(new Date());
      const formatDate = (date: Date) => {
        return date.toLocaleDateString('en-US', {
          weekday: 'short',
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        });
      };
      return { args, date, formatDate, CalendarIcon };
    },
    template: `
      <Popover>
        <PopoverTrigger as-child>
          <Button variant="outline" class="w-64 justify-start font-normal">
            <CalendarIcon class="mr-2 h-4 w-4" />
            {{ date ? formatDate(date) : 'Pick a date' }}
          </Button>
        </PopoverTrigger>
        <PopoverContent class="w-auto p-0" align="start">
          <Calendar v-bind="args" v-model="date" />
        </PopoverContent>
      </Popover>
    `,
  }),
};

export const MultipleSelection: Story = {
  render: args => ({
    components: { Calendar },
    setup() {
      const dates = ref([new Date(), new Date(Date.now() + 86400000)]);
      return { args, dates };
    },
    template: `
      <div class="space-y-4">
        <div class="text-sm font-medium">
          Selected dates: {{ dates.length }} day(s)
        </div>
        <Calendar v-bind="args" v-model="dates" multiple />
        <div class="text-xs text-muted-foreground">
          <div v-for="(date, index) in dates" :key="index">
            {{ date.toLocaleDateString() }}
          </div>
        </div>
      </div>
    `,
  }),
};

export const DisabledDates: Story = {
  render: args => ({
    components: { Calendar },
    setup() {
      const date = ref(new Date());
      const isDateDisabled = (date: Date) => {
        // Disable weekends
        const day = date.getDay();
        return day === 0 || day === 6;
      };
      return { args, date, isDateDisabled };
    },
    template: `
      <div class="space-y-4">
        <div class="text-sm font-medium">
          Weekends are disabled
        </div>
        <Calendar v-bind="args" v-model="date" :isDateDisabled="isDateDisabled" />
      </div>
    `,
  }),
};

export const MinMaxDates: Story = {
  render: args => ({
    components: { Calendar },
    setup() {
      const date = ref(new Date());
      const minDate = new Date();
      const maxDate = new Date();
      maxDate.setMonth(maxDate.getMonth() + 2);

      return { args, date, minDate, maxDate };
    },
    template: `
      <div class="space-y-4">
        <div class="text-sm font-medium">
          Date range: Next 2 months only
        </div>
        <Calendar v-bind="args" v-model="date" :minValue="minDate" :maxValue="maxDate" />
      </div>
    `,
  }),
};

export const CustomFirstDayOfWeek: Story = {
  render: args => ({
    components: { Calendar },
    setup() {
      const date = ref(new Date());
      return { args, date };
    },
    template: `
      <div class="space-y-4">
        <div class="text-sm font-medium">
          Week starts on Monday
        </div>
        <Calendar v-bind="args" v-model="date" :weekStartsOn="1" />
      </div>
    `,
  }),
};

export const EventCalendar: Story = {
  render: args => ({
    components: { Calendar },
    setup() {
      const date = ref(new Date());
      const events = ref([new Date(2024, 2, 15), new Date(2024, 2, 20), new Date(2024, 2, 25)]);

      const hasEvent = (checkDate: Date) => {
        return events.value.some(
          eventDate => eventDate.toDateString() === checkDate.toDateString()
        );
      };

      return { args, date, hasEvent };
    },
    template: `
      <div class="space-y-4">
        <div class="text-sm font-medium">
          Calendar with events (dots indicate events)
        </div>
        <Calendar v-bind="args" v-model="date">
          <template #day="{ date: dayDate }">
            <div class="relative w-full h-full flex items-center justify-center">
              {{ dayDate.getDate() }}
              <div v-if="hasEvent(dayDate)" class="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full"></div>
            </div>
          </template>
        </Calendar>
        <div class="text-xs text-muted-foreground">
          Click on days with dots to see events
        </div>
      </div>
    `,
  }),
};

export const BookingCalendar: Story = {
  render: args => ({
    components: { Calendar, Button },
    setup() {
      const selectedDate = ref(new Date());
      const availableSlots = ref(['09:00', '10:00', '11:00', '14:00', '15:00', '16:00']);
      const selectedSlot = ref('');

      const selectSlot = (slot: string) => {
        selectedSlot.value = slot;
      };

      const formatDate = (date: Date) => {
        return date.toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        });
      };

      return { args, selectedDate, availableSlots, selectedSlot, selectSlot, formatDate };
    },
    template: `
      <div class="flex gap-6 max-w-4xl">
        <div>
          <h3 class="font-semibold mb-4">Select a date</h3>
          <Calendar v-bind="args" v-model="selectedDate" />
        </div>
        <div class="min-w-64">
          <h3 class="font-semibold mb-4">Available times</h3>
          <div class="text-sm text-muted-foreground mb-4">
            {{ formatDate(selectedDate) }}
          </div>
          <div class="grid grid-cols-2 gap-2">
            <Button
              v-for="slot in availableSlots"
              :key="slot"
              :variant="selectedSlot === slot ? 'default' : 'outline'"
              size="sm"
              @click="selectSlot(slot)"
            >
              {{ slot }}
            </Button>
          </div>
          <Button 
            v-if="selectedSlot" 
            class="w-full mt-4"
          >
            Book {{ selectedSlot }} on {{ selectedDate.toLocaleDateString() }}
          </Button>
        </div>
      </div>
    `,
  }),
};

export const Disabled: Story = {
  render: args => ({
    components: { Calendar },
    setup() {
      const date = ref(new Date());
      return { args, date };
    },
    template: `
      <div class="space-y-4">
        <div class="text-sm font-medium text-muted-foreground">
          Disabled calendar
        </div>
        <Calendar v-bind="args" v-model="date" disabled />
      </div>
    `,
  }),
};
