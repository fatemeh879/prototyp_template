<script setup lang="ts">
import { computed } from 'vue';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';
import { Badge } from '@/ui/badge';
import { Progress } from '@/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/ui/avatar';
import { AlertTriangle, Calendar, CheckCircle, Circle, Clock } from 'lucide-vue-next';

interface Milestone {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  completedDate?: string;
  status: 'completed' | 'in-progress' | 'upcoming' | 'overdue';
  progress: number;
  assignees: Array<{
    name: string;
    avatar?: string;
    initials: string;
  }>;
  category: 'feature' | 'release' | 'meeting' | 'deadline';
  priority: 'low' | 'medium' | 'high' | 'critical';
}

interface MilestoneTimelineProps {
  title?: string;
  showProgress?: boolean;
  maxItems?: number;
}

const props = withDefaults(defineProps<MilestoneTimelineProps>(), {
  title: 'Project Timeline',
  showProgress: true,
  maxItems: 6,
});

// Mock milestone data
const milestones: Milestone[] = [
  {
    id: '1',
    title: 'Q4 Planning Complete',
    description: 'Finalize Q4 roadmap and resource allocation',
    dueDate: '2024-01-15',
    completedDate: '2024-01-14',
    status: 'completed',
    progress: 100,
    assignees: [
      { name: 'John Doe', initials: 'JD', avatar: '' },
      { name: 'Jane Smith', initials: 'JS', avatar: '' },
    ],
    category: 'deadline',
    priority: 'high',
  },
  {
    id: '2',
    title: 'API v2.0 Release',
    description: 'Deploy new API version with breaking changes',
    dueDate: '2024-01-20',
    status: 'in-progress',
    progress: 75,
    assignees: [
      { name: 'Mike Johnson', initials: 'MJ', avatar: '' },
      { name: 'Sarah Wilson', initials: 'SW', avatar: '' },
      { name: 'Tom Brown', initials: 'TB', avatar: '' },
    ],
    category: 'release',
    priority: 'critical',
  },
  {
    id: '3',
    title: 'User Dashboard Redesign',
    description: 'Complete UI/UX overhaul of the main dashboard',
    dueDate: '2024-01-25',
    status: 'in-progress',
    progress: 45,
    assignees: [
      { name: 'Emily Davis', initials: 'ED', avatar: '' },
      { name: 'Alex Chen', initials: 'AC', avatar: '' },
    ],
    category: 'feature',
    priority: 'medium',
  },
  {
    id: '4',
    title: 'Security Audit Meeting',
    description: 'Quarterly security review with external auditors',
    dueDate: '2024-01-18',
    status: 'overdue',
    progress: 0,
    assignees: [{ name: 'Robert Taylor', initials: 'RT', avatar: '' }],
    category: 'meeting',
    priority: 'high',
  },
  {
    id: '5',
    title: 'Mobile App Beta Launch',
    description: 'Release beta version to selected users',
    dueDate: '2024-02-01',
    status: 'upcoming',
    progress: 20,
    assignees: [
      { name: 'Lisa Wang', initials: 'LW', avatar: '' },
      { name: 'David Kim', initials: 'DK', avatar: '' },
    ],
    category: 'release',
    priority: 'medium',
  },
  {
    id: '6',
    title: 'Team Building Event',
    description: 'Annual team building and planning session',
    dueDate: '2024-02-15',
    status: 'upcoming',
    progress: 10,
    assignees: [{ name: 'HR Team', initials: 'HR', avatar: '' }],
    category: 'meeting',
    priority: 'low',
  },
];

const visibleMilestones = computed(() => milestones.slice(0, props.maxItems));

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'completed':
      return CheckCircle;
    case 'in-progress':
      return Clock;
    case 'overdue':
      return AlertTriangle;
    case 'upcoming':
      return Circle;
    default:
      return Circle;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'completed':
      return 'text-green-500';
    case 'in-progress':
      return 'text-blue-500';
    case 'overdue':
      return 'text-red-500';
    case 'upcoming':
      return 'text-gray-400';
    default:
      return 'text-gray-400';
  }
};

/*const _getCategoryIcon = (category: string) => {
  switch (category) {
    case 'feature':
      return Flag;
    case 'release':
      return Calendar;
    case 'meeting':
      return Users;
    case 'deadline':
      return Clock;
    default:
      return Calendar;
  }
};*/

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'feature':
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
    case 'release':
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
    case 'meeting':
      return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
    case 'deadline':
      return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
  }
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'critical':
      return 'border-red-500';
    case 'high':
      return 'border-orange-500';
    case 'medium':
      return 'border-yellow-500';
    case 'low':
      return 'border-green-500';
    default:
      return 'border-gray-300';
  }
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
};

const isOverdue = (dueDate: string, status: string) => {
  return status !== 'completed' && new Date(dueDate) < new Date();
};

