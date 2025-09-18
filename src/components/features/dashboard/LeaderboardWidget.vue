<script setup lang="ts">
import { computed } from 'vue';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';
import { Badge } from '@/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/ui/avatar';
import { Progress } from '@/ui/progress';
import { Award, Medal, Star, TrendingDown, TrendingUp, Trophy } from 'lucide-vue-next';

interface LeaderboardEntry {
  id: string;
  name: string;
  avatar?: string;
  initials: string;
  score: number;
  maxScore?: number;
  metric: string;
  change: number;
  trend: 'up' | 'down' | 'stable';
  badge?: 'gold' | 'silver' | 'bronze' | 'star';
  department: string;
  position: number;
  previousPosition?: number;
}

interface LeaderboardProps {
  title?: string;
  type?: 'performance' | 'sales' | 'activity' | 'custom';
  maxItems?: number;
  showProgress?: boolean;
  showTrends?: boolean;
}

const props = withDefaults(defineProps<LeaderboardProps>(), {
  title: 'Top Performers',
  type: 'performance',
  maxItems: 10,
  showProgress: true,
  showTrends: true,
});

// Mock leaderboard data
const leaderboardData: LeaderboardEntry[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    initials: 'SJ',
    avatar: '',
    score: 985,
    maxScore: 1000,
    metric: 'pts',
    change: 12.5,
    trend: 'up',
    badge: 'gold',
    department: 'Sales',
    position: 1,
    previousPosition: 2,
  },
  {
    id: '2',
    name: 'Michael Chen',
    initials: 'MC',
    avatar: '',
    score: 942,
    maxScore: 1000,
    metric: 'pts',
    change: -5.2,
    trend: 'down',
    badge: 'silver',
    department: 'Engineering',
    position: 2,
    previousPosition: 1,
  },
  {
    id: '3',
    name: 'Emma Davis',
    initials: 'ED',
    avatar: '',
    score: 898,
    maxScore: 1000,
    metric: 'pts',
    change: 8.3,
    trend: 'up',
    badge: 'bronze',
    department: 'Marketing',
    position: 3,
    previousPosition: 4,
  },
  {
    id: '4',
    name: 'James Wilson',
    initials: 'JW',
    avatar: '',
    score: 876,
    maxScore: 1000,
    metric: 'pts',
    change: 3.1,
    trend: 'up',
    department: 'Product',
    position: 4,
    previousPosition: 3,
  },
  {
    id: '5',
    name: 'Lisa Rodriguez',
    initials: 'LR',
    avatar: '',
    score: 854,
    maxScore: 1000,
    metric: 'pts',
    change: 0.8,
    trend: 'stable',
    badge: 'star',
    department: 'Design',
    position: 5,
    previousPosition: 5,
  },
  {
    id: '6',
    name: 'David Kim',
    initials: 'DK',
    avatar: '',
    score: 832,
    maxScore: 1000,
    metric: 'pts',
    change: -2.4,
    trend: 'down',
    department: 'Engineering',
    position: 6,
    previousPosition: 6,
  },
  {
    id: '7',
    name: 'Anna Thompson',
    initials: 'AT',
    avatar: '',
    score: 798,
    maxScore: 1000,
    metric: 'pts',
    change: 15.6,
    trend: 'up',
    department: 'Sales',
    position: 7,
    previousPosition: 9,
  },
  {
    id: '8',
    name: 'Robert Taylor',
    initials: 'RT',
    avatar: '',
    score: 765,
    maxScore: 1000,
    metric: 'pts',
    change: -8.7,
    trend: 'down',
    department: 'Support',
    position: 8,
    previousPosition: 7,
  },
];

const visibleEntries = computed(() => leaderboardData.slice(0, props.maxItems));

const getPositionIcon = (position: number) => {
  switch (position) {
    case 1:
      return Trophy;
    case 2:
      return Medal;
    case 3:
      return Award;
    default:
      return null;
  }
};

const getPositionColor = (position: number) => {
  switch (position) {
    case 1:
      return 'text-yellow-500';
    case 2:
      return 'text-gray-400';
    case 3:
      return 'text-amber-600';
    default:
      return 'text-muted-foreground';
  }
};

const getBadgeColor = (badge?: string) => {
  switch (badge) {
    case 'gold':
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
    case 'silver':
      return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    case 'bronze':
      return 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200';
    case 'star':
      return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
    default:
      return '';
  }
};

const getTrendColor = (trend: string) => {
  switch (trend) {
    case 'up':
      return 'text-green-500';
    case 'down':
      return 'text-red-500';
    case 'stable':
      return 'text-muted-foreground';
    default:
      return 'text-muted-foreground';
  }
};

const getTrendIcon = (trend: string) => {
  switch (trend) {
    case 'up':
      return TrendingUp;
    case 'down':
      return TrendingDown;
    default:
      return null;
  }
};

const getPositionChange = (current: number, previous?: number) => {
  if (!previous) return null;
  const change = previous - current;
  if (change > 0) return { direction: 'up', value: change };
  if (change < 0) return { direction: 'down', value: Math.abs(change) };
  return { direction: 'stable', value: 0 };
};

