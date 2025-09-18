<template>
  <div>
    <StandardHeader title="Activity Dashboard" :breadcrumbs="breadcrumbItems" />

    <div class="container mx-auto p-6 space-y-6">
      <!-- Enhanced Statistics -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <ActivityStatCard
          title="Today's Activities"
          :value="statistics.todayCount"
          :icon="Calendar"
          variant="info"
          :subtitle="`${todayActivities.length} scheduled`"
        />

        <ActivityStatCard
          title="This Week"
          :value="statistics.weekCount"
          :icon="Clock"
          variant="default"
          :progress="{
            label: 'Week Progress',
            current: new Date().getDay(),
            total: 7,
            colorClass: 'bg-blue-500',
          }"
        />

        <ActivityStatCard
          title="In Progress"
          :value="statistics.inProgressCount"
          :icon="ActivityIcon"
          variant="warning"
          :subtitle="`${statistics.statusDistribution.inquiry + statistics.statusDistribution.quote + statistics.statusDistribution.delivery} active`"
        />

        <ActivityStatCard
          title="Overdue"
          :value="statistics.overdueCount"
          :icon="AlertTriangle"
          variant="danger"
          :subtitle="statistics.overdueCount > 0 ? 'Needs attention' : 'All caught up!'"
        />
      </div>

      <!-- Additional Stats Row -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <ActivityStatCard
          title="Completed This Week"
          :value="statistics.completedThisWeek"
          :icon="CheckCircle"
          variant="success"
          :trend="weekCompletionTrend"
        />

        <ActivityStatCard
          title="Average Completion"
          :value="`${statistics.averageCompletionTime} days`"
          :icon="TrendingUp"
          variant="info"
          subtitle="Time to complete"
        />

        <ActivityStatCard
          title="Most Active Type"
          :value="mostActiveType.label"
          :icon="BarChart3"
          variant="default"
          :subtitle="`${mostActiveType.count} activities`"
        />
      </div>

      <!-- Main Content Grid -->
      <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <!-- Task Lists - Mobile First -->
        <div class="xl:order-2 space-y-6">
          <!-- Today's Activities -->
          <div class="bg-white rounded-lg border">
            <div class="p-4 border-b">
              <h3 class="text-heading-sm font-semibold">Today's Activities</h3>
            </div>
            <div class="p-4">
              <ActivityTaskList :activities="todayActivities" />
            </div>
          </div>

          <!-- This Week's Activities -->
          <div class="bg-white rounded-lg border">
            <div class="p-4 border-b">
              <h3 class="text-heading-sm font-semibold">This Week's Activities</h3>
            </div>
            <div class="p-4">
              <ActivityTaskList :activities="weekActivities" />
            </div>
          </div>
        </div>

        <!-- Kanban Board -->
        <div class="xl:col-span-2 xl:order-1">
          <div class="bg-white rounded-lg border">
            <div class="p-4 border-b">
              <h2 class="text-heading-sm font-semibold">Activity Pipeline</h2>
            </div>
            <div class="p-4">
              <ActivityKanbanBoardVue
                :activities="activities"
                @update:status="handleStatusUpdate"
                @card-click="handleCardClick"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="flex gap-4">
        <Button class="flex items-center gap-2" @click="navigateToNewActivity">
          <Plus class="h-4 w-4" />
          New Activity
        </Button>
        <Button variant="secondary" @click="navigateToActivityList">View All Activities</Button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import {
  Activity as ActivityIcon,
  AlertTriangle,
  BarChart3,
  Calendar,
  CheckCircle,
  Clock,
  Plus,
  TrendingUp,
} from 'lucide-vue-next';
import StandardHeader from '@/components/layout/StandardHeader.vue';
import ActivityKanbanBoardVue from '@/components/features/activities/ActivityKanbanBoardVue.vue';
import ActivityTaskList from '@/components/features/activities/ActivityTaskList.vue';
import ActivityStatCard from '@/components/features/activities/ActivityStatCard.vue';
import { Button } from '@/ui/button';
import { useToast } from '@/composables/useToast';
import { useActivityService } from '@/composables/useActivityService';
import { useActivityStatistics } from '@/composables/useActivityStatistics';
import type { Activity } from '@/types/domain';

const router = useRouter();
const { toast } = useToast();
const {
  getKanbanData,
  getTaskList,
  updateActivityStatus,
  loading: serviceLoading,
  error: serviceError,
} = useActivityService();

// State
const activities = ref<Activity[]>([]);
const loading = ref(true);

// Statistics
const { statistics, todayActivities, weekActivities, overdueActivities, getProductivityTrend } =
  useActivityStatistics(activities);

// Breadcrumb
const breadcrumbItems = [
  { label: 'Home', to: '/home' },
  { label: 'Activity Dashboard', to: '/activities/dashboard', isCurrentPage: true },
];

// Enhanced computed properties
const weekCompletionTrend = computed(() => {
  return getProductivityTrend('USER-001', 'week'); // Mock current user
});

const mostActiveType = computed(() => {
  const types = statistics.value.typeDistribution;
  const maxType = Object.entries(types).reduce(
    (max, [type, count]) => (count > max.count ? { type, count } : max),
    { type: 'email', count: 0 }
  );

  const typeLabels = {
    email: 'Email',
    call: 'Call',
    meeting: 'Meeting',
    note: 'Note',
    task: 'Task',
  };

  return {
    label: typeLabels[maxType.type as keyof typeof typeLabels] || maxType.type,
    count: maxType.count,
  };
});

// Methods
const loadActivities = async () => {
  try {
    loading.value = true;
    const response = await getKanbanData();

    if (response.success && response.data) {
      // Flatten kanban data to activities array for statistics
      activities.value = [
        ...response.data.inquiry,
        ...response.data.quote,
        ...response.data.delivery,
        ...response.data.completed,
      ];
    } else {
      toast.error('Failed to load activities');
    }
  } catch (error) {
    console.error('Error loading activities:', error);
    toast.error('Failed to load activities');
  } finally {
    loading.value = false;
  }
};

const handleStatusUpdate = async (activityId: string, newStatus: string) => {
  try {
    const response = await updateActivityStatus(activityId, newStatus);

    if (response.success) {
      // Update local state
      const activity = activities.value.find(a => a.activityId === activityId);
      if (activity) {
        activity.status = newStatus as any;
      }
      toast.success('Activity status updated');
    } else {
      toast.error('Failed to update activity status');
    }
  } catch (error) {
    console.error('Error updating activity status:', error);
    toast.error('Failed to update activity status');
  }
};

const navigateToNewActivity = () => {
  router.push('/activities/new');
};

const handleCardClick = (activity: Activity) => {
  router.push(`/activities/${activity.activityId}`);
};

const navigateToActivityList = () => {
  router.push('/activities');
};

// Lifecycle
onMounted(() => {
  loadActivities();
});
</script>