const summary = computed(() => {
  const completed = milestones.filter(m => m.status === 'completed').length;
  const inProgress = milestones.filter(m => m.status === 'in-progress').length;
  const overdue = milestones.filter(m => m.status === 'overdue').length;
  const upcoming = milestones.filter(m => m.status === 'upcoming').length;

  return { completed, inProgress, overdue, upcoming };
});
</script>

<template>
  <Card class="h-fit">
    <CardHeader class="pb-3">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <Calendar class="h-4 w-4 text-muted-foreground" />
          <CardTitle class="text-table-header">{{ title }}</CardTitle>
        </div>
        <div class="flex items-center gap-1">
          <Badge v-if="summary.overdue > 0" variant="destructive" class="h-4 px-1.5">
            {{ summary.overdue }} Overdue
          </Badge>
          <Badge variant="secondary" class="h-4 px-1.5">{{ summary.inProgress }} Active</Badge>
        </div>
      </div>
    </CardHeader>

    <CardContent class="p-0">
      <div class="max-h-96 overflow-y-auto px-6">
        <div class="relative">
          <!-- Timeline line -->
          <div class="absolute left-6 top-0 bottom-0 w-px bg-border"></div>

          <div class="space-y-4">
            <div
              v-for="(milestone, _index) in visibleMilestones"
              :key="milestone.id"
              class="relative flex gap-4"
            >
              <!-- Timeline dot -->
              <div class="relative z-10 flex-shrink-0">
                <div
                  :class="[
                    'w-3 h-3 rounded-full border-2 bg-background',
                    milestone.status === 'completed'
                      ? 'border-green-500 bg-green-500'
                      : milestone.status === 'in-progress'
                        ? 'border-blue-500'
                        : milestone.status === 'overdue'
                          ? 'border-red-500 bg-red-500'
                          : 'border-gray-300',
                  ]"
                ></div>
              </div>

              <!-- Milestone content -->
              <div
                :class="[
                  'flex-1 pb-4',
                  getPriorityColor(milestone.priority),
                  'border-l-2 pl-4 ml-[-1px]',
                ]"
              >
                <div class="flex items-start justify-between gap-2 mb-2">
                  <div class="flex-1">
                    <div class="flex items-center gap-2 mb-1">
                      <h4 class="text-body font-medium">{{ milestone.title }}</h4>
                      <Badge :class="getCategoryColor(milestone.category)" class="h-4 px-1.5">
                        {{ milestone.category }}
                      </Badge>
                    </div>
                    <p class="text-caption mb-2">{{ milestone.description }}</p>
                  </div>

                  <component
                    :is="getStatusIcon(milestone.status)"
                    :class="['h-4 w-4 flex-shrink-0', getStatusColor(milestone.status)]"
                  />
                </div>

                <!-- Progress bar -->
                <div v-if="showProgress && milestone.progress > 0" class="mb-2">
                  <div class="flex justify-between items-center mb-1">
                    <span class="text-caption">Progress</span>
                    <span class="text-caption font-medium">{{ milestone.progress }}%</span>
                  </div>
                  <Progress :model-value="milestone.progress" class="h-1.5" />
                </div>

                <!-- Assignees and date -->
                <div class="flex items-center justify-between">
                  <div class="flex -space-x-1">
                    <Avatar
                      v-for="assignee in milestone.assignees.slice(0, 3)"
                      :key="assignee.name"
                      class="w-6 h-6 border-2 border-background"
                    >
                      <AvatarImage :src="assignee.avatar || ''" />
                      <AvatarFallback class="text-caption">{{ assignee.initials }}</AvatarFallback>
                    </Avatar>
                    <div
                      v-if="milestone.assignees.length > 3"
                      class="w-6 h-6 rounded-full bg-muted border-2 border-background flex items-center justify-center"
                    >
                      <span class="text-caption">+{{ milestone.assignees.length - 3 }}</span>
                    </div>
                  </div>

                  <div class="flex items-center gap-1 text-caption">
                    <Calendar class="h-3 w-3" />
                    <span
                      :class="{
                        'text-red-500': isOverdue(milestone.dueDate, milestone.status),
                        'text-muted-foreground': !isOverdue(milestone.dueDate, milestone.status),
                      }"
                    >
                      {{ formatDate(milestone.dueDate) }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Summary footer -->
      <div class="px-6 py-3 border-t bg-muted/20">
        <div class="grid grid-cols-4 gap-2 text-center">
          <div>
            <div class="text-body font-medium text-green-600">{{ summary.completed }}</div>
            <div class="text-caption">Done</div>
          </div>
          <div>
            <div class="text-body font-medium text-blue-600">{{ summary.inProgress }}</div>
            <div class="text-caption">Active</div>
          </div>
          <div>
            <div class="text-body font-medium text-red-600">{{ summary.overdue }}</div>
            <div class="text-caption">Overdue</div>
          </div>
          <div>
            <div class="text-body font-medium text-gray-600">{{ summary.upcoming }}</div>
            <div class="text-caption">Upcoming</div>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
</template>
