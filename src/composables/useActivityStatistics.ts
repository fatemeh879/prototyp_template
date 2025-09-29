import { computed, ref, type Ref } from 'vue';
import type { Activity } from '@/types/domain';

export interface ActivityStatistics {
  todayCount: number;
  weekCount: number;
  monthCount: number;
  inProgressCount: number;
  overdueCount: number;
  completedThisWeek: number;
  averageCompletionTime: number;
  statusDistribution: {
    inquiry: number;
    quote: number;
    delivery: number;
    completed: number;
  };
  typeDistribution: {
    email: number;
    call: number;
    meeting: number;
    note: number;
    task: number;
  };
  userProductivity: Array<{
    userId: string;
    userName: string;
    completedCount: number;
    activeCount: number;
    overdueCount: number;
  }>;
}

export function useActivityStatistics(activities: Ref<Activity[]>) {
  const loading = ref(false);

  const statistics = computed<ActivityStatistics>(() => {
    const now = new Date();
    const today = now.toISOString().split('T')[0];

    // Week boundaries
    const weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay());
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 7);

    // Month boundaries
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    const stats: ActivityStatistics = {
      todayCount: 0,
      weekCount: 0,
      monthCount: 0,
      inProgressCount: 0,
      overdueCount: 0,
      completedThisWeek: 0,
      averageCompletionTime: 0,
      statusDistribution: {
        inquiry: 0,
        quote: 0,
        delivery: 0,
        completed: 0,
      },
      typeDistribution: {
        email: 0,
        call: 0,
        meeting: 0,
        note: 0,
        task: 0,
      },
      userProductivity: [],
    };

    const userStats = new Map<
      string,
      {
        userId: string;
        userName: string;
        completedCount: number;
        activeCount: number;
        overdueCount: number;
      }
    >();

    let totalCompletionTime = 0;
    let completedWithTimeCount = 0;

    activities.value.forEach(activity => {
      const activityDate = new Date(activity.date);
      const followUpDate = activity.followUpDate ? new Date(activity.followUpDate) : null;

      // Today count
      if (activity.date.startsWith(today) || activity.followUpDate?.startsWith(today)) {
        stats.todayCount++;
      }

      // Week count
      if (
        (activityDate >= weekStart && activityDate < weekEnd) ||
        (followUpDate && followUpDate >= weekStart && followUpDate < weekEnd)
      ) {
        stats.weekCount++;
      }

      // Month count
      if (
        (activityDate >= monthStart && activityDate <= monthEnd) ||
        (followUpDate && followUpDate >= monthStart && followUpDate <= monthEnd)
      ) {
        stats.monthCount++;
      }

      // Status counts
      stats.statusDistribution[activity.status]++;

      // Type counts
      stats.typeDistribution[activity.activityType]++;

      // In progress count
      if (['inquiry', 'quote', 'delivery'].includes(activity.status)) {
        stats.inProgressCount++;
      }

      // Overdue count
      if (followUpDate && followUpDate < now && activity.status !== 'completed') {
        stats.overdueCount++;
      }

      // Completed this week
      if (activity.status === 'completed' && activityDate >= weekStart && activityDate < weekEnd) {
        stats.completedThisWeek++;

        // Calculate completion time
        const createdDate = new Date(activity.createdAt);
        const completionTime = activityDate.getTime() - createdDate.getTime();
        totalCompletionTime += completionTime;
        completedWithTimeCount++;
      }

      // User productivity stats
      const userId = activity.ownerUserId;
      const userName = activity.owner?.name || 'Unknown User';

      if (!userStats.has(userId)) {
        userStats.set(userId, {
          userId,
          userName,
          completedCount: 0,
          activeCount: 0,
          overdueCount: 0,
        });
      }

      const userStat = userStats.get(userId)!;

      if (activity.status === 'completed') {
        userStat.completedCount++;
      } else {
        userStat.activeCount++;
      }

      if (followUpDate && followUpDate < now && activity.status !== 'completed') {
        userStat.overdueCount++;
      }
    });

    // Calculate average completion time in days
    if (completedWithTimeCount > 0) {
      const avgTimeMs = totalCompletionTime / completedWithTimeCount;
      stats.averageCompletionTime = Math.round(avgTimeMs / (1000 * 60 * 60 * 24));
    }

    // Convert user stats map to array
    stats.userProductivity = Array.from(userStats.values()).sort(
      (a, b) => b.completedCount - a.completedCount
    );

    return stats;
  });

  const todayActivities = computed(() => {
    const today = new Date().toISOString().split('T')[0];
    return activities.value.filter(activity => {
      // Prioritize followUpDate for "today" filtering
      if (activity.followUpDate) {
        return activity.followUpDate.startsWith(today);
      }
      // Fallback to activity date if no followUpDate
      return activity.date.startsWith(today);
    });
  });

  const weekActivities = computed(() => {
    const now = new Date();
    const weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay());
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 7);

    return activities.value.filter(activity => {
      // Prioritize followUpDate for "this week" filtering
      if (activity.followUpDate) {
        const followUpDate = new Date(activity.followUpDate);
        return followUpDate >= weekStart && followUpDate < weekEnd;
      }
      // Fallback to activity date if no followUpDate
      const activityDate = new Date(activity.date);
      return activityDate >= weekStart && activityDate < weekEnd;
    });
  });

  const overdueActivities = computed(() => {
    const now = new Date();
    return activities.value.filter(
      activity =>
        activity.followUpDate &&
        new Date(activity.followUpDate) < now &&
        activity.status !== 'completed'
    );
  });

  const upcomingActivities = computed(() => {
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const nextWeek = new Date(now);
    nextWeek.setDate(nextWeek.getDate() + 7);

    return activities.value.filter(activity => {
      if (!activity.followUpDate) return false;
      const followUpDate = new Date(activity.followUpDate);
      return (
        followUpDate >= tomorrow && followUpDate <= nextWeek && activity.status !== 'completed'
      );
    });
  });

  const getProductivityTrend = (userId: string, period: 'week' | 'month' = 'week') => {
    const now = new Date();
    const currentPeriodStart =
      period === 'week'
        ? new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay())
        : new Date(now.getFullYear(), now.getMonth(), 1);

    const previousPeriodStart = new Date(currentPeriodStart);
    const previousPeriodEnd = new Date(currentPeriodStart);

    if (period === 'week') {
      previousPeriodStart.setDate(previousPeriodStart.getDate() - 7);
    } else {
      previousPeriodStart.setMonth(previousPeriodStart.getMonth() - 1);
      previousPeriodEnd.setDate(0); // Last day of previous month
    }

    const currentCount = activities.value.filter(
      activity =>
        activity.ownerUserId === userId &&
        activity.status === 'completed' &&
        new Date(activity.date) >= currentPeriodStart
    ).length;

    const previousCount = activities.value.filter(
      activity =>
        activity.ownerUserId === userId &&
        activity.status === 'completed' &&
        new Date(activity.date) >= previousPeriodStart &&
        new Date(activity.date) < currentPeriodStart
    ).length;

    if (previousCount === 0) return { direction: 'up' as const, percentage: 100 };

    const change = ((currentCount - previousCount) / previousCount) * 100;
    return {
      direction: change >= 0 ? ('up' as const) : ('down' as const),
      percentage: Math.abs(Math.round(change)),
    };
  };

  return {
    statistics,
    todayActivities,
    weekActivities,
    overdueActivities,
    upcomingActivities,
    getProductivityTrend,
    loading,
  };
}