const getDepartmentColor = (department: string) => {
  switch (department.toLowerCase()) {
    case 'sales':
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
    case 'engineering':
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
    case 'marketing':
      return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
    case 'product':
      return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
    case 'design':
      return 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200';
    case 'support':
      return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200';
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
  }
};

const summary = computed(() => {
  const avgScore =
    visibleEntries.value.reduce((sum, entry) => sum + entry.score, 0) / visibleEntries.value.length;
  const topScore = Math.max(...visibleEntries.value.map(e => e.score));
  const trending = visibleEntries.value.filter(e => e.trend === 'up').length;

  return {
    avgScore: Math.round(avgScore),
    topScore,
    trending,
  };
});
</script>

<template>
  <Card class="h-fit">
    <CardHeader class="pb-3">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <Trophy class="h-4 w-4 text-muted-foreground" />
          <CardTitle class="text-table-header">{{ title }}</CardTitle>
        </div>
        <div class="flex items-center gap-1">
          <Badge variant="outline" class="h-4 px-1.5">Avg: {{ summary.avgScore }}</Badge>
          <Badge v-if="summary.trending > 0" variant="secondary" class="h-4 px-1.5">
            {{ summary.trending }} ↗
          </Badge>
        </div>
      </div>
    </CardHeader>

    <CardContent class="p-0">
      <div class="max-h-96 overflow-y-auto px-6">
        <div class="space-y-3">
          <div
            v-for="(entry, _index) in visibleEntries"
            :key="entry.id"
            class="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors"
          >
            <!-- Position -->
            <div class="flex items-center justify-center w-8 h-8">
              <component
                :is="getPositionIcon(entry.position)"
                v-if="getPositionIcon(entry.position)"
                :class="['h-5 w-5', getPositionColor(entry.position)]"
              />
              <span v-else class="text-body font-bold text-muted-foreground">
                {{ entry.position }}
              </span>
            </div>

            <!-- Avatar and Info -->
            <div class="flex items-center gap-3 flex-1 min-w-0">
              <Avatar class="w-8 h-8">
                <AvatarImage :src="entry.avatar || ''" />
                <AvatarFallback class="text-caption">{{ entry.initials }}</AvatarFallback>
              </Avatar>

              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2 mb-1">
                  <h4 class="text-body font-medium truncate">{{ entry.name }}</h4>
                  <Badge v-if="entry.badge" :class="[getBadgeColor(entry.badge), 'h-4 px-1.5']">
                    <Star v-if="entry.badge === 'star'" class="h-2.5 w-2.5 mr-1" />
                    {{ entry.badge }}
                  </Badge>
                </div>

                <div class="flex items-center gap-2">
                  <Badge :class="[getDepartmentColor(entry.department), 'h-4 px-1.5']">
                    {{ entry.department }}
                  </Badge>

                  <!-- Position change -->
                  <div
                    v-if="getPositionChange(entry.position, entry.previousPosition)"
                    class="flex items-center gap-1 text-caption"
                  >
                    <component
                      :is="
                        getTrendIcon(
                          getPositionChange(entry.position, entry.previousPosition)?.direction || ''
                        )
                      "
                      v-if="
                        getTrendIcon(
                          getPositionChange(entry.position, entry.previousPosition)?.direction || ''
                        )
                      "
                      class="h-3 w-3"
                      :class="
                        getTrendColor(
                          getPositionChange(entry.position, entry.previousPosition)?.direction || ''
                        )
                      "
                    />
                    <span
                      :class="
                        getTrendColor(
                          getPositionChange(entry.position, entry.previousPosition)?.direction || ''
                        )
                      "
                    >
                      {{ getPositionChange(entry.position, entry.previousPosition)?.value }}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Score and Trend -->
            <div class="text-right flex-shrink-0">
              <div class="flex items-center gap-1 mb-1">
                <span class="text-body font-semibold">{{ entry.score }}</span>
                <span class="text-caption">{{ entry.metric }}</span>
              </div>

              <!-- Progress bar -->
              <div v-if="showProgress && entry.maxScore" class="w-16 mb-1">
                <Progress :model-value="entry.score" :max="entry.maxScore" class="h-1" />
              </div>

              <!-- Trend indicator -->
              <div v-if="showTrends" class="flex items-center justify-end gap-1 text-caption">
                <component
                  :is="getTrendIcon(entry.trend)"
                  v-if="getTrendIcon(entry.trend)"
                  :class="['h-3 w-3', getTrendColor(entry.trend)]"
                />
                <span :class="getTrendColor(entry.trend)">
                  {{ entry.change > 0 ? '+' : '' }}{{ entry.change.toFixed(1) }}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Summary Footer -->
      <div class="px-6 py-3 border-t bg-muted/20">
        <div class="grid grid-cols-3 gap-4 text-center">
          <div>
            <div class="text-body font-medium">{{ summary.topScore }}</div>
            <div class="text-caption">Top Score</div>
          </div>
          <div>
            <div class="text-body font-medium">{{ summary.avgScore }}</div>
            <div class="text-caption">Average</div>
          </div>
          <div>
            <div class="text-body font-medium text-green-600">{{ summary.trending }}</div>
            <div class="text-caption">Trending Up</div>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
</template>
